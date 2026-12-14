import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import ScrollReveal from "@/components/animations/ScrollReveal";
import PageTransition from "@/components/animations/PageTransition";
import TextReveal from "@/components/animations/TextReveal";
import ClipRevealImage from "@/components/animations/ClipRevealImage";
import FinalCTA from "@/components/home/FinalCTA";
import { SERVICES_DATA } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services Overview | Complete Ground Handling in Saudi Arabia",
  description:
    "Comprehensive B2B ground handling for Hajj & Umrah: Pre-blocked hotel inventory, Basma al Mustaqbal transport fleet, official visa coordination, Ziyarat tours, and VIP delegations.",
};

export default function ServicesPage() {
  const serviceList = [
    { ...SERVICES_DATA["umrah-packages"], num: "01", dir: "left-to-right" as const },
    { ...SERVICES_DATA["visa-processing"], num: "02", dir: "right-to-left" as const },
    { ...SERVICES_DATA["hotel-bookings"], num: "03", dir: "left-to-right" as const },
    { ...SERVICES_DATA["transportation"], num: "04", dir: "right-to-left" as const },
    { ...SERVICES_DATA["ziyarat"], num: "05", dir: "left-to-right" as const },
    { ...SERVICES_DATA["group-vip"], num: "06", dir: "right-to-left" as const },
  ];

  return (
    <PageTransition>
      <div className="bg-cream min-h-screen text-navy pt-[68px] sm:pt-[70px]">
        {/* Services Hero */}
        <section className="relative py-24 sm:py-36 bg-navy-950 text-cream overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src="https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=2000&auto=format&fit=crop"
              alt="Haram sanctuary overview"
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
                  End-to-End DMC Ground Management
                </span>
              </ScrollReveal>

              <TextReveal
                text={"EVERY ESSENTIAL SERVICE.\nONE GROUND PARTNER."}
                mode="lines"
                as="h1"
                className="font-serif text-4xl sm:text-6xl md:text-7xl text-cream font-light leading-[1.08]"
              />

              <ScrollReveal delay={0.35}>
                <p className="text-base sm:text-xl text-cream/80 font-light leading-relaxed max-w-2xl pt-2">
                  From pre-purchased hotel blocks and an owned transport fleet to visa support and spiritual Ziyarat tours — Mishkat manages every detail so your agency delivers with total confidence.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Staggered Editorial Grid with Clipping Masks and Alternating Directions */}
        <section className="py-20 sm:py-32 max-w-content mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <ScrollReveal>
              <span className="text-[10px] font-sans uppercase tracking-widest text-gold-dark font-semibold block mb-2">
                Our Capabilities
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-navy font-light">
                Tailored B2B Ground Services.
              </h2>
              <p className="text-sm sm:text-base text-charcoal/70 font-light mt-3">
                Each service category links directly to dedicated operational specifications, inventory categories, and agency contracting options.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
            {serviceList.map((service, idx) => (
              <ScrollReveal
                key={service.slug}
                delay={idx * 0.12}
                direction={idx % 2 === 0 ? "left" : "right"}
              >
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex flex-col h-full bg-white border border-navy/10 overflow-hidden transition-all duration-500 hover:border-gold hover:shadow-2xl relative"
                >
                  {/* Clipping Mask Image with Hover Scale */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-950">
                    <ClipRevealImage
                      src={service.image}
                      alt={service.title}
                      aspectRatio="aspect-[16/10]"
                      direction={service.dir}
                      delay={idx * 0.1}
                      imageClassName="group-hover:scale-108 transition-transform duration-700"
                    />

                    {/* Sequential Service Number Badge */}
                    <div className="absolute top-4 left-4 w-9 h-9 bg-navy-950/90 border border-gold/40 flex items-center justify-center z-10 shadow-sm group-hover:border-gold transition-colors">
                      <span className="font-mono text-xs font-semibold text-gold">
                        {service.num}
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-4 right-4 z-10">
                      <span className="text-[10px] uppercase tracking-widest text-gold font-sans font-medium bg-navy-950/75 px-2 py-0.5 border border-gold/25">
                        {service.subtitle}
                      </span>
                    </div>
                  </div>

                  {/* Body Content with Line-by-Line Heading & Subtle Upward Description */}
                  <div className="p-7 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-3">
                      <h3 className="font-serif text-2xl text-navy font-normal group-hover:text-gold-dark transition-colors leading-snug">
                        {service.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-charcoal/80 font-light leading-relaxed">
                        {service.shortDesc}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-navy/10 flex items-center justify-between text-xs font-sans font-semibold uppercase tracking-widest text-navy group-hover:text-gold-dark transition-colors">
                      <span>Explore Service Details</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 text-gold-dark" />
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <FinalCTA
          headline="CUSTOMISE YOUR AGENCY'S ITINERARY."
          subheadline="Discuss specific group arrivals, room requirements across Makkah and Madinah, or charter coach programs with our operations desk."
        />
      </div>
    </PageTransition>
  );
}
