import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { SALON_INFO, SERVICES } from "@/data/salonData";
import { GROOM_PACKAGES } from "@/data/pricingData";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface BookingSectionProps {
  selectedService: string;
}

export function BookingSection({ selectedService }: BookingSectionProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(selectedService || SERVICES[0].title);
  const [preferredDate, setPreferredDate] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState<string | null>(null);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
    }
  }, [selectedService]);

  const buildWhatsAppUrl = () => {
    const lines = [
      `Hello Be Unique Men Salon & Aesthetic,`,
      `I would like to request an appointment inquiry:`,
      `- Name: ${name.trim()}`,
      `- Phone: ${phone.trim()}`,
      `- Requested Service: ${service}`,
      preferredDate ? `- Preferred Date: ${preferredDate}` : null,
      message.trim() ? `- Additional Message: ${message.trim()}` : null,
    ].filter(Boolean);

    return buildWhatsAppLink(lines.join("\n"));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name so we know how to address you.");
      return;
    }
    if (!phone.trim()) {
      setError("Please enter your phone number for appointment coordination.");
      return;
    }
    setError(null);
    const url = buildWhatsAppUrl();
    setLastWhatsappUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="book"
      className="relative bg-[#201D19] py-20 sm:py-28 lg:py-32 text-[#F7F3ED]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Editorial Column */}
          <Reveal className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-[#A77B55]" aria-hidden="true" />
                <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#A77B55]">
                  Direct Concierge
                </span>
              </div>

              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl leading-[1.15] text-[#F7F3ED]">
                YOUR NEXT LOOK STARTS HERE.
              </h2>

              <p className="mt-6 max-w-md text-base sm:text-lg leading-relaxed text-[#EEE8DE]/80 font-light">
                Ready for a fresh look? Connect with Be Unique to discuss your
                preferred service and appointment.
              </p>

              <p className="mt-4 max-w-md text-xs leading-relaxed text-[#EEE8DE]/60">
                Requests are sent directly to our reception desk via WhatsApp
                for personal scheduling and consultation confirmation.
              </p>
            </div>

            <div className="mt-12 space-y-6 border-t border-[#F7F3ED]/15 pt-8">
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#A77B55]">
                Prefer to speak directly?
              </p>

              <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
                <a
                  href={SALON_INFO.mobileHref}
                  className="inline-flex items-center justify-center gap-2.5 border border-[#F7F3ED]/25 px-5 py-3.5 text-xs uppercase tracking-[0.2em] text-[#F7F3ED] transition-colors hover:border-[#A77B55] hover:bg-[#A77B55]/15"
                >
                  <Phone className="h-3.5 w-3.5 text-[#A77B55]" aria-hidden="true" />
                  <span>Call {SALON_INFO.mobileDisplay}</span>
                </a>
                <a
                  href={SALON_INFO.landlineHref}
                  className="inline-flex items-center justify-center gap-2.5 border border-[#F7F3ED]/25 px-5 py-3.5 text-xs uppercase tracking-[0.2em] text-[#F7F3ED] transition-colors hover:border-[#A77B55] hover:bg-[#A77B55]/15"
                >
                  <Phone className="h-3.5 w-3.5 text-[#A77B55]" aria-hidden="true" />
                  <span>Landline {SALON_INFO.landlineDisplay}</span>
                </a>
              </div>

              <div className="text-xs text-[#EEE8DE]/65">
                Open daily · {SALON_INFO.openingHours} · {SALON_INFO.shortAddress}
              </div>
            </div>
          </Reveal>

          {/* Right Form Column */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-[#F7F3ED]/15 bg-[#F7F3ED]/[0.03] p-6 sm:p-10 lg:p-12"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <Label htmlFor="booking-name">Your Name</Label>
                  <Input
                    id="booking-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                  />
                </div>

                <div>
                  <Label htmlFor="booking-phone">Phone Number</Label>
                  <Input
                    id="booking-phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="03XX XXXXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    autoComplete="tel"
                  />
                </div>

                <div>
                  <Label htmlFor="booking-service">Requested Service</Label>
                  <select
                    id="booking-service"
                    name="service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="flex h-12 w-full border-b border-[#DED5C9]/30 bg-[#201D19] px-0 py-2 text-sm text-[#F7F3ED] transition-colors focus:border-[#A77B55] focus:outline-none cursor-pointer"
                  >
                    <optgroup label="Service Categories">
                      {SERVICES.map((item) => (
                        <option key={item.id} value={item.title}>
                          {item.title}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="The Groom Collection">
                      {GROOM_PACKAGES.map((pkg) => (
                        <option
                          key={pkg.id}
                          value={`${pkg.titleForBooking} Groom Package (${pkg.price})`}
                        >
                          {pkg.titleForBooking} Groom Package ({pkg.price})
                        </option>
                      ))}
                    </optgroup>
                    <option value="General Consultation / Other">
                      General Consultation / Other
                    </option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="booking-date">Preferred Date</Label>
                  <Input
                    id="booking-date"
                    name="preferredDate"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="[color-scheme:dark]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <Label htmlFor="booking-message">Additional Message</Label>
                  <Textarea
                    id="booking-message"
                    name="message"
                    placeholder="Preferred time window or any styling notes..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>
              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-6 border border-[#A77B55]/50 bg-[#A77B55]/10 px-4 py-3 text-xs text-[#F7F3ED]"
                >
                  {error}
                </p>
              )}

              <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Button
                  type="submit"
                  variant="bronze"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  BOOK VIA WHATSAPP
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>

                <a
                  href={SALON_INFO.mobileHref}
                  className="inline-flex h-14 w-full sm:w-auto items-center justify-center gap-2 border border-[#F7F3ED]/30 px-7 text-xs font-medium uppercase tracking-[0.2em] text-[#F7F3ED] transition-colors hover:border-[#F7F3ED] hover:bg-[#F7F3ED]/10"
                >
                  <Phone className="h-3.5 w-3.5 text-[#A77B55]" aria-hidden="true" />
                  Click to Call
                </a>
              </div>

              {lastWhatsappUrl && (
                <div className="mt-6 flex items-start gap-3 border border-[#A77B55]/40 bg-[#A77B55]/10 p-4 text-xs text-[#EEE8DE]">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#A77B55]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-[#F7F3ED]">
                      WhatsApp message prepared for Be Unique ({SALON_INFO.mobileDisplay}).
                    </p>
                    <p className="mt-1 text-[#EEE8DE]/75">
                      If WhatsApp did not open automatically,{" "}
                      <a
                        href={lastWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline text-[#A77B55] hover:text-[#F7F3ED]"
                      >
                        click here to continue to WhatsApp
                      </a>
                      .
                    </p>
                  </div>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
