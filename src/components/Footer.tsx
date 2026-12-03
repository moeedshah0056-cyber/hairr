import { Instagram, MapPin, MessageCircle, Phone } from "lucide-react";
import { SALON_INFO, SERVICES } from "@/data/salonData";
import { buildGeneralWhatsAppLink } from "@/lib/whatsapp";

interface FooterProps {
  onSelectService: (serviceTitle: string) => void;
}

export function Footer({ onSelectService }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleServiceLink = (serviceTitle: string) => {
    onSelectService(serviceTitle);
  };

  return (
    <footer className="bg-[#201D19] text-[#EEE8DE] border-t border-[#F7F3ED]/10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-[#F7F3ED]/15">
          {/* Brand Description */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="font-editorial text-2xl tracking-[0.22em] text-[#F7F3ED]"
            >
              {SALON_INFO.brandWordmark}
            </a>
            <p className="mt-2 text-[11px] uppercase tracking-[0.24em] text-[#A77B55]">
              Men Salon &amp; Aesthetic
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#EEE8DE]/75">
              A modern luxury men&apos;s grooming and aesthetic destination in
              Sector H, Phase 6, DHA, Lahore—shaped by precision, calm spaces,
              and personal style.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={SALON_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Be Unique on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#F7F3ED]/25 text-[#F7F3ED] transition-colors hover:border-[#A77B55] hover:bg-[#A77B55]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={buildGeneralWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 border border-[#25D366]/50 bg-[#26351B] px-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F7F3ED] transition-colors hover:border-[#25D366] hover:bg-[#25D366] hover:text-white"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Book on WhatsApp
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#A77B55]">
              Navigation
            </p>
            <ul className="mt-5 space-y-3 text-sm text-[#EEE8DE]/80">
              <li>
                <a href="#home" className="hover:text-[#F7F3ED] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#F7F3ED] transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#price-list" className="hover:text-[#F7F3ED] transition-colors">
                  Price List
                </a>
              </li>
              <li>
                <a href="#groom-packages" className="hover:text-[#F7F3ED] transition-colors">
                  Groom Packages
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#F7F3ED] transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#F7F3ED] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#F7F3ED] transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="#book" className="hover:text-[#F7F3ED] transition-colors">
                  Book Appointment
                </a>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#A77B55]">
              Services
            </p>
            <ul className="mt-5 space-y-3 text-sm text-[#EEE8DE]/80">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#book"
                    onClick={() => handleServiceLink(service.title)}
                    className="hover:text-[#F7F3ED] transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#A77B55]">
              Contact
            </p>
            <div className="mt-5 space-y-4 text-sm text-[#EEE8DE]/80">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="mt-1 h-4 w-4 shrink-0 text-[#A77B55]"
                  aria-hidden="true"
                />
                <a
                  href={SALON_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F7F3ED] transition-colors"
                >
                  {SALON_INFO.address}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone
                  className="mt-1 h-4 w-4 shrink-0 text-[#A77B55]"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <a
                    href={SALON_INFO.mobileHref}
                    className="block hover:text-[#F7F3ED] transition-colors"
                  >
                    {SALON_INFO.mobileDisplay}
                  </a>
                  <a
                    href={SALON_INFO.landlineHref}
                    className="block text-[#EEE8DE]/65 hover:text-[#F7F3ED] transition-colors"
                  >
                    {SALON_INFO.landlineDisplay}
                  </a>
                </div>
              </div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#EEE8DE]/60">
                Daily · {SALON_INFO.openingHours}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#EEE8DE]/55">
          <p>
            &copy; {currentYear} {SALON_INFO.fullName}. All rights reserved.
          </p>
          <p className="tracking-wider uppercase text-[10px]">
            Phase 6, DHA, Lahore · Pakistan
          </p>
        </div>
      </div>
    </footer>
  );
}
