import { Metadata } from "next";
import Image from "next/image";
import { Phone, Mail, Globe, MapPin, Clock, ShieldCheck } from "lucide-react";
import ScrollReveal from "@/components/animations/ScrollReveal";
import PageTransition from "@/components/animations/PageTransition";
import TextReveal from "@/components/animations/TextReveal";
import GoldDivider from "@/components/animations/GoldDivider";
import EnquiryForm from "@/components/ui/EnquiryForm";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact & Partnership | Become a Mishkat Partner",
  description:
    "Connect with Mishkat International Head Office in Makkah. B2B Hajj and Umrah ground handling proposals, room block allocations, and coach logistics.",
};

export default function ContactPage() {
  return (
    <PageTransition>
      <div className="bg-cream min-h-screen text-navy pt-[68px] sm:pt-[70px]">
        {/* Cinematic Hero */}
        <section className="relative py-20 sm:py-28 bg-navy-950 text-cream overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/makkah-clock-tower.jpg"
              alt="Makkah Sanctuary and Clock Tower"
              fill
              priority
              sizes="100vw"
              className="object-cover brightness-50 contrast-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/60 to-navy-950/80" />
          </div>

          <div className="relative z-10 max-w-content mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="max-w-3xl mx-auto space-y-4">
              <ScrollReveal delay={0.1}>
                <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-gold font-semibold block">
                  B2B Agency Relations
                </span>
              </ScrollReveal>

              {/* Heading line-by-line reveal */}
              <TextReveal
                text={"LET'S BUILD YOUR NEXT\nPILGRIMAGE TOGETHER."}
                mode="lines"
                as="h1"
                className="font-serif text-4xl sm:text-6xl md:text-7xl text-cream font-light leading-[1.08] justify-center"
              />

              <ScrollReveal delay={0.35}>
                <p className="text-base sm:text-xl text-cream/80 font-light leading-relaxed max-w-2xl mx-auto pt-2">
                  Connect with Mishkat International to discuss your upcoming groups, accommodation requirements and ground-handling needs across the Two Holy Cities.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Main Content Area: Form & Official Corporate Coordinates */}
        <section className="py-16 sm:py-24 max-w-content mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left 7 Columns: The Functional B2B Enquiry Form */}
            <div className="lg:col-span-7">
              <ScrollReveal delay={0.15}>
                <EnquiryForm />
              </ScrollReveal>
            </div>

            {/* Right 5 Columns: Verified Contact Coordinates with subtle stagger */}
            <div className="lg:col-span-5 space-y-8">
              <ScrollReveal delay={0.25} direction="right">
                <div className="bg-navy-950 border border-gold/30 p-8 sm:p-10 text-cream shadow-2xl space-y-8">
                  <div>
                    <span className="text-[10px] font-sans uppercase tracking-widest text-gold font-semibold">
                      Direct In-Kingdom Contact
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl text-cream font-light mt-1">
                      Makkah Headquarters
                    </h3>
                    <GoldDivider />
                    <p className="text-xs text-cream/70 font-light mt-2 leading-relaxed">
                      Our senior operations leadership is physically stationed in Makkah to facilitate direct contracts and instant operational support.
                    </p>
                  </div>

                  <div className="space-y-6 pt-2">
                    {/* Address */}
                    <div className="flex items-start gap-4">
                      <div className="w-9 h-9 bg-navy-900 border border-gold/40 flex items-center justify-center text-gold shrink-0 mt-0.5">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] uppercase tracking-wider text-gold font-sans font-semibold block">
                          Office Location
                        </span>
                        <p className="text-xs text-cream/90 leading-relaxed font-light">
                          {SITE_CONFIG.contact.address.full}
                        </p>
                      </div>
                    </div>

                    {/* Telephone */}
                    <div className="flex items-start gap-4">
                      <div className="w-9 h-9 bg-navy-900 border border-gold/40 flex items-center justify-center text-gold shrink-0 mt-0.5">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] uppercase tracking-wider text-gold font-sans font-semibold block">
                          Direct Telephone
                        </span>
                        <a
                          href={`tel:${SITE_CONFIG.contact.phoneClean}`}
                          className="text-sm font-mono text-cream hover:text-gold transition-colors block"
                        >
                          {SITE_CONFIG.contact.phone}
                        </a>
                        <span className="text-[10px] text-cream/50 block">
                          Sunday – Thursday, 09:00 – 18:00 (Makkah GMT+3)
                        </span>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex items-start gap-4">
                      <div className="w-9 h-9 bg-navy-900 border border-gold/40 flex items-center justify-center text-gold shrink-0 mt-0.5">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] uppercase tracking-wider text-gold font-sans font-semibold block">
                          Agency Proposals Email
                        </span>
                        <a
                          href={`mailto:${SITE_CONFIG.contact.email}`}
                          className="text-sm text-cream hover:text-gold transition-colors block"
                        >
                          {SITE_CONFIG.contact.email}
                        </a>
                        <span className="text-[10px] text-cream/50 block">
                          Monitored 24/7 by operations and dispatch
                        </span>
                      </div>
                    </div>

                    {/* Website */}
                    <div className="flex items-start gap-4">
                      <div className="w-9 h-9 bg-navy-900 border border-gold/40 flex items-center justify-center text-gold shrink-0 mt-0.5">
                        <Globe className="w-4 h-4" />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] uppercase tracking-wider text-gold font-sans font-semibold block">
                          Official Corporate Domain
                        </span>
                        <a
                          href={SITE_CONFIG.contact.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-sm text-cream hover:text-gold transition-colors block"
                        >
                          {SITE_CONFIG.contact.website}
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Operational Guarantee Note */}
                  <div className="p-4 bg-navy-900/90 border border-gold/20 text-xs text-cream/80 font-light flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                    <p className="leading-relaxed">
                      All travel agent partnership inquiries are handled under strict confidentiality. We protect your agency&apos;s brand and retail client relationships.
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
