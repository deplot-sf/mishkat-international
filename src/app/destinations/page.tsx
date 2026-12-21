import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import ScrollReveal from "@/components/animations/ScrollReveal";
import PageTransition from "@/components/animations/PageTransition";
import TextReveal from "@/components/animations/TextReveal";
import ClipRevealImage from "@/components/animations/ClipRevealImage";
import GoldDivider from "@/components/animations/GoldDivider";
import FinalCTA from "@/components/home/FinalCTA";
import { DESTINATIONS_DATA } from "@/lib/destinations";

export const metadata: Metadata = {
  title: "Destinations Overview | The Two Holy Cities",
  description:
    "Explore Mishkat International's ground-handling footprint across Makkah al-Mukarramah and Madinah al-Munawwarah: hotel zones, Markaziyah inventory, and coordinated transit.",
};

export default function DestinationsPage() {
  const makkah = DESTINATIONS_DATA["makkah"];
  const madinah = DESTINATIONS_DATA["madinah"];
  const regionalDestinations = [
    DESTINATIONS_DATA["jeddah"],
    DESTINATIONS_DATA["riyadh"],
    DESTINATIONS_DATA["alula"],
    DESTINATIONS_DATA["taif"],
    DESTINATIONS_DATA["yanbu"],
    DESTINATIONS_DATA["tabuk"],
    DESTINATIONS_DATA["dammam"],
    DESTINATIONS_DATA["jizan"],
    DESTINATIONS_DATA["abha"],
  ];

  return (
    <PageTransition>
      <div className="bg-cream min-h-screen text-navy pt-[68px] sm:pt-[70px]">
        {/* Destinations Hero */}
        <section className="relative py-24 sm:py-36 bg-navy-950 text-cream overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/Makkah Grand Mosque at Dusk.png"
              alt="Makkah Grand Mosque Sanctuary at Dusk"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center brightness-90 contrast-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-950/75 via-navy-950/35 to-transparent" />
          </div>

          <div className="relative z-10 max-w-content mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl space-y-4">
              <ScrollReveal delay={0.1}>
                <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-gold font-semibold block">
                  Sacred Geography
                </span>
              </ScrollReveal>

              <TextReveal
                text={"THE TWO HOLY CITIES.\nONE TRUSTED PARTNER."}
                mode="lines"
                as="h1"
                className="font-serif text-4xl sm:text-6xl md:text-7xl text-cream font-light leading-[1.08]"
              />

              <ScrollReveal delay={0.35}>
                <p className="text-base sm:text-xl text-cream/80 font-light leading-relaxed max-w-2xl pt-2">
                  Operating with local ground teams stationed directly in Makkah al-Mukarramah and Madinah al-Munawwarah to ensure exceptional guest hospitality at every step.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Detailed Two Destinations Showcase */}
        <section className="py-20 sm:py-32 max-w-content mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {/* Makkah Feature Block with Large Image Mask & Sequential Information */}
          <div className="bg-white border border-navy/10 overflow-hidden shadow-xl grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 relative aspect-[4/3] lg:aspect-auto w-full min-h-[420px] bg-navy-950">
              <ClipRevealImage
                src={makkah.gallery[0].url}
                alt={makkah.name}
                aspectRatio="aspect-auto h-full"
                direction="bottom-to-top"
                className="w-full h-full"
                imageClassName="hover:scale-108 transition-transform duration-700"
              />
              <div className="absolute top-4 left-4 px-3 py-1 bg-navy-950/90 border border-gold/40 text-[10px] uppercase font-sans tracking-widest text-gold z-10">
                Global Headquarters · Makkah
              </div>
            </div>

            <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-between space-y-6">
              <ScrollReveal delay={0.15}>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-gold-dark font-semibold">
                      Destination 01
                    </span>
                    <span className="font-serif text-xl text-navy/40">
                      {makkah.arabicName}
                    </span>
                  </div>

                  <h2 className="font-serif text-3xl sm:text-4xl text-navy font-light">
                    {makkah.name}
                  </h2>

                  <GoldDivider />

                  <p className="text-xs sm:text-sm text-charcoal/80 font-light leading-relaxed">
                    {makkah.overview[0]}
                  </p>

                  <div className="space-y-2 pt-2">
                    <span className="text-[11px] font-sans uppercase tracking-wider text-navy font-medium block">
                      Inventory Sectors:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                      <div className="p-2.5 bg-cream/50 border border-navy/5">
                        <strong className="block text-navy font-medium">Haram Towers</strong>
                        <span className="text-charcoal/60 text-[11px]">0 - 250m Luxury</span>
                      </div>
                      <div className="p-2.5 bg-cream/50 border border-navy/5">
                        <strong className="block text-navy font-medium">Aziziyah</strong>
                        <span className="text-charcoal/60 text-[11px]">Group Capacity</span>
                      </div>
                      <div className="p-2.5 bg-cream/50 border border-navy/5">
                        <strong className="block text-navy font-medium">Misfalah</strong>
                        <span className="text-charcoal/60 text-[11px]">Mid-Tier Value</span>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <div className="pt-4 border-t border-navy/10 flex items-center justify-between">
                <Link
                  href="/destinations/makkah"
                  className="inline-flex items-center gap-2 text-xs uppercase font-sans font-semibold tracking-widest text-navy hover:text-gold-dark transition-colors group"
                >
                  <span>Explore Full Makkah Operations</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Madinah Feature Block with Green Dome Mask Reveal & Staggered Elements */}
          <div className="bg-white border border-navy/10 overflow-hidden shadow-xl grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-between space-y-6 order-2 lg:order-1">
              <ScrollReveal delay={0.15}>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-gold-dark font-semibold">
                      Destination 02
                    </span>
                    <span className="font-serif text-xl text-navy/40">
                      {madinah.arabicName}
                    </span>
                  </div>

                  <h2 className="font-serif text-3xl sm:text-4xl text-navy font-light">
                    {madinah.name}
                  </h2>

                  <GoldDivider />

                  <p className="text-xs sm:text-sm text-charcoal/80 font-light leading-relaxed">
                    {madinah.overview[0]}
                  </p>

                  <div className="space-y-2 pt-2">
                    <span className="text-[11px] font-sans uppercase tracking-wider text-navy font-medium block">
                      Markaziyah Sectors:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                      <div className="p-2.5 bg-cream/50 border border-navy/5">
                        <strong className="block text-navy font-medium">Northern Ring</strong>
                        <span className="text-charcoal/60 text-[11px]">Steps to Rawdah</span>
                      </div>
                      <div className="p-2.5 bg-cream/50 border border-navy/5">
                        <strong className="block text-navy font-medium">Central Plaza</strong>
                        <span className="text-charcoal/60 text-[11px]">Pedestrian Direct</span>
                      </div>
                      <div className="p-2.5 bg-cream/50 border border-navy/5">
                        <strong className="block text-navy font-medium">Southern Ring</strong>
                        <span className="text-charcoal/60 text-[11px]">Charter Capacity</span>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <div className="pt-4 border-t border-navy/10 flex items-center justify-between">
                <Link
                  href="/destinations/madinah"
                  className="inline-flex items-center gap-2 text-xs uppercase font-sans font-semibold tracking-widest text-navy hover:text-gold-dark transition-colors group"
                >
                  <span>Explore Full Madinah Operations</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 relative aspect-[4/3] lg:aspect-auto w-full min-h-[420px] bg-navy-950 order-1 lg:order-2">
              <ClipRevealImage
                src={madinah.gallery[0].url}
                alt={madinah.name}
                aspectRatio="aspect-auto h-full"
                direction="bottom-to-top"
                className="w-full h-full"
                imageClassName="hover:scale-108 transition-transform duration-700"
              />
              <div className="absolute top-4 right-4 px-3 py-1 bg-navy-950/90 border border-gold/40 text-[10px] uppercase font-sans tracking-widest text-gold z-10">
                Pre-Blocked Markaziyah Allocations
              </div>
            </div>
          </div>

          {/* Kingdom-Wide Regional & Umrah-Plus Destinations */}
          <div className="pt-8 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-navy/10 pb-6">
              <div>
                <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-gold-dark font-semibold block mb-2">
                  Kingdom-Wide Coverage
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-navy font-light">
                  Regional &amp; Umrah-Plus Destinations
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-charcoal/70 font-light max-w-md">
                Seamless B2B ground handling, fleet transfers, and curated hotel inventory across the Kingdom&apos;s key cultural, coastal, and highland cities.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {regionalDestinations.map((dest, idx) => (
                <Link
                  key={dest.slug}
                  href={`/destinations/${dest.slug}`}
                  className="group bg-white border border-navy/10 overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 flex flex-col justify-between hover:-translate-y-1"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full bg-navy-950 overflow-hidden">
                      <Image
                        src={dest.gallery[0].url}
                        alt={dest.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 25vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-navy-950/85 border border-gold/40 text-[10px] font-mono text-gold">
                        0{idx + 3}
                      </span>
                      <span className="absolute bottom-3 right-3 font-serif text-lg text-cream/90">
                        {dest.arabicName}
                      </span>
                    </div>

                    <div className="p-5 space-y-2">
                      <h3 className="font-serif text-2xl text-navy font-light group-hover:text-gold-dark transition-colors">
                        {dest.name}
                      </h3>
                      <p className="text-[11px] font-sans uppercase tracking-wider text-gold-dark font-medium">
                        {dest.stats[0]?.value}
                      </p>
                      <p className="text-xs text-charcoal/75 font-light leading-relaxed line-clamp-3">
                        {dest.overview[0]}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 py-3.5 border-t border-navy/10 flex items-center justify-between text-[11px] font-sans uppercase tracking-widest font-semibold text-navy group-hover:text-gold-dark transition-colors">
                    <span>Explore {dest.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <FinalCTA
          headline="SECURE BOTH CITIES UNDER ONE CONTRACT."
          subheadline="Simplify your billing, transport manifests, and room allocations by consolidating both Makkah and Madinah with Mishkat International."
        />
      </div>
    </PageTransition>
  );
}
