"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { ChevronDown, Menu, X, ArrowUpRight, ArrowRight } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";
import Button from "../ui/Button";

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [heroActiveOnHome, setHeroActiveOnHome] = useState(true);

  useEffect(() => {
    if (pathname !== "/") {
      setHeroActiveOnHome(false);
      return;
    }
    setHeroActiveOnHome(true);
    const onHeroUnlocked = () => setHeroActiveOnHome(false);
    window.addEventListener("mishkat:hero-unlocked", onHeroUnlocked);
    return () => window.removeEventListener("mishkat:hero-unlocked", onHeroUnlocked);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  // Hide navbar while the fullscreen Hero is active on "/"
  if (pathname === "/" && heroActiveOnHome) {
    return null;
  }

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 backdrop-saturate-150",
          pathname === "/" && !isScrolled && !mobileMenuOpen
            ? "bg-transparent py-2 sm:py-2.5 border-b border-transparent shadow-none"
            : isScrolled || mobileMenuOpen
            ? "bg-[#FAF7F2]/95 backdrop-blur-xl py-2 sm:py-2.5 border-b border-[#C5A46D]/30 shadow-[0_8px_32px_rgba(23,45,80,0.1)]"
            : "bg-[#FAF7F2]/90 backdrop-blur-lg py-2.5 sm:py-3 border-b border-[#C5A46D]/20 shadow-[0_4px_20px_rgba(23,45,80,0.06)]"
        )}
      >
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3.5 sm:gap-3 group shrink-0">
            <div className="relative w-12 h-12 sm:w-11 sm:h-11 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/images/mishkat-arch-emblem.png"
                alt="Mishkat International Architectural Arch Emblem"
                fill
                unoptimized
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-[22px] sm:text-xl tracking-wider text-[#172D50] font-medium group-hover:text-[#9A7B3E] transition-colors leading-none">
                MISHKAT
              </span>
              <span className="text-[10.5px] sm:text-[10px] font-sans tracking-[0.28em] uppercase text-[#9A7B3E] font-medium mt-1 sm:mt-0.5">
                INTERNATIONAL
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              if (item.submenu) {
                return (
                  <div
                    key={item.label}
                    className="relative group"
                    onMouseEnter={() => setActiveDropdown(item.label)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center gap-1.5 py-2 text-xs font-sans uppercase tracking-[0.2em] transition-colors duration-200 relative",
                        isActive ? "text-[#9A7B3E] font-semibold" : "text-[#172D50]/85 hover:text-[#9A7B3E]"
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className="w-3.5 h-3.5 opacity-70 transition-transform duration-200 group-hover:rotate-180" />
                      {isActive && (
                        <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C5A46D]" />
                      )}
                    </Link>

                    {/* Luxury Light Submenu Dropdown */}
                    <div
                      className={cn(
                        "absolute top-full left-1/2 -translate-x-1/2 pt-2.5 w-[380px] transition-all duration-300 pointer-events-none group-hover:pointer-events-auto z-50",
                        activeDropdown === item.label
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 -translate-y-2 pointer-events-none"
                      )}
                    >
                      <div className="bg-[#FAF7F2] border border-[#C5A46D]/45 shadow-[0_24px_60px_-10px_rgba(23,45,80,0.2)] rounded-2xl overflow-hidden">
                        {/* Gold Accent Top Bar */}
                        <div className="h-1 w-full bg-gradient-to-r from-[#C5A46D]/20 via-[#C5A46D] to-[#C5A46D]/20" />

                        {/* Dropdown Header Category */}
                        <div className="px-4 py-2.5 bg-[#F2ECE1] flex items-center justify-between border-b border-[#172D50]/10">
                          <span className="text-[10px] font-sans font-bold uppercase tracking-[0.25em] text-[#9A7B3E]">
                            {item.label === "Services" ? "B2B Ground Handling Solutions" : "Kingdom-Wide Destinations"}
                          </span>
                          <span className="text-[10px] font-sans font-medium text-[#172D50]/60 tracking-wider">
                            {item.submenu.length} {item.label}
                          </span>
                        </div>

                        {/* Submenu Item Links */}
                        <div className="p-2 space-y-1 bg-[#FAF7F2] max-h-[65vh] overflow-y-auto">
                          {item.submenu.map((sub) => {
                            const isSubActive = pathname === sub.href;
                            return (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                className={cn(
                                  "block px-3.5 py-2.5 rounded-xl transition-all duration-200 group/item border-l-2",
                                  isSubActive
                                    ? "bg-[#EFE7D8] border-[#C5A46D] text-[#172D50]"
                                    : "border-transparent hover:border-[#C5A46D] hover:bg-[#F2ECE1]"
                                )}
                              >
                                <div className="text-sm font-serif font-bold tracking-wide flex items-center justify-between text-[#172D50] group-hover/item:text-[#9A7B3E] transition-colors">
                                  <span>{sub.label}</span>
                                  <ArrowUpRight className="w-4 h-4 text-[#C5A46D] opacity-0 group-hover/item:opacity-100 transition-all duration-200 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 shrink-0" />
                                </div>
                                <p className="text-xs text-[#435066] group-hover/item:text-[#172D50] mt-0.5 font-normal leading-snug transition-colors">
                                  {sub.desc}
                                </p>
                              </Link>
                            );
                          })}
                        </div>

                        {/* Dropdown Footer Action */}
                        <div className="px-4 py-2.5 bg-[#F2ECE1] border-t border-[#172D50]/10 text-center">
                          <Link
                            href={item.href}
                            className="inline-flex items-center gap-1.5 text-[11px] font-sans uppercase tracking-[0.22em] font-semibold text-[#172D50] hover:text-[#9A7B3E] transition-colors"
                          >
                            <span>Explore Full {item.label} Portfolio</span>
                            <ArrowRight className="w-3.5 h-3.5 stroke-[2]" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative py-2 text-xs font-sans uppercase tracking-[0.2em] transition-colors duration-200",
                    isActive ? "text-[#9A7B3E] font-semibold" : "text-[#172D50]/85 hover:text-[#9A7B3E]"
                  )}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C5A46D]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Button & Mobile Trigger */}
          <div className="flex items-center gap-4">
            <Button
              href="/contact"
              variant="gold"
              size="sm"
              showArrow
              className="hidden sm:inline-flex"
            >
              B2B Booking
            </Button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Mobile Navigation Menu"
              className="lg:hidden p-2 text-[#172D50] hover:text-[#9A7B3E] focus:outline-none"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Minimal Light Mobile Menu */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-[#FAF7F2] flex flex-col justify-between p-6 sm:p-10 transition-all duration-500 lg:hidden overflow-y-auto pt-24",
          mobileMenuOpen
            ? "opacity-100 pointer-events-auto translate-y-0"
            : "opacity-0 pointer-events-none -translate-y-8"
        )}
      >
        <div className="space-y-6">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#9A7B3E] font-mono">
            Navigation Menu · Mishkat International
          </p>

          <nav className="flex flex-col space-y-4">
            {NAV_LINKS.map((item, idx) => (
              <div key={item.label} className="border-b border-[#172D50]/10 pb-3">
                <Link
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif text-2xl text-[#172D50] hover:text-[#9A7B3E] transition-colors flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <span className="text-xs font-sans text-[#9A7B3E]">0{idx + 1}</span>
                </Link>

                {item.submenu && (
                  <div className="mt-3 pl-4 space-y-2 border-l border-[#C5A46D]/40">
                    {item.submenu.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block text-xs uppercase tracking-wider text-[#435066] hover:text-[#9A7B3E] py-1"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>

        <div className="pt-8 space-y-4 border-t border-[#172D50]/10">
          <Button
            href="/contact"
            variant="gold"
            size="md"
            showArrow
            className="w-full"
            onClick={() => setMobileMenuOpen(false)}
          >
            Start a Partnership Enquiry
          </Button>

          <div className="text-[11px] text-[#435066] space-y-1">
            <p>Makkah Operations: {SITE_CONFIG.contact.phone}</p>
            <p>Direct B2B Desk: {SITE_CONFIG.contact.email}</p>
          </div>
        </div>
      </div>
    </>
  );
}

