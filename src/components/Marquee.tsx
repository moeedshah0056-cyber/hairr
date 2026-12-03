import { MARQUEE_ITEMS } from "@/data/salonData";

export function Marquee() {
  const repeatedTrack = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="Be Unique grooming disciplines"
      className="marquee-wrapper relative overflow-hidden border-y border-[#DED5C9] bg-[#EEE8DE] py-5 select-none"
    >
      <div className="marquee-track items-center">
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            aria-hidden={dupIndex === 1}
            className="flex shrink-0 items-center"
          >
            {repeatedTrack.map((item, idx) => (
              <div
                key={`${dupIndex}-${idx}`}
                className="flex items-center whitespace-nowrap"
              >
                <span className="px-6 sm:px-9 text-xs sm:text-[13px] font-medium uppercase tracking-[0.28em] text-[#201D19]">
                  {item}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rotate-45 bg-[#A77B55]"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
