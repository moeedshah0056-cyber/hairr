import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Instagram } from "lucide-react";
import { GALLERY_ITEMS, SALON_INFO } from "@/data/salonData";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

export function GallerySection() {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const scrollByCard = (direction: "left" | "right") => {
    const container = scrollRef.current;
    if (!container) return;
    const step = Math.min(container.clientWidth * 0.75, 440);
    container.scrollBy({
      left: direction === "left" ? -step : step,
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  };

  const trackItems = [...GALLERY_ITEMS, ...GALLERY_ITEMS];

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#F7F3ED] py-20 sm:py-28 lg:py-32 border-t border-[#DED5C9]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#DED5C9]">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#A77B55]" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#A77B55]">
                Studio Atmosphere &amp; Editorial Mood
              </span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl leading-[1.15] text-[#201D19]">
              THE BE UNIQUE EXPERIENCE
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <a
              href={SALON_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 border border-[#DED5C9] bg-[#EEE8DE]/70 px-5 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[#201D19] transition-colors duration-300 hover:border-[#A77B55] hover:bg-[#201D19] hover:text-[#F7F3ED]"
            >
              <Instagram
                className="h-4 w-4 text-[#A77B55]"
                aria-hidden="true"
              />
              <span>Follow {SALON_INFO.instagramHandle}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            {/* Touch/Manual scroll controls */}
            <div className="hidden md:flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByCard("left")}
                aria-label="Scroll gallery left"
                className="flex h-11 w-11 items-center justify-center border border-[#DED5C9] text-[#201D19] transition-colors hover:border-[#201D19] hover:bg-[#201D19] hover:text-[#F7F3ED] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard("right")}
                aria-label="Scroll gallery right"
                className="flex h-11 w-11 items-center justify-center border border-[#DED5C9] text-[#201D19] transition-colors hover:border-[#201D19] hover:bg-[#201D19] hover:text-[#F7F3ED] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>

        <p className="mt-6 text-xs uppercase tracking-[0.2em] text-[#77716A]">
          Editorial space &amp; grooming ritual studies · View real studio updates on{" "}
          <a
            href={SALON_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#201D19] underline decoration-[#A77B55] underline-offset-4 hover:text-[#A77B55]"
          >
            Instagram
          </a>
        </p>
      </div>

      {/* Continuous Smooth Horizontal Animated Track (Desktop) */}
      <div
        className="mt-12 hidden lg:block overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <motion.div
          animate={
            shouldReduceMotion || isPaused
              ? { x: 0 }
              : { x: ["0%", "-50%"] }
          }
          transition={
            shouldReduceMotion || isPaused
              ? { duration: 0.3 }
              : {
                  x: {
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 48,
                    ease: "linear",
                  },
                }
          }
          className="flex w-max gap-7 px-7"
        >
          {trackItems.map((item, idx) => (
            <figure
              key={`${item.id}-${idx}`}
              className={cn(
                "group shrink-0 border border-[#DED5C9] bg-[#EEE8DE]/60 p-3 transition-colors duration-300 hover:border-[#A77B55]",
                item.aspect === "portrait" ? "w-[330px]" : "w-[410px]"
              )}
            >
              <div
                className={cn(
                  "overflow-hidden bg-[#201D19]/5",
                  item.aspect === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]"
                )}
              >
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
              </div>
              <figcaption className="mt-3.5 flex items-baseline justify-between px-1 pb-1">
                <div>
                  <p className="font-editorial text-sm text-[#201D19]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[11px] uppercase tracking-[0.18em] text-[#77716A]">
                    {item.subtitle}
                  </p>
                </div>
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#A77B55]">
                  0{(idx % GALLERY_ITEMS.length) + 1}
                </span>
              </figcaption>
            </figure>
          ))}
        </motion.div>
      </div>

      {/* Touch-friendly Horizontal Scroll Rail (Mobile & Tablet) */}
      <div
        ref={scrollRef}
        className="mt-10 flex lg:hidden snap-x snap-mandatory gap-5 overflow-x-auto px-5 sm:px-8 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {GALLERY_ITEMS.map((item, idx) => (
          <figure
            key={item.id}
            className="group w-[82vw] sm:w-[340px] shrink-0 snap-start border border-[#DED5C9] bg-[#EEE8DE]/60 p-3"
          >
            <div className="aspect-[4/5] overflow-hidden bg-[#201D19]/5">
              <img
                src={item.image}
                alt={item.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <figcaption className="mt-3 flex items-baseline justify-between px-1">
              <div>
                <p className="font-editorial text-sm text-[#201D19]">
                  {item.title}
                </p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-[#77716A]">
                  {item.subtitle}
                </p>
              </div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#A77B55]">
                0{idx + 1}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
