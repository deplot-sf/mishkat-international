import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Users, ShieldCheck, MapPin, Building2, CheckCircle2 } from "lucide-react";
import ScrollReveal from "@/components/animations/ScrollReveal";
import PageTransition from "@/components/animations/PageTransition";
import TextReveal from "@/components/animations/TextReveal";
import Counter from "@/components/animations/Counter";
import ClipRevealImage from "@/components/animations/ClipRevealImage";
import GoldDivider from "@/components/animations/GoldDivider";
import FinalCTA from "@/components/home/FinalCTA";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us | A Legacy of Trust in Makkah al-Mukarramah",
  description:
    "Founded in 2011 in Makkah, Mishkat International provides over 15 years of frontline Hajj and Umrah ground handling for international travel agencies.",
};

export default function AboutPage() {
  const stats = [
    { label: "FOUNDED IN MAKKAH", value: "2011", desc: "Permanent Saudi headquarters" },
    { label: "OPERATIONAL EXPERIENCE", value: "15+", desc: "Years serving global agencies" },
    { label: "GROUND DISPATCH", value: "24/7", desc: "Multilingual field teams" },
    { label: "HOLY CITIES COVERED", value: "02", desc: "Makkah & Madinah operations" },
  ];

  const leadershipTeam = [
    {
      title: "Director of In-Kingdom Operations",
      division: "Makkah Central Headquarters",
      experience: "15+ Years Pilgrimage Leadership",
      desc: "Directs Haram plaza field coordinators, baggage transit protocols, and hotel allocations across Makkah and Madinah.",
      image: "/images/leader-operations.jpg",
    },
    {
      title: "Head of Fleet & Ground Logistics",
      division: "Basma al Mustaqbal Mobility",
      experience: "Fleet Management & Route Strategy",
      desc: "Leads airport terminal meet-and-assist operations in Jeddah and Madinah, intercity coach schedules, and VIP chauffeur teams.",
      image: "/images/leader-fleet.jpg",
    },
    {
      title: "Chief of Partner Agency Accounts",
      division: "Global Travel Agency Desk",
      experience: "International B2B Relations",
      desc: "Manages key agency contracts worldwide, ensuring transparent B2B pricing, guaranteed room blocks, and tailored group configurations.",
      image: "/images/leader-accounts.jpg",
    },
  ];

  return (
    <PageTransition>
      <div className="bg-cream min-h-screen text-navy pt-[68px] sm:pt-[70px]">
        {/* Cinematic Full-Width Hero */}
        <section className="relative py-24 sm:py-36 bg-navy-950 text-cream overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src="https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=2000&auto=format&fit=crop"
              alt="Makkah al-Mukarramah Aerial View"
              fill
              priority
              sizes="100vw"
              className="object-cover brightness-95 contrast-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-950/70 via-navy-950/30 to-transparent" />
          </div>

          <div className="relative z-10 max-w-content mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl space-y-4">
              <ScrollReveal delay={0.1}>
                <div className="inline-flex items-center gap-2 px-3 py-1 border border-gold/40 bg-navy-900/80 text-[10px] uppercase font-sans tracking-[0.25em] text-gold">
                  Our Origins & Heritage
                </div>
              </ScrollReveal>

              {/* Heading line-by-line reveal */}
              <TextReveal
                text={"ROOTED IN MAKKAH.\nCONNECTED TO THE WORLD."}
                mode="lines"
                as="h1"
                className="font-serif text-4xl sm:text-6xl md:text-7xl text-cream font-light leading-[1.08]"
              />

              {/* Supporting text staggered reveal */}
              <ScrollReveal delay={0.35}>
                <p className="text-base sm:text-xl text-cream/80 font-light leading-relaxed max-w-2xl pt-2">
                  Founded in 2011 and headquartered in the Holy City of Makkah, Mishkat International is an established Saudi Destination Management Company dedicated exclusively to empowering international travel agencies.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Statistics Bar with Count-Up Animations */}
        <div className="bg-navy-900 border-y border-gold/25 py-8 text-cream">
          <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((s, idx) => (
                <ScrollReveal key={s.label} delay={idx * 0.1}>
                  <div className="space-y-1">
                    <span className="text-[10px] font-sans uppercase tracking-widest text-gold font-semibold block">
                      {s.label}
                    </span>
                    <div className="font-serif text-3xl sm:text-4xl text-cream font-light">
                      <Counter value={s.value} duration={1.8} />
                    </div>
                    <span className="text-xs text-cream/60 font-light block">
                      {s.desc}
                    </span>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>

        {/* Full-Page Company Introduction with Full-Bleed Clock Tower Panorama */}
        <section className="relative w-full min-h-[680px] lg:min-h-[780px] flex items-center overflow-hidden bg-[#FAF6F0] py-20 sm:py-28 lg:py-32">
          {/* Complete Full-Page Background: High-Resolution Panoramic Makkah Clock Tower */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/makkah-clock-tower.jpg"
              alt="Holy Makkah Clock Tower and Minarets in Morning Light"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[85%_top] sm:object-[82%_top] lg:object-[86%_top] xl:object-right-top"
            />
            {/* Atmospheric gradient wash: ensures text is 100% visible and high-contrast on left/center */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#FAF6F0] via-[#FAF6F0]/95 via-45% md:via-55% lg:via-60% to-[#FAF6F0]/20 lg:to-transparent" />
          </div>

          {/* Foreground Editorial Content positioned over the open sky */}
          <div className="relative z-10 max-w-content mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-2xl lg:max-w-3xl space-y-6">
              <ScrollReveal>
                <div className="flex items-center gap-3 text-[11px] font-sans font-semibold tracking-widest uppercase text-[#A8874E] mb-2">
                  <span className="w-8 sm:w-10 h-[2px] bg-[#B59155] inline-block" />
                  <span>The Company Identity</span>
                </div>
              </ScrollReveal>

              <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal leading-[1.08] tracking-tight">
                <span className="block text-[#172D50]">A Legacy of Trust.</span>
                <span className="block italic text-[#B59155] font-light mt-1">
                  A Commitment to Every Journey.
                </span>
              </h2>

              <GoldDivider delay={0.2} />

              <ScrollReveal delay={0.25}>
                <div className="space-y-4 text-[#292929]/90 text-base sm:text-lg leading-relaxed font-light">
                  <p>
                    Headquartered in Makkah al-Mukarramah since 2011, Mishkat International operates as a premier Destination Management Company (DMC) serving travel agencies and tour operators across the United Kingdom, Europe, North America, Southeast Asia, South Asia, and the Middle East.
                  </p>
                  <p>
                    Our leadership brings together more than 15 years of frontline ground-handling experience. From the initial reservation of verified room blocks to the dispatch of airport coaches and the supervision of daily prayer transfers, we maintain complete operational accountability.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.35}>
                <div className="p-5 bg-white/90 backdrop-blur-md border-l-4 border-[#B59155] text-sm text-[#172D50] shadow-lg mt-6 rounded-r-xl max-w-xl">
                  <strong className="block text-xs uppercase tracking-widest text-[#A8874E] mb-1 font-semibold">
                    The Mishkat Principle
                  </strong>
                  &ldquo;We don&apos;t sell to pilgrims directly. We exist to make your agency look great.&rdquo;
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Our Story: Alternating image and text reveals with animated gold separators */}
        <section className="py-20 sm:py-28 bg-white border-t border-navy/10">
          <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
            {/* Story Block 1: Left Image, Right Text */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="lg:col-span-6">
                <ClipRevealImage
                  src="/images/about-chapter-1-kaaba.jpg"
                  alt="Holy Kaaba and Sacred Colonnade in Makkah"
                  aspectRatio="aspect-[4/3]"
                  direction="left-to-right"
                  className="shadow-xl border border-navy/10 rounded-xl overflow-hidden"
                />
              </div>

              <div className="lg:col-span-6 space-y-5">
                <ScrollReveal direction="right" delay={0.2}>
                  <span className="text-[10px] font-sans uppercase tracking-widest text-gold-dark font-semibold block">
                    Chapter 01 · 2011 Inception
                  </span>
                  <h3 className="font-serif text-3xl sm:text-4xl text-navy font-light">
                    Built by Pilgrimage Veterans
                  </h3>
                  <GoldDivider />
                  <p className="text-sm sm:text-base text-charcoal/80 font-light leading-relaxed">
                    Mishkat was created to solve the persistent operational vulnerabilities travel agencies face when dealing with fragmented third-party brokers. By establishing direct contracts with Makkah and Madinah hotels and acquiring fleet infrastructure, we created an accountable ground partner in the Kingdom.
                  </p>
                </ScrollReveal>
              </div>
            </div>

            {/* Story Block 2: Right Image, Left Text (Alternating) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="lg:col-span-6 space-y-5 order-2 lg:order-1">
                <ScrollReveal direction="left" delay={0.2}>
                  <span className="text-[10px] font-sans uppercase tracking-widest text-gold-dark font-semibold block">
                    Chapter 02 · Integrated Operations
                  </span>
                  <h3 className="font-serif text-3xl sm:text-4xl text-navy font-light">
                    Mobility and Digital Systems
                  </h3>
                  <GoldDivider />
                  <p className="text-sm sm:text-base text-charcoal/80 font-light leading-relaxed">
                    Recognising that transport delays and communication friction damage an agency&apos;s reputation, Mishkat integrated Basma al Mustaqbal for direct coach operations and NOMO Travel Solutions for 24/7 travel-tech coordination. Every bus manifest and hotel voucher is synced in real-time.
                  </p>
                </ScrollReveal>
              </div>

              <div className="lg:col-span-6 order-1 lg:order-2">
                <ClipRevealImage
                  src="/images/pillar-card-2-hd.jpg"
                  alt="Basma al Mustaqbal Luxury Ground Transportation Fleet"
                  aspectRatio="aspect-[4/3]"
                  direction="right-to-left"
                  className="shadow-xl border border-navy/10 rounded-xl overflow-hidden"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Leadership: Reveal portraits through elegant image masks + sequential introductions */}
        <section className="py-20 sm:py-32 max-w-content mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <span className="text-[10px] font-sans uppercase tracking-widest text-gold-dark font-semibold block mb-2">
              The Leadership Core
            </span>
            <TextReveal
              text={"SEASONED IN-KINGDOM LEADERSHIP."}
              as="h2"
              className="font-serif text-3xl sm:text-5xl text-navy font-light"
            />
            <p className="text-sm sm:text-base text-charcoal/70 font-light mt-3">
              Steered by verified operational directors physically stationed in Makkah and Madinah throughout every season.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leadershipTeam.map((lead, idx) => (
              <ScrollReveal key={lead.title} delay={idx * 0.15}>
                <div className="group bg-white border border-navy/10 overflow-hidden shadow-md hover:border-gold hover:shadow-xl transition-all duration-500">
                  {/* Portrait with clipping mask & subtle hover scale */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy-950">
                    <ClipRevealImage
                      src={lead.image}
                      alt={lead.title}
                      aspectRatio="aspect-[4/3]"
                      direction="bottom-to-top"
                      delay={idx * 0.15}
                      imageClassName="group-hover:scale-108 transition-transform duration-700 brightness-90"
                    />
                    <div className="absolute bottom-3 left-4 right-4 z-10">
                      <span className="text-[10px] uppercase font-sans tracking-widest text-gold font-medium bg-navy-950/80 px-2 py-0.5 border border-gold/30">
                        {lead.experience}
                      </span>
                    </div>
                  </div>

                  {/* Bio & Scope */}
                  <div className="p-6 space-y-3">
                    <span className="text-[10px] font-sans uppercase tracking-widest text-gold-dark font-semibold block">
                      {lead.division}
                    </span>
                    <h3 className="font-serif text-xl text-navy font-normal group-hover:text-gold-dark transition-colors">
                      {lead.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-charcoal/75 font-light leading-relaxed">
                      {lead.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <FinalCTA />
      </div>
    </PageTransition>
  );
}
