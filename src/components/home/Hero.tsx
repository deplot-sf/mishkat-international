"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";

/* ============================================================================
 * 1. ASSETS & CONFIG — Edit videos, captions, timing & colors here
 * ========================================================================== */
const VIDEO_DESKTOP = "/videos/pc-all-in-one.mp4?v=10";
const VIDEO_MOBILE = "/videos/mobile-all-in-one.mp4?v=2";
const POSTER_DESKTOP = "/videos/pc-all-in-one-poster.jpg";
const POSTER_MOBILE = "/videos/mobile-all-in-one-poster.jpg";

interface ChapterConfig {
  id: string;
  label: string;
  headline: string;
  body: string;
}

const CHAPTERS: ChapterConfig[] = [
  {
    id: "01",
    label: "01 · FLIGHT",
    headline: "Your journey begins in the air",
    body: "From the moment your flight leaves the ground, Mishkat is with you, planning every step to Makkah.",
  },
  {
    id: "02",
    label: "02 · TRANSPORTATION",
    headline: "Seamless transportation",
    body: "Comfortable coaches and private taxis, meeting you at arrivals and carrying you to the Holy City.",
  },
  {
    id: "03",
    label: "03 · HOSPITALITY",
    headline: "Hospitality and hotels",
    body: "Warm reception, assisted check-in and rooms with a view of the Kaaba.",
  },
];

interface HeroProps {
  onComplete?: () => void;
  isUnlocked?: boolean;
}

export default function Hero({ onComplete, isUnlocked = false }: HeroProps) {
  const [loaderVisible, setLoaderVisible] = useState(true);
  const [loaderFading, setLoaderFading] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobileView, setIsMobileView] = useState(false);
  const [posterFallback, setPosterFallback] = useState(false);
  const [exiting, setExiting] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const captionBoxRef = useRef<HTMLDivElement | null>(null);
  const captionRef = useRef<HTMLDivElement | null>(null);

  const readyRef = useRef(false);
  const indexRef = useRef(0);
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const blobUrlRef = useRef<string | null>(null);

  useEffect(() => {
    setIsMobileView(window.innerWidth < 768);
  }, []);

  // Lock vertical page scroll while fullscreen Hero is active
  const lockPageScroll = useCallback((shouldLock: boolean) => {
    const lenis = typeof window !== "undefined" ? (window as any).__lenis : null;
    if (shouldLock) {
      document.documentElement.style.overflow = "hidden";
      document.documentElement.style.height = "100dvh";
      document.documentElement.style.overscrollBehavior = "none";
      document.body.style.overflow = "hidden";
      document.body.style.height = "100dvh";
      document.body.style.overscrollBehavior = "none";
      if (lenis && typeof lenis.stop === "function") lenis.stop();
    } else {
      document.documentElement.style.overflow = "";
      document.documentElement.style.height = "";
      document.documentElement.style.overscrollBehavior = "";
      document.body.style.overflow = "";
      document.body.style.height = "";
      document.body.style.overscrollBehavior = "";
      if (lenis && typeof lenis.start === "function") lenis.start();
    }
  }, []);

  useEffect(() => {
    if (!isUnlocked) {
      window.scrollTo(0, 0);
      lockPageScroll(true);
      // Lenis mounts in RootLayout after Hero; ensure it is stopped once initialized
      const t = window.setTimeout(() => lockPageScroll(true), 250);
      return () => {
        window.clearTimeout(t);
        lockPageScroll(false);
      };
    } else {
      lockPageScroll(false);
    }
    return () => lockPageScroll(false);
  }, [isUnlocked, lockPageScroll]);

  // Transition cleanly to AboutPreview (#mishkat-content)
  const goToAboutSection = useCallback(() => {
    if (!readyRef.current && loaderVisible) return;
    readyRef.current = false;
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setExiting(true);
    setTimeout(() => {
      lockPageScroll(false);
      window.scrollTo(0, 0);
      window.dispatchEvent(new CustomEvent("mishkat:hero-unlocked"));
      onComplete?.();
    }, 500);
  }, [loaderVisible, lockPageScroll, onComplete]);

  // Fast-start video streaming: reveal as soon as frame 1 is ready (max 1.5s cap)
  useEffect(() => {
    let cancelled = false;
    let revealed = false;
    const isMobile = window.innerWidth < 768;
    const sourceUrl = isMobile ? VIDEO_MOBILE : VIDEO_DESKTOP;
    const vid = videoRef.current;

    const revealHero = () => {
      if (cancelled || revealed) return;
      revealed = true;
      setLoadProgress(100);
      setLoaderFading(true);
      readyRef.current = true;

      setTimeout(() => {
        if (cancelled) return;
        setLoaderVisible(false);
        if (captionBoxRef.current) {
          gsap.fromTo(
            captionBoxRef.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }
          );
        }
      }, 350);
    };

    const progressTimer = window.setInterval(() => {
      setLoadProgress((prev) => (prev < 88 ? prev + 12 : prev));
    }, 120);

    const maxWaitTimer = window.setTimeout(revealHero, 1500);

    const onReady = () => {
      if (vid) {
        try {
          vid.currentTime = 0;
          // Prime hardware decoder on Safari/Chrome so currentTime scrubbing always renders frames
          const p = vid.play();
          if (p && typeof p.then === "function") {
            p.then(() => {
              vid.pause();
              try {
                vid.currentTime = currentProgressRef.current * (vid.duration || 0);
              } catch {}
            }).catch(() => {});
          }
        } catch {}
      }
      revealHero();
    };

    // Catch up immediately if a seek finished while the user kept scrolling
    const onSeeked = () => {
      if (!vid || !vid.duration || Number.isNaN(vid.duration)) return;
      const targetTime = currentProgressRef.current * vid.duration;
      if (Math.abs(vid.currentTime - targetTime) > 0.04) {
        try {
          vid.currentTime = targetTime;
        } catch {}
      }
    };

    const onError = () => {
      if (cancelled) return;
      setPosterFallback(true);
      revealHero();
    };

    if (vid) {
      vid.addEventListener("loadeddata", onReady, { once: true });
      vid.addEventListener("canplay", onReady, { once: true });
      vid.addEventListener("seeked", onSeeked);
      vid.addEventListener("error", onError, { once: true });
      vid.src = sourceUrl;
      vid.load();

      // Background-cache into a Blob URL so every scroll scrub is 100% in-memory with zero network stalls
      fetch(sourceUrl)
        .then((res) => (res.ok ? res.blob() : null))
        .then((blob) => {
          if (!blob || cancelled) return;
          const url = URL.createObjectURL(blob);
          blobUrlRef.current = url;
          const currentVid = videoRef.current;
          if (!currentVid) return;
          currentVid.src = url;
          currentVid.load();
          currentVid.addEventListener(
            "loadeddata",
            () => {
              if (currentVid.duration && !Number.isNaN(currentVid.duration)) {
                try {
                  currentVid.currentTime = currentProgressRef.current * currentVid.duration;
                } catch {}
              }
            },
            { once: true }
          );
        })
        .catch(() => {});
    } else {
      revealHero();
    }

    return () => {
      cancelled = true;
      window.clearInterval(progressTimer);
      window.clearTimeout(maxWaitTimer);
      if (vid) {
        vid.removeEventListener("loadeddata", onReady);
        vid.removeEventListener("canplay", onReady);
        vid.removeEventListener("seeked", onSeeked);
        vid.removeEventListener("error", onError);
      }
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
      }
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  // 60fps lerp inertia loop for silky scroll scrubbing on both PC and mobile
  const startScrubLoop = useCallback(() => {
    if (rafRef.current) return;

    const tick = () => {
      if (!readyRef.current) {
        rafRef.current = null;
        return;
      }
      const target = targetProgressRef.current;
      const current = currentProgressRef.current;
      const diff = target - current;

      if (Math.abs(diff) > 0.0003) {
        const next = current + diff * 0.085;
        currentProgressRef.current = next;

        const vid = videoRef.current;
        if (
          vid &&
          vid.duration &&
          !Number.isNaN(vid.duration) &&
          vid.readyState >= 1 &&
          (blobUrlRef.current || !vid.seeking)
        ) {
          if (!vid.paused) vid.pause();
          try {
            vid.currentTime = next * vid.duration;
          } catch {}
        }

        const nextChapter =
          window.innerWidth >= 768
            ? next < 0.25
              ? 0
              : next < 0.62
              ? 1
              : 2
            : Math.min(CHAPTERS.length - 1, Math.floor(next * CHAPTERS.length));
        if (indexRef.current !== nextChapter) {
          indexRef.current = nextChapter;
          setCurrentIndex(nextChapter);
          if (captionBoxRef.current) {
            gsap.fromTo(
              captionBoxRef.current,
              { borderColor: "rgba(200, 162, 74, 0.85)" },
              { borderColor: "rgba(197, 164, 109, 0.4)", duration: 0.6, ease: "power2.out" }
            );
          }
          if (captionRef.current) {
            gsap.fromTo(
              captionRef.current,
              { opacity: 0, y: 10 },
              { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }
            );
          }
        }

        if (next >= 0.985) {
          rafRef.current = null;
          goToAboutSection();
          return;
        }

        rafRef.current = requestAnimationFrame(tick);
      } else {
        currentProgressRef.current = target;
        const vid = videoRef.current;
        if (vid && vid.duration && !Number.isNaN(vid.duration) && vid.readyState >= 1) {
          try {
            vid.currentTime = target * vid.duration;
          } catch {}
        }
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [goToAboutSection]);

  const applyScrollScrub = useCallback(
    (nextTarget: number) => {
      if (!readyRef.current) return;
      targetProgressRef.current = Math.min(1, Math.max(0, nextTarget));
      startScrubLoop();
    },
    [startScrubLoop]
  );

  // Unified Wheel, Touch, and Keyboard scroll-scrubbing (PC + Mobile)
  useEffect(() => {
    let touchStartY = 0;
    let touchStartProgress = 0;

    const isHeroAtTop = () => window.scrollY <= 10;

    const onWheel = (e: WheelEvent) => {
      if (!isHeroAtTop() || !readyRef.current) return;
      e.preventDefault();
      e.stopPropagation();
      const lenis = (window as any).__lenis;
      if (lenis && typeof lenis.stop === "function") lenis.stop();
      applyScrollScrub(targetProgressRef.current + e.deltaY / 950);
    };

    const onTouchStart = (e: TouchEvent) => {
      if (!isHeroAtTop() || !readyRef.current) return;
      touchStartY = e.touches[0].clientY;
      touchStartProgress = targetProgressRef.current;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!isHeroAtTop() || !readyRef.current) return;
      const dy = touchStartY - e.touches[0].clientY;
      applyScrollScrub(touchStartProgress + dy / 1300);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (!isHeroAtTop() || !readyRef.current) return;

      if (
        e.key === "ArrowDown" ||
        e.key === "ArrowRight" ||
        e.key === "PageDown" ||
        e.key === " "
      ) {
        e.preventDefault();
        applyScrollScrub(targetProgressRef.current + 0.14);
      } else if (
        e.key === "ArrowUp" ||
        e.key === "ArrowLeft" ||
        e.key === "PageUp"
      ) {
        e.preventDefault();
        applyScrollScrub(targetProgressRef.current - 0.14);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false, capture: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("wheel", onWheel, { capture: true });
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [applyScrollScrub]);

  const activeChapter = CHAPTERS[currentIndex];
  const posterSrc = isMobileView ? POSTER_MOBILE : POSTER_DESKTOP;

  return (
    <section
      className={`fixed inset-0 z-40 w-screen h-[100dvh] overflow-hidden select-none transition-opacity duration-[500ms] ease-out ${
        exiting ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      style={{ backgroundColor: "#FAF7F2", overscrollBehavior: "none", touchAction: "none" }}
      aria-label="Mishkat International Umrah Journey"
    >
      {/* Minimal Light-Theme Loading Screen */}
      {loaderVisible && (
        <div
          className={`fixed inset-0 z-[60] flex flex-col items-center justify-center transition-opacity duration-[350ms] ease-out ${
            loaderFading ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
          style={{ backgroundColor: "#FAF7F2" }}
          aria-live="polite"
        >
          <div className="relative z-10 flex flex-col items-center gap-5 px-6 text-center">
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 animate-[logoReveal_0.9s_ease-out_forwards]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/mishkat-arch-emblem.png"
                alt="Mishkat International Emblem"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="flex flex-col items-center">
              <span className="font-serif text-xl sm:text-2xl tracking-[0.28em] uppercase font-medium text-[#172D50]">
                Mishkat
              </span>
              <span className="font-sans text-[9px] sm:text-[10px] tracking-[0.38em] uppercase font-medium text-[#9A7B3E] mt-1">
                International
              </span>
            </div>

            <div className="w-44 sm:w-56 h-[1.5px] bg-[#172D50]/12 overflow-hidden relative rounded-full mt-1">
              <div
                className="h-full transition-all duration-150 ease-out"
                style={{
                  width: `${loadProgress}%`,
                  backgroundColor: "#C5A46D",
                }}
              />
            </div>

            <span className="text-[11px] font-sans tracking-[0.24em] tabular-nums text-[#9A7B3E]">
              {loadProgress}%
            </span>
          </div>

          <style jsx>{`
            @keyframes logoReveal {
              0% {
                opacity: 0;
                transform: scale(0.94);
              }
              100% {
                opacity: 1;
                transform: scale(1);
              }
            }
          `}</style>
        </div>
      )}

      {/* Fullscreen Scroll-Scrubbed Video */}
      <div className="relative w-screen h-[100dvh] overflow-hidden bg-[#0B0B0B]">
        {posterFallback ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={posterSrc}
            alt={activeChapter.headline}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        ) : (
          <video
            ref={videoRef}
            poster={posterSrc}
            muted
            playsInline
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover object-center"
            style={{ willChange: "transform" }}
          />
        )}

        {/* Light Frosted Caption Box (Bottom-right on PC / bottom on mobile) */}
        <div
          ref={captionBoxRef}
          className="
            absolute z-20 text-left pointer-events-none
            left-3.5 right-3.5 bottom-[max(16px,env(safe-area-inset-bottom))]
            md:left-auto md:right-5 md:bottom-5 md:w-[390px]
            bg-[#FAF7F2]/85 backdrop-blur-md border border-[#C5A46D]/40 rounded-xl
            p-3.5 sm:p-5 shadow-[0_12px_32px_rgba(23,45,80,0.16)]
          "
          style={{ opacity: !loaderVisible ? 1 : 0 }}
        >
          <div ref={captionRef}>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-4 h-[1px] bg-[#9A7B3E]" />
              <p className="text-[10px] font-sans uppercase tracking-[0.24em] font-semibold text-[#9A7B3E]">
                {activeChapter.label}
              </p>
            </div>
            <h2 className="font-serif text-xl sm:text-3xl md:text-[2rem] leading-[1.15] font-normal mb-1.5 text-[#172D50]">
              {activeChapter.headline}
            </h2>
            <p className="font-sans text-[13px] sm:text-[14px] leading-relaxed font-normal text-[#3B4659]">
              {activeChapter.body}
            </p>
          </div>
        </div>
      </div>

      {/* Minimal Light Top Bar (Wordmark left, Skip + 01 / 03 right) */}
      <div
        className={`absolute top-4 left-4 right-4 md:top-6 md:left-[5vw] md:right-[5vw] z-30 flex items-center justify-between gap-2 pointer-events-none transition-opacity duration-300 ${
          exiting ? "opacity-0" : "opacity-100"
        }`}
      >
        <span className="font-serif text-xs sm:text-base tracking-[0.18em] sm:tracking-[0.26em] uppercase font-medium whitespace-nowrap px-3 py-1 rounded-full bg-[#FAF7F2]/85 backdrop-blur-sm border border-[#C5A46D]/35 text-[#172D50]">
          Mishkat International
        </span>

        <div className="flex items-center gap-2 sm:gap-3 pointer-events-auto shrink-0">
          <button
            type="button"
            onClick={goToAboutSection}
            aria-label="Skip intro video"
            className="px-3.5 py-1.5 text-[10px] font-sans uppercase tracking-[0.22em] rounded-full bg-[#FAF7F2]/85 backdrop-blur-sm border border-[#C5A46D]/40 text-[#172D50] hover:border-[#9A7B3E] hover:text-[#9A7B3E] transition-colors font-semibold"
          >
            Skip
          </button>

          <div
            className="text-xs font-sans tracking-[0.24em] tabular-nums px-3 py-1.5 rounded-full bg-[#FAF7F2]/85 backdrop-blur-sm border border-[#C5A46D]/35 text-[#172D50]"
            aria-live="polite"
          >
            <span className="text-[#9A7B3E] font-semibold">{activeChapter.id}</span>
            <span className="opacity-40 mx-1">/</span>
            <span className="opacity-70">0{CHAPTERS.length}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
