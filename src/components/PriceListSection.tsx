import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, MessageCircle, Search, X } from "lucide-react";
import {
  PRICE_CATEGORY_TABS,
  PRICE_GROUPS,
  type PriceCategoryId,
  type PriceGroup,
} from "@/data/pricingData";
import { buildServiceWhatsAppLink } from "@/lib/whatsapp";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

export function PriceListSection() {
  const [activeCategory, setActiveCategory] = useState<PriceCategoryId>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const shouldReduceMotion = useReducedMotion();

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredGroups = useMemo(() => {
    return PRICE_GROUPS.filter((group) => {
      if (activeCategory !== "all" && group.categoryId !== activeCategory) {
        return false;
      }
      return true;
    })
      .map((group): PriceGroup | null => {
        if (!normalizedQuery) return group;

        const groupMatches =
          group.title.toLowerCase().includes(normalizedQuery) ||
          group.subtitle.toLowerCase().includes(normalizedQuery);

        if (group.mode === "tiered" && group.tieredItems) {
          const matchedItems = groupMatches
            ? group.tieredItems
            : group.tieredItems.filter((item) =>
                item.name.toLowerCase().includes(normalizedQuery)
              );
          if (matchedItems.length === 0) return null;
          return { ...group, tieredItems: matchedItems };
        }

        if (group.mode === "single" && group.singleItems) {
          const matchedItems = groupMatches
            ? group.singleItems
            : group.singleItems.filter((item) =>
                item.name.toLowerCase().includes(normalizedQuery)
              );
          if (matchedItems.length === 0) return null;
          return { ...group, singleItems: matchedItems };
        }

        if (group.mode === "unpublished") {
          return groupMatches ? group : null;
        }

        return null;
      })
      .filter((g): g is PriceGroup => g !== null);
  }, [activeCategory, normalizedQuery]);

  return (
    <section
      id="price-list"
      className="relative border-t border-[#DED5C9] bg-[#F7F3ED] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Section Header */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[#DED5C9]">
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#A77B55]" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#A77B55]">
                Menu &amp; Transparent Rates
              </span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl leading-[1.15] text-[#201D19]">
              OUR SERVICES &amp; PRICE LIST
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-end lg:items-end lg:text-right">
            <p className="max-w-md text-base leading-relaxed text-[#77716A]">
              Explore individual grooming, skin, hair color, and aesthetic rates
              in PKR—with instant WhatsApp booking on every service.
            </p>
          </div>
        </Reveal>

        {/* Controls: Search + Category Filter Tabs */}
        <div className="mt-10 space-y-6">
          {/* Search Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="relative w-full sm:max-w-md">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#77716A]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search service (e.g. Fade Cut, Hydra Facial, Swedish)..."
                aria-label="Search salon services"
                className="h-12 w-full border border-[#DED5C9] bg-[#EEE8DE]/55 pl-10 pr-10 text-sm text-[#201D19] placeholder:text-[#77716A] transition-colors focus:border-[#A77B55] focus:bg-[#F7F3ED] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear service search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#77716A] hover:text-[#201D19] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-3 text-xs text-[#77716A]">
              <span className="inline-block h-2 w-2 rounded-full bg-[#354522]" />
              <span>Select any service to book directly via WhatsApp</span>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Service price list categories"
            className="flex flex-wrap gap-2.5"
          >
            {PRICE_CATEGORY_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={cn(
                    "px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] transition-all duration-300 border cursor-pointer",
                    isActive
                      ? "border-[#26351B] bg-[#26351B] text-[#F7F3ED]"
                      : "border-[#DED5C9] bg-[#EEE8DE]/60 text-[#201D19] hover:border-[#A77B55] hover:bg-[#EEE8DE]"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Filtered Price Groups */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeCategory}-${normalizedQuery}`}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.28 }}
            className="mt-12 space-y-12"
          >
            {filteredGroups.length === 0 ? (
              <div className="border border-[#DED5C9] bg-[#EEE8DE]/50 p-10 text-center">
                <p className="font-editorial text-xl text-[#201D19]">
                  No matching services found
                </p>
                <p className="mt-2 text-sm text-[#77716A]">
                  Try another search term or switch back to All Services.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory("all");
                    setSearchQuery("");
                  }}
                  className="mt-6 inline-flex items-center gap-2 border border-[#201D19] px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[#201D19] hover:bg-[#201D19] hover:text-[#F7F3ED] transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              filteredGroups.map((group) => (
                <div
                  key={group.id}
                  className="border border-[#DED5C9] bg-[#EEE8DE]/45"
                >
                  {/* Category Header Bar */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#DED5C9] bg-[#EEE8DE] px-6 py-5 sm:px-8">
                    <div>
                      <h3 className="font-editorial text-xl sm:text-2xl text-[#201D19]">
                        {group.title}
                      </h3>
                      <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#77716A]">
                        {group.subtitle}
                      </p>
                    </div>
                    {group.mode === "tiered" && (
                      <span className="inline-flex self-start sm:self-center border border-[#354522]/30 bg-[#354522]/10 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#26351B]">
                        Stylist &amp; Senior Stylist Tiers
                      </span>
                    )}
                  </div>

                  {/* Tiered Pricing Table (Desktop/Tablet) + Cards (Mobile) */}
                  {group.mode === "tiered" && group.tieredItems && (
                    <>
                      {/* Desktop & Tablet Table */}
                      <div className="hidden md:block">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="border-b border-[#DED5C9] text-[11px] font-medium uppercase tracking-[0.22em] text-[#77716A]">
                              <th className="py-4 px-8">Service</th>
                              <th className="py-4 px-6 text-right">Stylist</th>
                              <th className="py-4 px-6 text-right">
                                Senior Stylist
                              </th>
                              <th className="py-4 px-8 text-right">Booking</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#DED5C9]/80">
                            {group.tieredItems.map((item) => (
                              <tr
                                key={item.id}
                                className="transition-colors hover:bg-[#F7F3ED]/80"
                              >
                                <td className="py-4 px-8 font-medium text-[#201D19]">
                                  {item.name}
                                </td>
                                <td className="py-4 px-6 text-right tabular-nums text-sm text-[#201D19]">
                                  {item.stylistPrice}
                                </td>
                                <td className="py-4 px-6 text-right tabular-nums text-sm font-medium text-[#26351B]">
                                  {item.seniorStylistPrice}
                                </td>
                                <td className="py-4 px-8 text-right">
                                  <a
                                    href={buildServiceWhatsAppLink(item.name)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 border border-[#26351B] px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#26351B] transition-colors hover:bg-[#26351B] hover:text-[#F7F3ED]"
                                  >
                                    Book Now
                                    <ArrowUpRight
                                      className="h-3 w-3"
                                      aria-hidden="true"
                                    />
                                  </a>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {/* Mobile Comparison Cards */}
                      <div className="divide-y divide-[#DED5C9] md:hidden">
                        {group.tieredItems.map((item) => (
                          <div key={item.id} className="p-5 space-y-4">
                            <div className="flex items-start justify-between gap-3">
                              <h4 className="font-editorial text-lg text-[#201D19]">
                                {item.name}
                              </h4>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                              <div className="border border-[#DED5C9] bg-[#F7F3ED] p-3">
                                <p className="text-[10px] uppercase tracking-[0.18em] text-[#77716A]">
                                  Stylist
                                </p>
                                <p className="mt-1 text-sm font-medium text-[#201D19]">
                                  {item.stylistPrice}
                                </p>
                              </div>
                              <div className="border border-[#354522]/30 bg-[#354522]/8 p-3">
                                <p className="text-[10px] uppercase tracking-[0.18em] text-[#354522]">
                                  Senior Stylist
                                </p>
                                <p className="mt-1 text-sm font-semibold text-[#26351B]">
                                  {item.seniorStylistPrice}
                                </p>
                              </div>
                            </div>
                            <a
                              href={buildServiceWhatsAppLink(item.name)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex w-full items-center justify-center gap-2 bg-[#26351B] px-4 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F7F3ED] transition-colors hover:bg-[#A77B55]"
                            >
                              <MessageCircle
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              Book Now on WhatsApp
                            </a>
                          </div>
                        ))}
                      </div>
                    </>
                  )}

                  {/* Single Price Table (Desktop/Tablet) + Cards (Mobile) */}
                  {group.mode === "single" && group.singleItems && (
                    <>
                      <div className="hidden md:block">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="border-b border-[#DED5C9] text-[11px] font-medium uppercase tracking-[0.22em] text-[#77716A]">
                              <th className="py-4 px-8">Service</th>
                              <th className="py-4 px-6 text-right">Price</th>
                              <th className="py-4 px-8 text-right">Booking</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#DED5C9]/80">
                            {group.singleItems.map((item) => (
                              <tr
                                key={item.id}
                                className="transition-colors hover:bg-[#F7F3ED]/80"
                              >
                                <td className="py-4 px-8 font-medium text-[#201D19]">
                                  {item.name}
                                </td>
                                <td
                                  className={cn(
                                    "py-4 px-6 text-right tabular-nums text-sm",
                                    item.isUnpublished
                                      ? "italic text-[#77716A]"
                                      : "font-medium text-[#26351B]"
                                  )}
                                >
                                  {item.price}
                                </td>
                                <td className="py-4 px-8 text-right">
                                  <a
                                    href={buildServiceWhatsAppLink(item.name)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 border border-[#26351B] px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#26351B] transition-colors hover:bg-[#26351B] hover:text-[#F7F3ED]"
                                  >
                                    Book Now
                                    <ArrowUpRight
                                      className="h-3 w-3"
                                      aria-hidden="true"
                                    />
                                  </a>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <div className="divide-y divide-[#DED5C9] md:hidden">
                        {group.singleItems.map((item) => (
                          <div
                            key={item.id}
                            className="p-5 flex flex-col gap-3.5"
                          >
                            <div className="flex items-baseline justify-between gap-4">
                              <h4 className="font-editorial text-base text-[#201D19]">
                                {item.name}
                              </h4>
                              <span
                                className={cn(
                                  "shrink-0 text-sm",
                                  item.isUnpublished
                                    ? "italic text-[#77716A]"
                                    : "font-semibold text-[#26351B]"
                                )}
                              >
                                {item.price}
                              </span>
                            </div>
                            <a
                              href={buildServiceWhatsAppLink(item.name)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex w-full items-center justify-center gap-2 bg-[#26351B] px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F7F3ED] transition-colors hover:bg-[#A77B55]"
                            >
                              <MessageCircle
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              Book Now
                            </a>
                          </div>
                        ))}
                      </div>
                    </>
                  )}

                  {/* Unpublished / Consultation-Confirmed Section (Hair Treatment) */}
                  {group.mode === "unpublished" && (
                    <div className="p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-[#F7F3ED]/70">
                      <div className="max-w-2xl">
                        <span className="inline-block border border-[#A77B55]/50 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#A77B55]">
                          Consultation Confirmed
                        </span>
                        <p className="mt-3 text-sm leading-relaxed text-[#77716A]">
                          {group.unpublishedNote}
                        </p>
                      </div>

                      <a
                        href={buildServiceWhatsAppLink("Hair Treatment")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center justify-center gap-2 bg-[#26351B] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#F7F3ED] transition-colors hover:bg-[#A77B55]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        Inquire on WhatsApp
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </div>
              ))
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
