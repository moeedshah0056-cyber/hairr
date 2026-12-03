import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Instagram, Menu, Phone, X } from "lucide-react";
import { SALON_INFO } from "@/data/salonData";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Price List", href: "#price-list" },
  { label: "Groom Packages", href: "#groom-packages" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-[#F7F3ED]/95 backdrop-blur-md border-b border-[#DED5C9] py-4 shadow-[0_6px_30px_rgba(32,29,25,0.04)]"
            : "bg-gradient-to-b from-[#201D19]/75 via-[#201D19]/30 to-transparent py-5 sm:py-6"
        )}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10 xl:px-14">
          {/* Brand Wordmark */}
          <a
            href="#home"
            aria-label="Be Unique Men Salon & Aesthetic Home"
            className={cn(
              "group flex shrink-0 items-baseline gap-2.5 transition-colors duration-300",
              scrolled ? "text-[#201D19]" : "text-[#F7F3ED]"
            )}
          >
            <span className="font-editorial text-lg sm:text-xl tracking-[0.22em] font-normal">
              {SALON_INFO.brandWordmark}
            </span>
            <span
              className={cn(
                "hidden 2xl:inline-block text-[10px] uppercase tracking-[0.26em] transition-colors duration-300",
                scrolled ? "text-[#77716A]" : "text-[#F7F3ED]/70"
              )}
            >
              DHA Phase 6
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "relative whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.16em] xl:tracking-[0.2em] transition-colors duration-300 py-1 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#A77B55] after:transition-all after:duration-300 hover:after:w-full",
                  scrolled
                    ? "text-[#201D19] hover:text-[#A77B55]"
                    : "text-[#F7F3ED]/90 hover:text-[#F7F3ED]"
                )}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right CTA & Mobile Trigger */}
          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            <a
              href="#book"
              className={cn(
                "hidden sm:inline-flex items-center gap-2 whitespace-nowrap border px-4 xl:px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] xl:tracking-[0.22em] transition-all duration-300",
                scrolled
                  ? "border-[#26351B] bg-[#26351B] text-[#F7F3ED] hover:bg-[#A77B55] hover:border-[#A77B55]"
                  : "border-[#F7F3ED]/45 bg-[#201D19]/35 text-[#F7F3ED] backdrop-blur-sm hover:border-[#A77B55] hover:bg-[#A77B55]"
              )}
            >
              Book Appointment
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className={cn(
                "inline-flex lg:hidden h-10 w-10 items-center justify-center border transition-colors duration-300 cursor-pointer",
                scrolled
                  ? "border-[#DED5C9] text-[#201D19] hover:border-[#201D19]"
                  : "border-[#F7F3ED]/35 text-[#F7F3ED] hover:border-[#F7F3ED]"
              )}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-[#201D19]/60 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={shouldReduceMotion ? { x: 0 } : { x: "100%" }}
              animate={{ x: 0 }}
              exit={shouldReduceMotion ? { x: 0 } : { x: "100%" }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              aria-label="Mobile navigation"
              className="ml-auto flex h-full w-full max-w-sm flex-col justify-between overflow-y-auto bg-[#F7F3ED] px-7 py-8 text-[#201D19] shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#DED5C9] pb-6">
                  <div>
                    <p className="font-editorial text-lg tracking-[0.22em]">
                      {SALON_INFO.brandWordmark}
                    </p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[#77716A]">
                      Men Salon &amp; Aesthetic
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="flex h-10 w-10 items-center justify-center border border-[#DED5C9] text-[#201D19] hover:border-[#201D19] transition-colors cursor-pointer"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col">
                  {NAV_LINKS.map((link, idx) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={handleNavClick}
                      className="group flex items-center justify-between border-b border-[#DED5C9]/70 py-3.5 text-sm uppercase tracking-[0.2em] text-[#201D19] transition-colors hover:text-[#A77B55]"
                    >
                      <span>{link.label}</span>
                      <span className="font-editorial text-xs text-[#77716A] group-hover:text-[#A77B55]">
                        0{idx + 1}
                      </span>
                    </a>
                  ))}
                </nav>
              </div>

              <div className="space-y-4 pt-6 border-t border-[#DED5C9]">
                <a
                  href="#book"
                  onClick={handleNavClick}
                  className="flex w-full items-center justify-center gap-2 bg-[#26351B] px-6 py-4 text-xs font-medium uppercase tracking-[0.22em] text-[#F7F3ED] transition-colors hover:bg-[#A77B55]"
                >
                  Book Appointment
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <div className="flex items-center justify-between pt-2 text-xs text-[#77716A]">
                  <a
                    href={SALON_INFO.mobileHref}
                    className="inline-flex items-center gap-2 hover:text-[#201D19] transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#A77B55]" aria-hidden="true" />
                    {SALON_INFO.mobileDisplay}
                  </a>
                  <a
                    href={SALON_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Be Unique Instagram"
                    className="inline-flex items-center gap-1.5 hover:text-[#201D19] transition-colors"
                  >
                    <Instagram className="h-3.5 w-3.5 text-[#A77B55]" aria-hidden="true" />
                    {SALON_INFO.instagramHandle}
                  </a>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
