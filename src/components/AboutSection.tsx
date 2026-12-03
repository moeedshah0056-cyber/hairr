import { ArrowUpRight, MapPin } from "lucide-react";
import { SALON_INFO } from "@/data/salonData";
import { Reveal } from "@/components/Reveal";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-t border-[#DED5C9] bg-[#F7F3ED] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Editorial Brand Introduction */}
          <div className="lg:col-span-6">
            <Reveal>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-[#A77B55]" aria-hidden="true" />
                <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#A77B55]">
                  The Philosophy
                </span>
              </div>

              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl leading-[1.15] text-[#201D19]">
                MORE THAN A GROOMING EXPERIENCE.
              </h2>

              <p className="mt-8 font-editorial text-lg sm:text-xl leading-relaxed text-[#201D19]/90 border-l-2 border-[#A77B55] pl-6">
                &ldquo;At Be Unique, personal style is an expression of
                individuality. We bring together grooming, attention to detail
                and a refined salon experience to help every client express their
                own signature style.&rdquo;
              </p>

              <p className="mt-7 text-base leading-relaxed text-[#77716A]">
                Situated in Sector H, Phase 6, DHA, Lahore, Be Unique is built
                around quiet hospitality, disciplined craft, and an aesthetic
                environment designed exclusively for men&apos;s grooming and
                personal care.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-6 border-t border-[#DED5C9] pt-8">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#A77B55]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#201D19]">
                      {SALON_INFO.fullName}
                    </p>
                    <p className="mt-1 text-sm text-[#77716A]">
                      {SALON_INFO.address}
                    </p>
                  </div>
                </div>

                <a
                  href="#book"
                  className="sm:ml-auto inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-[#201D19] hover:text-[#A77B55] transition-colors"
                >
                  Reserve a Visit
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Large Luxury Salon Interior Photograph */}
          <Reveal delay={0.14} className="lg:col-span-6">
            <div className="relative">
              <div className="overflow-hidden border border-[#DED5C9] bg-[#EEE8DE] p-3 sm:p-5">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src="/images/salon-interior.jpg"
                    alt="Luxury men's salon interior with travertine counters, cognac leather chairs, and bronze mirrors"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-[#77716A]">
                <span>Be Unique Studio · DHA Phase 6</span>
                <span className="text-[#A77B55]">11:00 AM – 11:00 PM</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
