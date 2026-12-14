"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Briefcase,
  FileCheck2,
  Building2,
  Bus,
  Compass,
  Crown,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import SpotlightCard from "../ui/SpotlightCard";

const SERVICE_ICONS: Record<string, LucideIcon> = {
  "umrah-packages": Briefcase,
  "visa-processing": FileCheck2,
  "hotel-bookings": Building2,
  transportation: Bus,
  ziyarat: Compass,
  "group-vip": Crown,
};

interface ServiceItem {
  slug: string;
  num: string;
  title: string;
  subtitle: string;
  desc: string;
  tags: string[];
  isWide?: boolean;
}

// 6 Complete DMC Services - Exact Copy Strictly Preserved
const SERVICES_DATA: ServiceItem[] = [
  {
    slug: "umrah-packages",
    num: "01",
    title: "Umrah Packages",
    subtitle: "TURNKEY & TAILORED B2B ITINERARIES",
    desc: "Custom-built itineraries across economy, standard, and VIP tiers — inclusive of visa, accommodation, transport, meals, and ziyarat.",
    tags: ["Economy to VIP", "Full Ground Logistics", "Custom Itineraries"],
    isWide: true,
  },
  {
    slug: "visa-processing",
    num: "02",
    title: "Visa Processing",
    subtitle: "OFFICIAL MINISTRY COORDINATION",
    desc: "Fast, reliable visa coordination through approved channels with full documentation support and proactive status monitoring for your agency.",
    tags: ["Ministry Liaison", "Pre-Audit Check", "Real-Time Tracking"],
    isWide: false,
  },
  {
    slug: "hotel-bookings",
    num: "03",
    title: "Hotel Bookings",
    subtitle: "MAKKAH & MADINAH INVENTORY",
    desc: "Pre-blocked inventory across categories — from Haram-adjacent luxury towers to value-tier properties in Aziziyah, Misfalah, and Markaziyah.",
    tags: ["Pre-Purchased Blocks", "Haram Proximity", "B2B Price Lock"],
    isWide: false,
  },
  {
    slug: "transportation",
    num: "04",
    title: "Ground Transportation",
    subtitle: "BASMA AL MUSTAQBAL FLEET",
    desc: "Owned modern bus fleet and private VIP vehicles coordinating airport transfers, intercity shuttles, and scheduled Ziyarat journeys.",
    tags: ["Dedicated Fleet", "Intercity Shuttles", "Licensed Chauffeurs"],
    isWide: true,
  },
  {
    slug: "ziyarat",
    num: "05",
    title: "Ziyarat & Guided Tours",
    subtitle: "SPIRITUAL & HISTORIC SITES",
    desc: "Knowledgeable, multilingual spiritual guides conducting organized visits to sacred and historical sites in Makkah and Madinah.",
    tags: ["Multilingual Guides", "AC Luxury Coaches", "Sacred Sites"],
    isWide: false,
  },
  {
    slug: "group-vip",
    num: "06",
    title: "VIP & Delegations Handling",
    subtitle: "BESPOKE ROYAL & DIPLOMATIC CARE",
    desc: "High-discretion executive services including private airport lounge reception, luxury sedan transfers, and dedicated protocol leads.",
    tags: ["Private Terminals", "Executive Sedans", "Dedicated Protocol"],
    isWide: false,
  },
];

// React Bits 2026 Interactive Bento Service Card
function BentoServiceCard({ service }: { service: ServiceItem }) {
  const Icon = SERVICE_ICONS[service.slug] || Sparkles;

  return (
    <Link href={`/services/${service.slug}`} className="block h-full group">
      <SpotlightCard
        className="relative h-full flex flex-col justify-between p-7 sm:p-8 lg:p-9 bg-gradient-to-b from-white via-[#FFFDF9] to-[#FBF7EF] backdrop-blur-xl border border-[#C5A46D]/35 rounded-[28px] sm:rounded-[34px] shadow-[0_12px_36px_rgba(23,45,80,0.08)] hover:shadow-[0_24px_56px_rgba(23,45,80,0.14)] transition-all duration-500 ease-out hover:-translate-y-1.5 overflow-hidden"
        spotlightColor="rgba(197, 164, 109, 0.16)"
        borderColor="rgba(197, 164, 109, 0.75)"
      >
        {/* Subtle Gold Top Accent Hairline */}
        <div className="absolute inset-x-10 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#C5A46D]/75 to-transparent pointer-events-none" />

        {/* Subtle Ambient Gold Mesh in Card Header */}
        <div className="absolute -top-6 -right-6 w-44 h-44 bg-[#C5A46D]/10 rounded-full blur-2xl pointer-events-none group-hover:bg-[#C5A46D]/20 transition-all duration-500" />

        {/* Delicate Editorial Numeral Watermark */}
        <span
          aria-hidden="true"
          className="absolute bottom-4 right-7 font-serif text-7xl sm:text-8xl leading-none text-[#C5A46D]/[0.11] select-none pointer-events-none transition-transform duration-500 group-hover:scale-105 group-hover:text-[#C5A46D]/[0.18]"
        >
          {service.num}
        </span>

        {/* Card Header: Icon, Number & Morphing Action Button */}
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#F7F1E6] border border-[#C5A46D]/40 text-[#9A7B3E] flex items-center justify-center shrink-0 shadow-sm group-hover:bg-[#172D50] group-hover:text-[#E8C987] group-hover:border-[#172D50] transition-colors duration-300">
                <Icon className="w-4 h-4 stroke-[1.8]" />
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#172D50]/[0.05] border border-[#172D50]/10">
                <span className="font-mono text-xs font-semibold text-[#9A7B3E] tracking-widest">
                  {service.num}
                </span>
                <span className="w-1 h-1 rounded-full bg-[#C5A46D]" />
                <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#172D50]/65">
                  SERVICE
                </span>
              </div>
            </div>

            {/* Interactive Morphing Arrow Button */}
            <div className="relative w-9 h-9 shrink-0">
              {/* Default Border State */}
              <div className="absolute inset-0 rounded-full border border-[#172D50]/15 bg-[#F7F1E6] text-[#172D50] flex items-center justify-center transition-all duration-300 group-hover:opacity-0 group-hover:scale-75">
                <ArrowUpRight className="w-4 h-4 stroke-[2]" />
              </div>

              {/* Hover Glow State */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#C5A46D] to-[#DFCA9F] text-[#081224] flex items-center justify-center transition-all duration-300 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 shadow-md shadow-[#C5A46D]/40">
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </div>
            </div>
          </div>

          {/* Subtitle / Category Kicker */}
          <p className="text-[10.5px] font-sans font-semibold tracking-[0.24em] uppercase text-[#9A7B3E] mb-2.5">
            {service.subtitle}
          </p>

          {/* Prominent Serif Title */}
          <h3 className="font-serif text-2xl sm:text-[28px] font-normal leading-tight text-[#172D50] mb-3.5 group-hover:text-[#0E1D33] transition-colors duration-300">
            {service.title}
          </h3>

          {/* Editorial Description */}
          <p className="text-xs sm:text-[13.5px] font-normal leading-relaxed text-[#435066] mb-6 group-hover:text-[#172D50] transition-colors duration-300">
            {service.desc}
          </p>
        </div>

        {/* Bottom Feature Pill Tags */}
        <div className="relative z-10 flex flex-wrap gap-2 pt-4 border-t border-[#172D50]/10 shrink-0">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1.5 rounded-xl text-[11px] font-sans font-medium bg-[#F7F1E6] text-[#172D50]/85 border border-[#C5A46D]/25 group-hover:border-[#C5A46D]/60 group-hover:bg-[#C5A46D]/15 group-hover:text-[#172D50] transition-all duration-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </SpotlightCard>
    </Link>
  );
}

export default function ServicesPreview() {
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, amount: 0.3 });
  const gridRef = useRef<HTMLDivElement>(null);
  const gridInView = useInView(gridRef, { once: true, amount: 0.15 });

  return (
    <section
      className="pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-16 lg:pb-28 bg-[#F7F1E6]/95 backdrop-blur-md text-[#172D50] relative"
      id="services-preview-section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading: Subtle fade-in and upward movement on scroll */}
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 24 }}
          animate={headingInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-14 sm:mb-18 gap-6"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#C5A46D]/40 text-[11px] font-sans uppercase tracking-[0.24em] text-[#9A7B3E] mb-4 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A46D]" />
              <span>Comprehensive Offerings</span>
            </div>
            
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#172D50] mb-3 leading-[1.12]">
              Complete Ground Handling. One Reliable Partner.
            </h2>
            
            <p className="text-xs sm:text-sm text-[#435066] font-normal max-w-xl">
              End-to-end DMC capabilities eliminating intermediate brokers and multi-vendor operational strain.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs uppercase font-sans font-semibold tracking-widest text-[#172D50] hover:text-[#9A7B3E] transition-colors pb-1 border-b border-[#C5A46D]/60 shrink-0 self-start md:self-end group"
          >
            <span>View All Services Overview</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>

        {/* 2026 React Bits Bento Grid Layout: 3 Columns with 2-Column Wide Anchor Cards */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8 w-full"
        >
          {SERVICES_DATA.map((service, idx) => {
            // Bento Span: 01 (Umrah Packages) and 04 (Ground Transportation) take 2 cols on desktop!
            const isSpanTwo = idx === 0 || idx === 3;
            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 35 }}
                animate={gridInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 }}
                transition={{
                  duration: 0.75,
                  delay: idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`h-full ${isSpanTwo ? "lg:col-span-2" : "lg:col-span-1"}`}
              >
                <BentoServiceCard service={service} />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
