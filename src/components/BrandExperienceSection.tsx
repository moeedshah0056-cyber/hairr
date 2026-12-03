import { BRAND_EXPERIENCE_PILLARS, SALON_INFO } from "@/data/salonData";
import { Reveal } from "@/components/Reveal";

export function BrandExperienceSection() {
  return (
    <section
      aria-labelledby="experience-heading"
      className="relative border-t border-[#DED5C9] bg-[#EEE8DE] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-14 border-b border-[#DED5C9]">
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#A77B55]" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#A77B55]">
                The Studio Standard
              </span>
            </div>
            <h2
              id="experience-heading"
              className="font-editorial text-3xl sm:text-4xl lg:text-5xl leading-[1.15] text-[#201D19]"
            >
              EXPERIENCES THAT SPEAK.
            </h2>
          </div>

          <div className="lg:col-span-5 flex items-end lg:justify-end lg:text-right">
            <p className="max-w-md text-base leading-relaxed text-[#77716A]">
              Rather than rush through appointments, every detail of{" "}
              {SALON_INFO.brandWordmark} is curated to feel calm, personal, and
              consistently considered.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {BRAND_EXPERIENCE_PILLARS.map((pillar, idx) => (
            <Reveal
              key={pillar.index}
              delay={idx * 0.08}
              className="flex flex-col justify-between border border-[#DED5C9] bg-[#F7F3ED] p-8 sm:p-10"
            >
              <div>
                <span className="font-editorial text-sm italic text-[#A77B55]">
                  {pillar.index}
                </span>
                <h3 className="mt-4 font-editorial text-xl sm:text-2xl text-[#201D19]">
                  {pillar.title}
                </h3>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#77716A]">
                  {pillar.description}
                </p>
              </div>
              <div className="mt-8 h-px w-12 bg-[#A77B55]/60" aria-hidden="true" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
