import {
  ArrowUpRight,
  Clock,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { SALON_INFO } from "@/data/salonData";
import { buildGeneralWhatsAppLink } from "@/lib/whatsapp";
import { Reveal } from "@/components/Reveal";

export function LocationContactSection() {
  return (
    <section
      id="contact"
      className="relative border-t border-[#DED5C9] bg-[#F7F3ED] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[#DED5C9]">
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#A77B55]" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#A77B55]">
                Visit Us
              </span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl leading-[1.15] text-[#201D19]">
              LOCATION &amp; CONTACT
            </h2>
          </div>

          <div className="lg:col-span-5 flex items-end lg:justify-end lg:text-right">
            <p className="max-w-md text-base leading-relaxed text-[#77716A]">
              {SALON_INFO.fullName} — welcoming guests daily in Phase 6, DHA,
              Lahore.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Address & Maps */}
          <Reveal className="flex flex-col justify-between border border-[#DED5C9] bg-[#EEE8DE]/60 p-7 sm:p-8">
            <div>
              <MapPin className="h-5 w-5 text-[#A77B55]" aria-hidden="true" />
              <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.24em] text-[#77716A]">
                Salon Address
              </p>
              <h3 className="mt-2 font-editorial text-xl text-[#201D19]">
                DHA Phase 6
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#77716A]">
                {SALON_INFO.address}
              </p>
            </div>
            <a
              href={SALON_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#201D19] hover:text-[#A77B55] transition-colors"
            >
              Open in Google Maps
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </Reveal>

          {/* Phone & WhatsApp */}
          <Reveal
            delay={0.08}
            className="flex flex-col justify-between border border-[#DED5C9] bg-[#EEE8DE]/60 p-7 sm:p-8"
          >
            <div>
              <Phone className="h-5 w-5 text-[#A77B55]" aria-hidden="true" />
              <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.24em] text-[#77716A]">
                Direct Lines
              </p>
              <h3 className="mt-2 font-editorial text-xl text-[#201D19]">
                Call or WhatsApp
              </h3>
              <div className="mt-3 space-y-2 text-sm text-[#77716A]">
                <p>
                  Mobile:{" "}
                  <a
                    href={SALON_INFO.mobileHref}
                    className="font-medium text-[#201D19] hover:text-[#A77B55] transition-colors"
                  >
                    {SALON_INFO.mobileDisplay}
                  </a>
                </p>
                <p>
                  Landline:{" "}
                  <a
                    href={SALON_INFO.landlineHref}
                    className="font-medium text-[#201D19] hover:text-[#A77B55] transition-colors"
                  >
                    {SALON_INFO.landlineDisplay}
                  </a>
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={buildGeneralWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#26351B] px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F7F3ED] hover:bg-[#A77B55] transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={SALON_INFO.mobileHref}
                className="inline-flex items-center gap-1.5 border border-[#201D19] px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#201D19] hover:bg-[#201D19] hover:text-[#F7F3ED] transition-colors"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                Call
              </a>
            </div>
          </Reveal>

          {/* Opening Hours */}
          <Reveal
            delay={0.14}
            className="flex flex-col justify-between border border-[#DED5C9] bg-[#EEE8DE]/60 p-7 sm:p-8"
          >
            <div>
              <Clock className="h-5 w-5 text-[#A77B55]" aria-hidden="true" />
              <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.24em] text-[#77716A]">
                Opening Hours
              </p>
              <h3 className="mt-2 font-editorial text-xl text-[#201D19]">
                {SALON_INFO.openingHours}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#77716A]">
                Open seven days a week for scheduled appointments and walk-in
                consultations subject to availability.
              </p>
            </div>
            <a
              href="#book"
              className="mt-8 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#201D19] hover:text-[#A77B55] transition-colors"
            >
              Book a Time
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </Reveal>

          {/* Instagram */}
          <Reveal
            delay={0.2}
            className="flex flex-col justify-between border border-[#DED5C9] bg-[#EEE8DE]/60 p-7 sm:p-8"
          >
            <div>
              <Instagram className="h-5 w-5 text-[#A77B55]" aria-hidden="true" />
              <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.24em] text-[#77716A]">
                Social Journal
              </p>
              <h3 className="mt-2 font-editorial text-xl text-[#201D19]">
                {SALON_INFO.instagramHandle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#77716A]">
                Follow our official Instagram for studio updates, grooming notes,
                and announcements from DHA Lahore.
              </p>
            </div>
            <a
              href={SALON_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#201D19] hover:text-[#A77B55] transition-colors"
            >
              Visit Instagram
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
