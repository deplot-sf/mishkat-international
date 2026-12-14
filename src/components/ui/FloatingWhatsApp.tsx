"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { SITE_CONFIG } from "@/lib/constants";

export default function FloatingWhatsApp() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(pathname !== "/");

  useEffect(() => {
    // If not on the homepage, always show
    if (pathname !== "/") {
      setIsVisible(true);
      return;
    }

    // On the homepage, hide only during the fullscreen Hero video and reveal as soon as it unlocks
    setIsVisible(false);
    const onHeroUnlocked = () => setIsVisible(true);
    window.addEventListener("mishkat:hero-unlocked", onHeroUnlocked);
    return () => window.removeEventListener("mishkat:hero-unlocked", onHeroUnlocked);
  }, [pathname]);

  const whatsappNumber = SITE_CONFIG.contact.phoneClean.replace(/[^0-9]/g, "");
  const defaultMessage = encodeURIComponent(
    "Hello Mishkat International, I would like to inquire about B2B ground handling and hotel reservations."
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${defaultMessage}`;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.aside
          initial={{ opacity: 0, scale: 0.6, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 30 }}
          transition={{
            type: "spring",
            stiffness: 380,
            damping: 24,
          }}
          className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-50 flex items-center pointer-events-auto"
          aria-label="Direct B2B WhatsApp Channel"
        >
          {/* Elegant expanding tooltip on hover */}
          <div className="hidden sm:flex items-center absolute right-full mr-3.5 px-3.5 py-1.5 rounded-full bg-[#0E1D33]/95 border border-[#C5A46D]/40 text-cream text-xs font-sans font-medium tracking-wide shadow-2xl backdrop-blur-md opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-300 translate-x-2 group-hover:translate-x-0 whitespace-nowrap">
            <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse mr-2" />
            <span>Chat on WhatsApp · 24/7 B2B Desk</span>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Mishkat International on WhatsApp"
            className="group relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] hover:bg-[#20BA5A] text-white shadow-[0_6px_28px_rgba(37,211,102,0.45)] hover:shadow-[0_8px_36px_rgba(37,211,102,0.7)] transition-all duration-300 hover:scale-108 active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
          >
            {/* Subtle pulsing background halo */}
            <span className="absolute inset-0 rounded-full bg-[#25D366]/35 animate-ping pointer-events-none" />

            {/* Official WhatsApp Vector Icon */}
            <svg
              viewBox="0 0 32 32"
              className="w-7 h-7 sm:w-8 sm:h-8 fill-current text-white relative z-10 transition-transform duration-300 group-hover:scale-110"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path d="M16 2C8.268 2 2 8.268 2 16c0 2.656.74 5.14 2.023 7.27L2.6 29.4l6.33-1.66A13.91 13.91 0 0 0 16 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.59a11.53 11.53 0 0 1-5.885-1.614l-.422-.25-4.364 1.144 1.164-4.254-.275-.438A11.55 11.55 0 0 1 4.41 16c0-6.39 5.2-11.59 11.59-11.59 6.39 0 11.59 5.2 11.59 11.59 0 6.39-5.2 11.59-11.59 11.59zm6.353-8.687c-.348-.174-2.06-1.016-2.38-1.132-.32-.116-.552-.174-.784.174-.232.348-.899 1.132-1.102 1.364-.203.232-.406.261-.754.087-.348-.174-1.47-.542-2.8-1.728-1.035-.923-1.734-2.063-1.937-2.411-.203-.348-.022-.536.152-.71.157-.156.348-.406.522-.61.174-.203.232-.348.348-.58.116-.232.058-.435-.029-.609-.087-.174-.784-1.888-1.074-2.585-.282-.678-.568-.586-.784-.597-.203-.01-.435-.012-.667-.012-.232 0-.609.087-.928.435-.319.348-1.218 1.19-1.218 2.902 0 1.712 1.247 3.366 1.421 3.598.174.232 2.455 3.75 5.948 5.257.831.359 1.48.573 1.986.734.835.265 1.595.228 2.196.138.67-.1 2.06-.842 2.35-1.654.29-.812.29-1.509.203-1.654-.087-.145-.319-.232-.667-.406z" />
            </svg>
          </a>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

