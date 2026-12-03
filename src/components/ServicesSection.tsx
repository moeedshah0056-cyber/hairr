import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/salonData";
import { Reveal } from "@/components/Reveal";

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const handleBookClick = (service: ServiceItem) => {
    onSelectService(service.title);
    const target = document.getElementById("book");
    if (target) {
      target.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" });
    }
  };

  return (
    <section
      id="services"
      className="relative bg-[#F7F3ED] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Editorial Section Header */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-14 sm:pb-20 border-b border-[#DED5C9]">
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#A77B55]" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#A77B55]">
                Curated Disciplines
              </span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl leading-[1.15] text-[#201D19]">
              THE ART OF MEN&apos;S GROOMING
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-end lg:items-end lg:text-right">
            <p className="max-w-md text-base sm:text-lg leading-relaxed text-[#77716A]">
              A refined approach to personal grooming and individual style.
            </p>
            <p className="mt-3 text-xs uppercase tracking-[0.18em] text-[#77716A]/85">
              Proposed categories — tailored &amp; confirmed upon consultation
            </p>
          </div>
        </Reveal>

        {/* Staggered Editorial Service Cards */}
        <div className="mt-14 sm:mt-18 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 sm:gap-y-16">
          {SERVICES.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={
                shouldReduceMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 26 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.65,
                delay: shouldReduceMotion ? 0 : (idx % 3) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col border border-[#DED5C9] bg-[#EEE8DE]/55 transition-colors duration-500 hover:border-[#A77B55]/70 hover:bg-[#EEE8DE]"
            >
              {/* Image Frame */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#201D19]/5">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-[#201D19]/85 px-3 py-1 backdrop-blur-sm">
                  <span className="font-editorial text-[11px] tracking-[0.2em] text-[#F7F3ED]">
                    {service.index}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#A77B55]">
                    {service.categoryLabel}
                  </p>
                  <h3 className="mt-2.5 font-editorial text-xl sm:text-2xl text-[#201D19]">
                    {service.title}
                  </h3>
                  <p className="mt-3.5 text-sm leading-relaxed text-[#77716A]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-[#DED5C9] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => handleBookClick(service)}
                    className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#201D19] transition-colors duration-300 group-hover:text-[#A77B55] cursor-pointer"
                  >
                    Book / Inquire Now
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#77716A]">
                    By Consultation
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
