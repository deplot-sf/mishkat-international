"use client";

import Image from "next/image";
import Link from "next/link";
import { Building2, Bus, Laptop, Compass, ArrowUpRight, ShieldCheck, CheckCircle2 } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import ScrollReveal from "@/components/animations/ScrollReveal";
import PageTransition from "@/components/animations/PageTransition";
import TextReveal from "@/components/animations/TextReveal";
import ClipRevealImage from "@/components/animations/ClipRevealImage";
import GoldDivider from "@/components/animations/GoldDivider";
import FinalCTA from "@/components/home/FinalCTA";
import { GROUP_COMPANIES } from "@/lib/constants";

export default function GroupPage() {
  const diagramRef = useRef<HTMLDivElement>(null);
  const isDiagramInView = useInView(diagramRef, { once: true, amount: 0.25 });

  return (
    <PageTransition>
      <div className="bg-cream min-h-screen text-navy pt-[68px] sm:pt-[70px]">
        {/* Cinematic Hero */}
        <section className="relative py-24 sm:py-36 bg-navy-950 text-cream overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src="https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=2000&auto=format&fit=crop"
              alt="Mishkat Group Infrastructure"
              fill
              priority
              sizes="100vw"
              className="object-cover brightness-50 contrast-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/60 to-navy-950/80" />
          </div>

          <div className="relative z-10 max-w-content mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl space-y-4">
              <ScrollReveal delay={0.1}>
                <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-gold font-semibold block">
                  Integrated Corporate Synergy
                </span>
              </ScrollReveal>

              <TextReveal
                text={"ONE VISION.\nTHREE CONNECTED OPERATIONS."}
                mode="lines"
                as="h1"
                className="font-serif text-4xl sm:text-6xl md:text-7xl text-cream font-light leading-[1.08]"
              />

              <ScrollReveal delay={0.35}>
                <p className="text-base sm:text-xl text-cream/80 font-light leading-relaxed max-w-2xl pt-2">
                  A united operational structure providing international travel agencies with seamless local Saudi ground management, direct fleet ownership, and round-the-clock technology support.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Animated Ecosystem Diagram with SVG stroke-dashoffset connections */}
        <section
          ref={diagramRef}
          className="py-20 sm:py-32 bg-navy-900 text-cream border-y border-gold/25 relative overflow-hidden"
        >
          <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="max-w-2xl mx-auto space-y-2 mb-16">
              <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-gold font-semibold">
                Ecosystem Architecture
              </span>
              <TextReveal
                text="The Four Pillars of Ground Reliability"
                as="h2"
                className="font-serif text-3xl sm:text-4xl text-cream font-light justify-center"
              />
              <p className="text-xs sm:text-sm text-cream/70 font-light">
                Mishkat International serves as the sovereign central entity, harmonizing mobility, technology, and dedicated pilgrimage operations into a single, cohesive service delivery.
              </p>
            </div>

            {/* SVG Connecting Lines Canvas (Desktop) */}
            <div className="relative max-w-6xl mx-auto">
              <svg
                className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0"
                viewBox="0 0 1200 350"
                fill="none"
              >
                {/* Line 1: Center-Left (Mishkat to Basma) */}
                <motion.path
                  d="M 450 120 C 350 120, 220 120, 150 180"
                  stroke="#C5A46D"
                  strokeWidth="2"
                  strokeDasharray="400"
                  initial={{ strokeDashoffset: 400 }}
                  animate={isDiagramInView ? { strokeDashoffset: 0 } : { strokeDashoffset: 400 }}
                  transition={{ duration: 1.4, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
                />

                {/* Line 2: Center-Right (Mishkat to NOMO) */}
                <motion.path
                  d="M 450 120 C 580 120, 680 120, 750 180"
                  stroke="#C5A46D"
                  strokeWidth="2"
                  strokeDasharray="400"
                  initial={{ strokeDashoffset: 400 }}
                  animate={isDiagramInView ? { strokeDashoffset: 0 } : { strokeDashoffset: 400 }}
                  transition={{ duration: 1.4, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
                />

                {/* Line 3: Right (NOMO to Mishkat Hajj and Umrah) */}
                <motion.path
                  d="M 750 180 C 860 180, 960 180, 1050 180"
                  stroke="#C5A46D"
                  strokeWidth="2"
                  strokeDasharray="400"
                  initial={{ strokeDashoffset: 400 }}
                  animate={isDiagramInView ? { strokeDashoffset: 0 } : { strokeDashoffset: 400 }}
                  transition={{ duration: 1.4, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>

              {/* Graphic Flow Layout with Sequential Reveals */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-center relative z-10">
                {/* 02: Basma al Mustaqbal (Reveals second) */}
                <motion.div
                  initial={{ opacity: 0, y: 35 }}
                  animate={isDiagramInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 }}
                  transition={{ duration: 0.8, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="p-6 bg-navy-950 border border-gold/30 shadow-xl space-y-3 order-2 lg:order-1 hover:border-gold transition-colors"
                >
                  <div className="w-12 h-12 bg-navy-900 border border-gold/40 mx-auto flex items-center justify-center text-gold">
                    <Bus className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-xl text-cream font-medium">
                    Basma al Mustaqbal
                  </h3>
                  <p className="text-[10px] uppercase tracking-wider text-gold font-sans font-semibold">
                    Owned Fleet Logistics
                  </p>
                  <p className="text-xs text-cream/70 font-light leading-relaxed">
                    Airport meet & assist, intercity routes, ziyarat coaches, and VIP chauffeur vehicles across Saudi Arabia.
                  </p>
                </motion.div>

                {/* 01: Central Hub: Mishkat International (Reveals first) */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={isDiagramInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="p-8 bg-navy-950 border-2 border-gold shadow-2xl space-y-4 lg:-translate-y-6 relative order-1 lg:order-2"
                >
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-gold text-navy-950 text-[9px] uppercase font-sans tracking-widest font-bold">
                    Flagship Sovereign DMC
                  </div>
                  <div className="w-14 h-14 bg-navy-900 border border-gold mx-auto flex items-center justify-center text-gold">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-2xl text-cream font-medium">
                    Mishkat International
                  </h3>
                  <p className="text-[10px] uppercase tracking-wider text-gold font-sans font-semibold">
                    Makkah al-Mukarramah · KSA
                  </p>
                  <p className="text-xs text-cream/80 font-light leading-relaxed">
                    Flagship DMC arm holding direct hotel contracts, ministry platform coordination, and single point of B2B responsibility.
                  </p>
                </motion.div>

                {/* 03: NOMO Travel Solutions (Reveals third) */}
                <motion.div
                  initial={{ opacity: 0, y: 35 }}
                  animate={isDiagramInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 }}
                  transition={{ duration: 0.8, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
                  className="p-6 bg-navy-950 border border-gold/30 shadow-xl space-y-3 order-3 hover:border-gold transition-colors"
                >
                  <div className="w-12 h-12 bg-navy-900 border border-gold/40 mx-auto flex items-center justify-center text-gold">
                    <Laptop className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-xl text-cream font-medium">
                    NOMO Travel Solutions
                  </h3>
                  <p className="text-[10px] uppercase tracking-wider text-gold font-sans font-semibold">
                    India · Technology Hub
                  </p>
                  <p className="text-xs text-cream/70 font-light leading-relaxed">
                    Modern back-office systems, live GPS vehicle tracking, reservation automation, and 24/7 agency liaison.
                  </p>
                </motion.div>

                {/* 04: Mishkat Hajj and Umrah (Reveals fourth) */}
                <motion.div
                  initial={{ opacity: 0, y: 35 }}
                  animate={isDiagramInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 }}
                  transition={{ duration: 0.8, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
                  className="p-6 bg-navy-950 border border-gold/30 shadow-xl space-y-3 order-4 hover:border-gold transition-colors"
                >
                  <div className="w-12 h-12 bg-navy-900 border border-gold/40 mx-auto flex items-center justify-center text-gold">
                    <Compass className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-xl text-cream font-medium">
                    Mishkat Hajj &amp; Umrah
                  </h3>
                  <p className="text-[10px] uppercase tracking-wider text-gold font-sans font-semibold">
                    India · Hajj &amp; Umrah Travel Agency
                  </p>
                  <p className="text-xs text-cream/70 font-light leading-relaxed">
                    We organize Hajj and Umrah group departures from India, helping pilgrims prepare for their journey. Our team works with Mishkat International in Makkah to coordinate accommodation, transport, and on-the-ground support in Saudi Arabia.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* In-Depth Profiles of All Three Companies with Clipping Masks */}
        <section className="py-20 sm:py-32 max-w-content mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {GROUP_COMPANIES.map((company, idx) => (
            <div
              key={company.id}
              className="bg-white border border-navy/10 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Photo with Clipping Mask */}
              <div
                className={`lg:col-span-5 relative aspect-[16/10] lg:aspect-auto min-h-[360px] bg-navy-950 ${
                  idx % 2 === 1 ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <ClipRevealImage
                  src={company.image}
                  alt={company.name}
                  aspectRatio="aspect-auto h-full"
                  direction={idx % 2 === 0 ? "left-to-right" : "right-to-left"}
                  delay={0.2}
                  className="w-full h-full"
                  imageClassName="hover:scale-108 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 px-3 py-1 bg-navy-950/90 border border-gold/40 text-[10px] uppercase font-sans tracking-widest text-gold z-10">
                  {company.subtitle}
                </div>
              </div>

              {/* Narrative & Details */}
              <div
                className={`lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between space-y-6 ${
                  idx % 2 === 1 ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <ScrollReveal delay={0.2}>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-gold-dark font-semibold">
                        Company 0{idx + 1}
                      </span>
                      <span className="text-xs text-charcoal/50 font-mono">
                        {company.location}
                      </span>
                    </div>

                    <h3 className="font-serif text-3xl sm:text-4xl text-navy font-light">
                      {company.name}
                    </h3>

                    <p className="text-xs font-sans uppercase tracking-wider text-gold-dark font-medium">
                      {company.role}
                    </p>

                    <GoldDivider />

                    <p className="text-sm text-charcoal/80 font-light leading-relaxed pt-1">
                      {company.description}
                    </p>

                    <div className="pt-2 space-y-2">
                      <div className="text-xs flex items-start gap-2 text-charcoal/80">
                        <strong className="text-navy font-medium shrink-0">Primary Scope:</strong>
                        <span>{company.focus}</span>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>

                <div className="pt-4 border-t border-navy/10 flex items-center justify-between">
                  <span className="text-[11px] font-sans text-charcoal/60 uppercase tracking-wider">
                    Fully Integrated Group Arm
                  </span>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-xs uppercase font-sans font-semibold tracking-widest text-navy hover:text-gold-dark transition-colors"
                  >
                    <span>Inquire with Group</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Final CTA */}
        <FinalCTA
          headline="PARTNER WITH AN INTEGRATED SAUDI ECOSYSTEM."
          subheadline="One Master Agreement. Verified Hotel Blocks. Owned Fleet Mobility. 24/7 Tech-Powered Agency Liaison."
        />
      </div>
    </PageTransition>
  );
}
