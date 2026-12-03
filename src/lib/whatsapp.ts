import { SALON_INFO } from "@/data/salonData";

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export function buildServiceWhatsAppLink(serviceName: string): string {
  return buildWhatsAppLink(
    `Hello Be Unique, I would like to book ${serviceName}. Please share available appointment times.`
  );
}

export function buildPackageWhatsAppLink(
  packageTitle: string,
  price: string
): string {
  return buildWhatsAppLink(
    `Hello Be Unique, I am interested in your ${packageTitle} Groom Package (${price}). Please share availability and booking details.`
  );
}

export function buildGeneralWhatsAppLink(): string {
  return buildWhatsAppLink(
    "Hello Be Unique, I would like to inquire about booking an appointment. Please share available times."
  );
}
