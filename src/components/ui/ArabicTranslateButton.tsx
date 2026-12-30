"use client";

import { useEffect, useState, useCallback } from "react";
import { Languages } from "lucide-react";

declare global {
  interface Window {
    google?: {
      translate?: {
        TranslateElement?: {
          new (
            options: {
              pageLanguage: string;
              includedLanguages?: string;
              autoDisplay?: boolean;
            },
            elementId: string
          ): unknown;
        };
      };
    };
    mishkatGoogleTranslateInit?: () => void;
  }
}

function setGoogleTranslateCookie(lang: "en" | "ar") {
  const value = lang === "ar" ? "/en/ar" : "/en/en";
  document.cookie = `googtrans=${value}; path=/`;
  const host = window.location.hostname;
  if (host && host !== "localhost") {
    document.cookie = `googtrans=${value}; path=/; domain=.${host}`;
  }
}

export default function ArabicTranslateButton() {
  const [lang, setLang] = useState<"en" | "ar">("en");

  const applyDirection = useCallback((nextLang: "en" | "ar") => {
    document.documentElement.lang = nextLang;
    document.documentElement.dir = nextLang === "ar" ? "rtl" : "ltr";
  }, []);

  const triggerGoogleCombo = useCallback((targetLang: "en" | "ar", attempt = 0) => {
    const combo = document.querySelector<HTMLSelectElement>("select.goog-te-combo");
    if (combo) {
      combo.value = targetLang;
      combo.dispatchEvent(new Event("change", { bubbles: true }));
      return;
    }
    if (attempt < 20) {
      window.setTimeout(() => triggerGoogleCombo(targetLang, attempt + 1), 150);
    }
  }, []);

  useEffect(() => {
    const isArabic =
      document.cookie.includes("googtrans=/en/ar") ||
      localStorage.getItem("mishkat_lang") === "ar";
    const initial: "en" | "ar" = isArabic ? "ar" : "en";
    setLang(initial);
    applyDirection(initial);
    if (initial === "ar") {
      setGoogleTranslateCookie("ar");
    }

    window.mishkatGoogleTranslateInit = () => {
      const container = document.getElementById("google_translate_element");
      if (!container || container.childElementCount > 0) return;
      if (window.google?.translate?.TranslateElement) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: "en",
            includedLanguages: "en,ar",
            autoDisplay: false,
          },
          "google_translate_element"
        );
      }
      if (initial === "ar") {
        triggerGoogleCombo("ar");
      }
    };

    if (!document.getElementById("mishkat-google-translate-script")) {
      const script = document.createElement("script");
      script.id = "mishkat-google-translate-script";
      script.src =
        "https://translate.google.com/translate_a/element.js?cb=mishkatGoogleTranslateInit";
      script.async = true;
      document.body.appendChild(script);
    } else if (window.google?.translate?.TranslateElement) {
      window.mishkatGoogleTranslateInit();
    }
  }, [applyDirection, triggerGoogleCombo]);

  const toggleLanguage = () => {
    const nextLang: "en" | "ar" = lang === "en" ? "ar" : "en";
    setLang(nextLang);
    localStorage.setItem("mishkat_lang", nextLang);
    setGoogleTranslateCookie(nextLang);
    applyDirection(nextLang);
    triggerGoogleCombo(nextLang);

    // Returning to English cleanly clears any residual Google Translate spans if needed
    if (nextLang === "en" && !document.querySelector("select.goog-te-combo")) {
      window.location.reload();
    }
  };

  return (
    <>
      <div id="google_translate_element" className="hidden" aria-hidden="true" />
      <button
        type="button"
        onClick={toggleLanguage}
        aria-label={lang === "en" ? "Translate page to Arabic" : "Switch language to English"}
        className="notranslate inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#C5A46D]/50 bg-[#FAF7F2]/85 backdrop-blur-sm text-[#172D50] hover:border-[#9A7B3E] hover:text-[#9A7B3E] transition-colors text-[11px] font-sans font-semibold tracking-wider shrink-0"
      >
        <Languages className="w-3.5 h-3.5 text-[#9A7B3E]" />
        <span>{lang === "en" ? "العربية" : "EN"}</span>
      </button>
    </>
  );
}
