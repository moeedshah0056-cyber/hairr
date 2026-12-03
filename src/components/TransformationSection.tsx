import { ArrowUpRight } from "lucide-react";
import { TRANSFORMATION_PILLARS } from "@/data/salonData";
import { Reveal } from "@/components/Reveal";

export function TransformationSection() {
  return (
    <section
      aria-labelledby="transformation-heading"
      className="relative border-t border-[#DED5C9] bg-[#EEE8DE] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Image Study (Static editorial feature — no unverified before/after claims) */}
          <Reveal className="lg:col-span-5">
            <div className="relative">
              <div className="overflow-hidden border border-[#DED5C9] bg-[#201D19] p-3 sm:p-4">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src="/images/editorial-craft.jpg"
                    alt="Precision styling shears and measured craftsmanship at Be Unique Men Salon"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-[#77716A]">
                <span>Editorial Study</span>
                <span className="text-[#A77B55]">Precision &amp; Form</span>
              </div>
            </div>
          </Reveal>

          {/* Right Editorial Narrative & 4-Step Methodology */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-[#A77B55]" aria-hidden="true" />
                <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#A77B55]">
                  Editorial Approach
                </span>
              </div>

              <h2
                id="transformation-heading"
                className="font-editorial text-3xl sm:text-4xl lg:text-5xl leading-[1.15] text-[#201D19]"
              >
                THE ART OF TRANSFORMATION
              </h2>

              <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#77716A]">
                True refinement rarely shouts. Rather than following fleeting
                templates, our approach balances proportion, natural growth
                patterns, and tailored aesthetic care so you leave feeling composed
                and unmistakably yourself.
              </p>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-[#DED5C9] pt-10">
              {TRANSFORMATION_PILLARS.map((pillar, idx) => (
                <Reveal
                  key={pillar.index}
                  delay={0.08 * idx}
                  yOffset={16}
                  className="border-l border-[#A77B55]/50 pl-5"
                >
                  <span className="font-editorial text-xs tracking-[0.2em] text-[#A77B55]">
                    {pillar.index}
                  </span>
                  <h3 className="mt-1.5 font-editorial text-lg text-[#201D19]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#77716A]">
                    {pillar.description}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.25} className="mt-10">
              <a
                href="#book"
                className="inline-flex items-center gap-2.5 border border-[#201D19] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[#201D19] transition-colors duration-300 hover:bg-[#201D19] hover:text-[#F7F3ED]"
              >
                Schedule a Consultation
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
