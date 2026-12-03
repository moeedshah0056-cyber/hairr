import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { SALON_INFO } from "@/data/salonData";
import { buildGeneralWhatsAppLink } from "@/lib/whatsapp";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 24 },
    visible: (delay: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.01 : 0.85,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    }),
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#201D19] text-[#F7F3ED]"
    >
      {/* Full-bleed Editorial Photography */}
      <motion.div
        initial={shouldReduceMotion ? { scale: 1 } : { scale: 1.07 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <img
          src="/images/hero-portrait.jpg"
          alt="Professionally styled gentleman at Be Unique Men Salon & Aesthetic in DHA Phase 6, Lahore"
          className="h-full w-full object-cover object-[70%_20%] sm:object-center"
          loading="eager"
          fetchPriority="high"
        />
        {/* Layered luxury dark espresso gradient overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#201D19]/92 via-[#201D19]/65 to-[#201D19]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#201D19]/90 via-transparent to-[#201D19]/45"
        />
      </motion.div>

      {/* Subtle architectural frame hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-5 sm:inset-x-8 lg:inset-x-14 top-24 bottom-8 border-x border-[#F7F3ED]/10"
      />

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-14 pt-32 pb-14 sm:pb-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-10">
          <div className="lg:col-span-8 xl:col-span-7">
            <motion.div
              custom={0.1}
              initial="hidden"
              animate="visible"
              variants={itemVariants}
              className="mb-6 flex items-center gap-4"
            >
              <span className="h-px w-10 bg-[#A77B55]" aria-hidden="true" />
              <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.32em] text-[#A77B55]">
                MEN&apos;S SALON &amp; AESTHETIC
              </p>
            </motion.div>

            <motion.h1
              custom={0.22}
              initial="hidden"
              animate="visible"
              variants={itemVariants}
              className="font-editorial text-[2.45rem] leading-[1.08] tracking-[-0.015em] sm:text-6xl lg:text-[4.5rem] xl:text-[5rem] text-[#F7F3ED]"
            >
              YOUR STYLE.
              <br />
              <span className="italic font-normal text-[#EEE8DE]">
                YOUR SIGNATURE.
              </span>
            </motion.h1>

            <motion.p
              custom={0.36}
              initial="hidden"
              animate="visible"
              variants={itemVariants}
              className="mt-7 max-w-xl text-base sm:text-lg leading-relaxed text-[#EEE8DE]/85 font-light"
            >
              Discover a grooming experience where precision, personal style and
              attention to detail come together.
            </motion.p>

            <motion.div
              custom={0.48}
              initial="hidden"
              animate="visible"
              variants={itemVariants}
              className="mt-10 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4"
            >
              <a
                href="#book"
                className="group inline-flex items-center justify-center gap-3 bg-[#A77B55] px-8 py-4 text-xs font-medium uppercase tracking-[0.22em] text-[#F7F3ED] transition-all duration-300 hover:bg-[#F7F3ED] hover:text-[#201D19]"
              >
                BOOK YOUR APPOINTMENT
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#services"
                className="group inline-flex items-center justify-center gap-3 border border-[#F7F3ED]/40 bg-[#201D19]/35 px-7 py-4 text-xs font-medium uppercase tracking-[0.22em] text-[#F7F3ED] backdrop-blur-sm transition-all duration-300 hover:border-[#F7F3ED] hover:bg-[#F7F3ED]/10"
              >
                EXPLORE OUR SERVICES
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href={buildGeneralWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 border border-[#25D366]/60 bg-[#26351B]/80 px-6 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#F7F3ED] backdrop-blur-sm transition-all duration-300 hover:border-[#25D366] hover:bg-[#25D366] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Now
              </a>
            </motion.div>
          </div>

          {/* Right Editorial Metadata Strip */}
          <motion.div
            custom={0.58}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
            className="hidden lg:flex lg:col-span-4 xl:col-span-5 flex-col items-end justify-end text-right"
          >
            <div className="border-r border-[#A77B55]/60 pr-5 space-y-2">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#A77B55]">
                Location &amp; Hours
              </p>
              <p className="text-sm text-[#F7F3ED]/90 tracking-wide">
                {SALON_INFO.shortAddress}
              </p>
              <p className="text-xs text-[#EEE8DE]/70 tracking-wider">
                Daily · {SALON_INFO.openingHours}
              </p>
            </div>

            <a
              href="#services"
              aria-label="Scroll to services"
              className="mt-12 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.26em] text-[#EEE8DE]/70 hover:text-[#A77B55] transition-colors"
            >
              <span>Scroll</span>
              <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
