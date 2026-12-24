"use client";

import { useState, useCallback, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import Hero from "@/components/home/Hero";
import AboutPreview from "@/components/home/AboutPreview";
import Pillars from "@/components/home/Pillars";
import ServicesPreview from "@/components/home/ServicesPreview";
import WhyMishkat from "@/components/home/WhyMishkat";
import PartnershipTimeline from "@/components/home/PartnershipTimeline";
import BrandPromise from "@/components/home/BrandPromise";
import FinalCTA from "@/components/home/FinalCTA";
import PageTransition from "@/components/animations/PageTransition";

export default function HomePage() {
  const [unlocked, setUnlocked] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);

  const handleComplete = useCallback(() => {
    setUnlocked(true);
  }, []);

  // Smooth scroll-driven black overlay that animatedly appears as user enters ServicesPreview
  const { scrollYProgress: servicesProgress } = useScroll({
    target: servicesRef,
    offset: ["start end", "start 35%"],
  });
  const makkahOverlayOpacity = useTransform(servicesProgress, [0, 1], [0, 0.82]);

  return (
    <PageTransition>
      {/* 
        Hero Section: Fullscreen cinematic video (removed once completed/skipped to reveal AboutPreview).
      */}
      {!unlocked && <Hero onComplete={handleComplete} isUnlocked={unlocked} />}

      {/* 
        Section 02 (About Mishkat) follows cleanly below the 100dvh Hero once unlocked.
      */}
      <div
        id="mishkat-content"
        className="relative z-10 w-full shadow-[0_-30px_70px_rgba(0,0,0,0.7)]"
      >
        {/* Section 02: About Mishkat (Kept as is: Sunny morning Clock Tower background) */}
        <AboutPreview />

        {/* 
          Section 03 (Pillars) AND Section 04 (ServicesPreview):
          Both sections share the exact same static Kaaba under marble arch night background!
          The background stays static in the viewport while the 3 Pillar cards and 6 Service cards glide above it!
          A cinematic black overlay animatedly fades in as the user scrolls into Section 04 (ServicesPreview).
        */}
        <div className="relative w-full">
          {/* Static Background Image with scroll-animated black overlay */}
          <div className="sticky top-0 w-full h-screen overflow-hidden pointer-events-none -z-10">
            <Image
              src="/images/makkah-kaaba-arch-night.jpg?v=2"
              alt="Makkah Holy Kaaba and Minarets Framed by Marble Arch at Night"
              fill
              priority
              unoptimized
              sizes="100vw"
              className="object-cover object-center brightness-95 contrast-105"
            />
            {/* Subtle radial & vertical depth vignette so foreground cards pop cleanly */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle at center, rgba(6,13,26,0.12) 0%, rgba(6,13,26,0.48) 100%)",
              }}
            />
            {/* Animated Black Overlay: 0% during Pillars, animatedly darkens to ~82% as ServicesPreview enters */}
            <motion.div
              style={{ opacity: makkahOverlayOpacity }}
              className="absolute inset-0 bg-black pointer-events-none"
            />
          </div>

          {/* Scrolling Content: The 3 Pillar Cards and 6 Service Cards move smoothly ABOVE the static background */}
          <div className="relative -mt-[100vh] z-10">
            <Pillars />
            <div ref={servicesRef}>
              <ServicesPreview />
            </div>
          </div>
        </div>

        {/* 
          Section 05 (Why Mishkat) AND Section 06 (Partnership Timeline):
          Both sections share the static Madinah Masjid an-Nabawi Umbrellas & Green Dome background!
          The background stays static in the viewport while the Ground Leadership cards and Partnership Timeline glide above it!
          Includes a deep black overlay so all leadership statements, authority metrics, and workflow stages are 100% legible.
        */}
        <div className="relative w-full">
          {/* Static Background Image with black overlay */}
          <div className="sticky top-0 w-full h-screen overflow-hidden pointer-events-none -z-10">
            <Image
              src="/images/madinah-nabawi-greendome.jpg"
              alt="Madinah Masjid an-Nabawi Umbrellas with Green Dome and Minarets"
              fill
              priority
              unoptimized
              sizes="100vw"
              className="object-cover object-center"
            />
            {/* Soft warm cream overlay for high-contrast editorial legibility */}
            <div className="absolute inset-0 bg-[#F7F1E6]/82 pointer-events-none" />
          </div>

          {/* Scrolling Content: WhyMishkat and PartnershipTimeline move smoothly ABOVE the static background */}
          <div className="relative -mt-[100vh] z-10">
            <WhyMishkat />
            <PartnershipTimeline />
          </div>
        </div>

        {/* Subsequent Sections (Brand Promise, Final CTA) */}
        <div className="relative z-10 bg-[#FAF7F2]">
          <BrandPromise />
          <FinalCTA />
        </div>
      </div>
    </PageTransition>
  );
}
