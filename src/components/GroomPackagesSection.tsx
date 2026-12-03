import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check, MessageCircle, Sparkles } from "lucide-react";
import { GROOM_PACKAGES } from "@/data/pricingData";
import { buildPackageWhatsAppLink } from "@/lib/whatsapp";
import { Reveal } from "@/components/Reveal";

export function GroomPackagesSection() {
  const shouldReduceMotion = useReducedMotion();

  const standardPackages = GROOM_PACKAGES.filter((p) => !p.featured);
  const signaturePackages = GROOM_PACKAGES.filter((p) => p.featured);

  return (
    <section
      id="groom-packages"
      className="relative border-t border-[#DED5C9] bg-[#EEE8DE] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Editorial Header */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-14 border-b border-[#DED5C9]">
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#A77B55]" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#A77B55]">
                Wedding &amp; Occasion Grooming
              </span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl leading-[1.15] text-[#201D19]">
              THE GROOM COLLECTION
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-end lg:items-end lg:text-right">
            <p className="max-w-md text-base leading-relaxed text-[#77716A]">
              Curated one-day to multi-day groom grooming, skin care, and wedding
              makeover packages crafted for unforgettable occasions.
            </p>
          </div>
        </Reveal>

        {/* Row 1: Luxury, Royal, Gold */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {standardPackages.map((pkg, idx) => (
            <motion.article
              key={pkg.id}
              initial={
                shouldReduceMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 24 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.65,
                delay: shouldReduceMotion ? 0 : idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col border border-[#DED5C9] bg-[#F7F3ED] transition-colors duration-300 hover:border-[#A77B55]"
            >
              {/* Groom Editorial Image */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#26351B]/10">
                <img
                  src={pkg.image}
                  alt={pkg.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-[#26351B]/90 px-3 py-1 backdrop-blur-sm">
                  <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#F7F3ED]">
                    {pkg.packageLabel}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#A77B55]">
                    Groom Package
                  </p>
                  <h3 className="mt-2 font-editorial text-2xl sm:text-3xl tracking-wide text-[#201D19]">
                    {pkg.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#77716A]">
                    {pkg.description}
                  </p>

                  {/* Service Inclusions */}
                  <div className="mt-6 border-t border-[#DED5C9] pt-5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#354522]">
                      Included Services
                    </p>
                    <ul className="mt-3.5 space-y-2.5">
                      {pkg.includes?.map((line) => (
                        <li
                          key={line}
                          className="flex items-start gap-2.5 text-sm text-[#201D19]/90"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#A77B55]"
                            aria-hidden="true"
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Price & Book CTA */}
                <div className="mt-8 border-t border-[#DED5C9] pt-6">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#77716A]">
                      Package Price
                    </span>
                    <span className="font-editorial text-2xl sm:text-3xl text-[#26351B]">
                      {pkg.price}
                    </span>
                  </div>

                  <a
                    href={buildPackageWhatsAppLink(
                      pkg.titleForBooking,
                      pkg.price
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 flex w-full items-center justify-center gap-2 bg-[#26351B] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#F7F3ED] transition-colors duration-300 hover:bg-[#A77B55]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Book This Package
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Row 2: Diamond & Black Diamond Featured Olive/Bronze Cards */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {signaturePackages.map((pkg, idx) => (
            <motion.article
              key={pkg.id}
              initial={
                shouldReduceMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 26 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.7,
                delay: shouldReduceMotion ? 0 : idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col border border-[#354522] bg-[#26351B] text-[#F7F3ED] shadow-[0_20px_50px_rgba(32,29,25,0.12)]"
            >
              {/* Featured Image Banner */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#201D19]">
                <img
                  src={pkg.image}
                  alt={pkg.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#26351B] via-[#26351B]/25 to-transparent"
                />
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="bg-[#201D19]/85 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.24em] text-[#F7F3ED] backdrop-blur-sm">
                    {pkg.packageLabel}
                  </span>
                  {pkg.savingsBadge && (
                    <span className="inline-flex items-center gap-1.5 bg-[#A77B55] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F7F3ED]">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      {pkg.savingsBadge}
                    </span>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-7 sm:p-10">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#A77B55]">
                        Signature Multi-Day Collection
                      </p>
                      <h3 className="mt-2 font-editorial text-2xl sm:text-3xl lg:text-4xl text-[#F7F3ED]">
                        {pkg.name}
                      </h3>
                    </div>

                    <div className="text-left sm:text-right">
                      {pkg.originalPrice && (
                        <p className="text-sm text-[#EEE8DE]/60 line-through">
                          {pkg.originalPrice}
                        </p>
                      )}
                      <p className="font-editorial text-3xl text-[#F7F3ED]">
                        {pkg.price}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#EEE8DE]/80">
                    {pkg.description}
                  </p>

                  {/* Multi-Day Breakdown Grid */}
                  <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-5 border-t border-[#F7F3ED]/15 pt-7">
                    {pkg.scheduleGroups?.map((day) => (
                      <div
                        key={day.dayLabel}
                        className="border border-[#F7F3ED]/12 bg-[#201D19]/30 p-4"
                      >
                        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A77B55]">
                          {day.dayLabel}
                        </p>
                        <ul className="mt-3 space-y-1.5">
                          {day.items.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs sm:text-sm text-[#EEE8DE]/90"
                            >
                              <Check
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A77B55]"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Book This Package Button */}
                <div className="mt-8 border-t border-[#F7F3ED]/15 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="text-xs text-[#EEE8DE]/75">
                    {pkg.originalPrice ? (
                      <span>
                        Special Offer ·{" "}
                        <strong className="text-[#F7F3ED]">{pkg.price}</strong>{" "}
                        <span className="line-through opacity-70">
                          {pkg.originalPrice}
                        </span>
                      </span>
                    ) : (
                      <span>{pkg.price}</span>
                    )}
                  </div>

                  <a
                    href={buildPackageWhatsAppLink(
                      pkg.titleForBooking,
                      pkg.price
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 bg-[#A77B55] px-7 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#F7F3ED] transition-colors duration-300 hover:bg-[#F7F3ED] hover:text-[#201D19]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Book This Package
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
