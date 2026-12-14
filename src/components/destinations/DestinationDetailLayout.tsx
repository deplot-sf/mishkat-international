"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, MapPin, Building, Bus, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { DestinationDetail } from "@/lib/destinations";
import ScrollReveal from "../animations/ScrollReveal";
import TextReveal from "../animations/TextReveal";
import ClipRevealImage from "../animations/ClipRevealImage";
import GoldDivider from "../animations/GoldDivider";
import Button from "../ui/Button";

interface DestinationDetailLayoutProps {
  destination: DestinationDetail;
}

export default function DestinationDetailLayout({
  destination,
}: DestinationDetailLayoutProps) {
  const isMakkah = destination.slug === "makkah";
  const isMadinah = destination.slug === "madinah";

  return (
    <div className="bg-cream min-h-screen text-navy pt-[68px] sm:pt-[70px]">
      {/* Hero Section */}
      <section className="relative py-24 sm:py-32 bg-navy-950 text-cream overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={destination.gallery[0].url}
            alt={destination.name}
            fill
            priority
            sizes="100vw"
            className="object-cover brightness-95 contrast-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/70 via-navy-950/30 to-transparent" />
        </div>

        <div className="relative z-10 max-w-content mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <Link
              href="/destinations"
              className="inline-flex items-center gap-2 text-xs uppercase font-sans tracking-widest text-gold hover:text-gold-light mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Destinations Overview</span>
            </Link>

            <div className="max-w-4xl space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-sans uppercase tracking-[0.25em] text-gold font-semibold drop-shadow-sm">
                  {destination.tagline}
                </span>
              </div>

              {/* Line by line heading reveal */}
              <TextReveal
                text={destination.heroHeadline}
                as="h1"
                className="font-serif text-4xl sm:text-6xl md:text-7xl text-cream font-light leading-[1.08]"
              />

              <p className="text-base sm:text-xl text-cream/80 font-light leading-relaxed max-w-2xl pt-2">
                {destination.heroSubheadline}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Quick Statistics Banner with animated stagger */}
      <div className="bg-navy-900 border-y border-gold/25 py-6 text-cream">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {destination.stats.map((s, idx) => (
              <ScrollReveal key={s.label} delay={idx * 0.1}>
                <div className="space-y-1">
                  <span className="text-[10px] font-sans uppercase tracking-widest text-gold font-semibold block">
                    {s.label}
                  </span>
                  <span className="font-serif text-lg sm:text-xl text-cream font-light">
                    {s.value}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      {/* Overview & Operations Narrative */}
      <section className="py-20 sm:py-28 max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7 space-y-6">
            <ScrollReveal>
              <span className="text-[10px] font-sans uppercase tracking-widest text-gold-dark font-semibold">
                Destination Presence
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-navy font-light">
                On-Ground Coordination in {destination.name}
              </h2>
              <GoldDivider delay={0.2} />
              <div className="space-y-4 text-charcoal/85 text-base sm:text-lg leading-relaxed font-light pt-2">
                {destination.overview.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </ScrollReveal>

            {/* Local Operational Capabilities with Gold Line separators */}
            <div className="pt-8 border-t border-navy/10 space-y-6">
              <ScrollReveal delay={0.2}>
                <h3 className="font-serif text-2xl text-navy font-normal">
                  Local Operational Infrastructure
                </h3>
              </ScrollReveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {destination.groundOperations.map((op, oIdx) => (
                  <motion.div
                    key={op.title}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: isMadinah ? 0.95 : 0.75, // calmer for Madinah
                      delay: oIdx * 0.12,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="p-5 bg-white border border-navy/10 shadow-sm space-y-2 hover:border-gold/50 transition-colors"
                  >
                    <h4 className="font-serif text-lg text-navy font-medium flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-gold-dark shrink-0" />
                      <span>{op.title}</span>
                    </h4>
                    <p className="text-xs sm:text-sm text-charcoal/75 font-light leading-relaxed">
                      {op.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Accommodation Zones */}
          <div className="lg:col-span-5 space-y-6">
            <ScrollReveal delay={0.2}>
              <div className="bg-white border border-navy/10 p-6 sm:p-8 shadow-md space-y-6">
                <div>
                  <span className="text-[10px] font-sans uppercase tracking-widest text-gold-dark font-semibold">
                    Curated Inventory
                  </span>
                  <h3 className="font-serif text-2xl text-navy font-normal mt-1">
                    Accommodation Zones
                  </h3>
                  <p className="text-xs text-charcoal/70 font-light mt-1">
                    Pre-blocked hotel room inventory distributed across strategic hospitality sectors.
                  </p>
                </div>

                <GoldDivider />

                <div className="space-y-6 pt-2">
                  {destination.zones.map((zone, zIdx) => (
                    <motion.div
                      key={zone.name}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: isMadinah ? 0.9 : 0.7,
                        delay: zIdx * 0.14,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="space-y-2 pb-4 border-b border-navy/5 last:border-0 last:pb-0"
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="font-serif text-lg text-navy font-medium">
                          {zone.name}
                        </h4>
                        <span className="text-[10px] uppercase font-sans tracking-wider text-gold-dark font-medium bg-gold/10 px-2 py-0.5">
                          {zone.category}
                        </span>
                      </div>
                      <p className="text-xs text-charcoal/75 font-light leading-relaxed">
                        {zone.description}
                      </p>
                      <ul className="space-y-1 pt-1">
                        {zone.highlights.map((hl, hIdx) => (
                          <li key={hIdx} className="text-[11px] text-charcoal/65 flex items-center gap-1.5">
                            <span className="text-gold font-bold">•</span>
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>

                <div className="pt-4 border-t border-navy/10">
                  <Button
                    href="/contact"
                    variant="gold"
                    size="md"
                    showArrow
                    className="w-full"
                  >
                    Request {destination.name} Allocations
                  </Button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Photography Gallery with Smooth Mask Reveals */}
      <section className="py-20 bg-white border-t border-navy/10">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-2 mb-10 text-center">
            <span className="text-[10px] font-sans uppercase tracking-widest text-gold-dark font-semibold">
              Visual Sanctuary
            </span>
            <TextReveal
              text={`${destination.name} in Focus`}
              as="h3"
              className="font-serif text-3xl sm:text-4xl text-navy font-light justify-center"
            />
          </div>

          <div
            className={
              destination.gallery.length === 1
                ? "max-w-3xl mx-auto"
                : destination.gallery.length === 2
                ? "grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto"
                : destination.gallery.length === 3
                ? "grid grid-cols-1 sm:grid-cols-3 gap-6"
                : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            }
          >
            {destination.gallery.map((item, idx) => (
              <div key={idx} className="group flex flex-col space-y-2">
                <ClipRevealImage
                  src={item.url}
                  alt={item.caption}
                  aspectRatio={destination.gallery.length === 1 ? "aspect-[16/9]" : "aspect-[4/3]"}
                  direction={idx % 2 === 0 ? "bottom-to-top" : "left-to-right"}
                  delay={idx * 0.15}
                  duration={isMadinah ? 1.5 : 1.2}
                  className="shadow-sm border border-navy/10"
                  imageClassName="hover:scale-108 transition-transform duration-700"
                />
                <p
                  className={`text-[11px] text-charcoal/70 font-light leading-snug pt-1 ${
                    destination.gallery.length === 1 ? "text-center" : ""
                  }`}
                >
                  {item.caption}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
