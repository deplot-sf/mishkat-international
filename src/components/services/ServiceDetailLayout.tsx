"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { ServiceDetail } from "@/lib/services";
import ScrollReveal from "../animations/ScrollReveal";
import TextReveal from "../animations/TextReveal";
import GoldDivider from "../animations/GoldDivider";
import Button from "../ui/Button";

interface ServiceDetailLayoutProps {
  service: ServiceDetail;
}

export default function ServiceDetailLayout({ service }: ServiceDetailLayoutProps) {
  const isUmrah = service.slug === "umrah-packages";
  const isVisa = service.slug === "visa-processing";
  const isHotel = service.slug === "hotel-bookings";
  const isTransport = service.slug === "transportation";
  const isZiyarat = service.slug === "ziyarat";
  const isVIP = service.slug === "group-vip";

  return (
    <div className="bg-cream min-h-screen text-navy pt-[68px] sm:pt-[70px]">
      {/* Hero Section */}
      <section className="relative py-20 sm:py-28 bg-navy-950 text-cream overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={service.image}
            alt={service.title}
            fill
            priority
            sizes="100vw"
            className="object-cover brightness-50 contrast-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/60 to-navy-950/80" />
        </div>

        <div className="relative z-10 max-w-content mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs uppercase font-sans tracking-widest text-gold hover:text-gold-light mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Services Overview</span>
            </Link>

            <div className="max-w-4xl space-y-4">
              <span className="text-[11px] font-sans uppercase tracking-[0.25em] text-gold font-semibold block">
                {service.subtitle}
              </span>

              {/* Line by line text reveal */}
              <TextReveal
                text={service.heroHeadline}
                as="h1"
                className="font-serif text-3xl sm:text-5xl md:text-6xl text-cream font-light leading-[1.12]"
              />

              <p className="text-base sm:text-xl text-cream/80 font-light leading-relaxed max-w-2xl pt-2">
                {service.heroSubheadline}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Main Content & Specs Grid */}
      <section className="py-20 sm:py-28 max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Main Content Column */}
          <div className="lg:col-span-7 space-y-12">
            {/* Overview Paragraphs */}
            <ScrollReveal>
              <div className="space-y-2">
                <span className="text-[10px] font-sans uppercase tracking-widest text-gold-dark font-semibold">
                  Service Narrative
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-navy font-light">
                  Strategic Ground Operations
                </h2>
              </div>
              <GoldDivider delay={0.2} />
              <div className="space-y-4 text-charcoal/85 text-base sm:text-lg leading-relaxed font-light mt-6">
                {service.overview.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </ScrollReveal>

            {/* Service-Specific Narrative Treatments */}
            {isHotel && (
              <ScrollReveal delay={0.25}>
                <div className="space-y-4 p-6 bg-white border border-gold/30 shadow-sm">
                  <span className="text-xs font-sans uppercase tracking-widest text-gold-dark font-medium block">
                    Three-Stage Hospitality Reveal
                  </span>
                  <p className="text-xs sm:text-sm text-charcoal/80 font-light leading-relaxed">
                    Our hotel contracting encompasses prime exterior tower positioning, luxury room furnishings (Double, Triple, Quad), and dedicated group catering banquet halls to ensure full guest satisfaction.
                  </p>
                </div>
              </ScrollReveal>
            )}

            {isVisa && (
              <ScrollReveal delay={0.25}>
                <div className="p-5 bg-navy-950 text-cream border border-gold/40 space-y-2">
                  <div className="flex items-center gap-2 text-gold">
                    <ShieldCheck className="w-5 h-5 shrink-0" />
                    <span className="text-xs uppercase font-sans tracking-widest font-medium">
                      Official Compliance & Pre-Audit
                    </span>
                  </div>
                  <p className="text-xs text-cream/80 font-light leading-relaxed">
                    All agency manifests are audited for passport validity, photo criteria, and matching confirmed room booking numbers before submission to official Saudi channels.
                  </p>
                  <GoldDivider />
                </div>
              </ScrollReveal>
            )}

            {isTransport && (
              <ScrollReveal delay={0.25}>
                <div className="p-5 bg-white border-l-2 border-gold shadow-sm space-y-2">
                  <span className="text-xs font-sans uppercase tracking-widest text-navy font-medium block">
                    Owned Fleet Dispatch by Basma al Mustaqbal
                  </span>
                  <p className="text-xs sm:text-sm text-charcoal/80 font-light leading-relaxed">
                    Direct ownership of 49-seater tourist coaches, executive VIP GMC Yukons, and Mercedes vans eliminates third-party reliability failures. Continuous flight synchronization prevents stranded pilgrims at airport terminals.
                  </p>
                </div>
              </ScrollReveal>
            )}

            {/* Core Features with Staggered Entrance */}
            <ScrollReveal delay={0.2}>
              <div className="space-y-6 pt-6 border-t border-navy/10">
                <h3 className="font-serif text-2xl sm:text-3xl text-navy font-normal">
                  Key Deliverables for Partner Agencies
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {service.features.map((feat, fIdx) => (
                    <motion.div
                      key={feat.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.7, delay: fIdx * 0.12 }}
                      className="p-5 bg-white border border-navy/10 shadow-sm space-y-2 hover:border-gold/50 transition-colors"
                    >
                      <h4 className="font-serif text-lg text-navy font-medium">
                        {feat.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-charcoal/75 font-light leading-relaxed">
                        {feat.desc}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Sidebar: Specifications & Action */}
          <div className="lg:col-span-5 space-y-8">
            <ScrollReveal delay={0.2}>
              {/* Specifications Card */}
              <div className="bg-navy-900 border border-gold/30 p-6 sm:p-8 text-cream shadow-xl space-y-6">
                <div>
                  <span className="text-[10px] font-sans uppercase tracking-widest text-gold font-semibold">
                    Service Parameters
                  </span>
                  <h3 className="font-serif text-2xl text-cream font-light mt-1">
                    B2B Specifications
                  </h3>
                </div>

                <div className="space-y-3.5 border-t border-cream/10 pt-4">
                  {service.specifications.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex flex-col sm:flex-row sm:items-center justify-between text-xs py-1.5 border-b border-cream/5 gap-1"
                    >
                      <span className="text-cream/60 font-sans uppercase tracking-wider text-[11px]">
                        {spec.label}
                      </span>
                      <span className="text-cream font-medium text-right">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Operational Benefits Checkmarks */}
                <div className="space-y-3 pt-2">
                  <span className="text-[10px] font-sans uppercase tracking-widest text-gold font-semibold block">
                    Agency Advantages
                  </span>
                  <ul className="space-y-2 text-xs text-cream/80 font-light">
                    {service.operationalBenefits.map((ben, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                        <span>{ben}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Direct CTA */}
                <div className="pt-4 border-t border-cream/10 space-y-3">
                  <Button
                    href="/contact"
                    variant="gold"
                    size="md"
                    showArrow
                    className="w-full"
                  >
                    Enquire for {service.title}
                  </Button>
                  <p className="text-[10px] text-cream/50 text-center uppercase tracking-wider">
                    Direct Quote within 24 Hours
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Support Note */}
            <ScrollReveal delay={0.3}>
              <div className="p-6 bg-white border border-navy/10 text-navy space-y-2">
                <span className="text-[10px] uppercase font-sans tracking-widest text-gold-dark font-medium">
                  Head Office Contact
                </span>
                <p className="text-xs text-charcoal/80 leading-relaxed font-light">
                  Need a bespoke combination of this service with special flight charters, VIP presidential suites or specific visa documentation assistance?
                </p>
                <div className="pt-2">
                  <Link
                    href="/contact"
                    className="text-xs uppercase font-sans font-semibold tracking-wider text-navy hover:text-gold-dark inline-flex items-center gap-1"
                  >
                    <span>Contact Operations Desk</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
