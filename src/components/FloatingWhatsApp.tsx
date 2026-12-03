import { motion, useReducedMotion } from "motion/react";
import { buildGeneralWhatsAppLink } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.a
      href={buildGeneralWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Be Unique on WhatsApp (03299039999)"
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.4 }}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.05, y: -2 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
      className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3.5 sm:px-5 text-white shadow-[0_12px_32px_rgba(32,29,25,0.28)] ring-2 ring-[#F7F3ED]/80 transition-colors duration-300 hover:bg-[#1EB958] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#201D19]"
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-5 w-5 shrink-0"
        aria-hidden="true"
      >
        <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.656-3.094-1.328-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.313.625-.391.828-.391.203 0 .406.016.594.016.188 0 .453-.078.703.531.266.641.891 2.188.969 2.344.078.156.125.344.016.547-.109.203-.156.344-.313.531-.156.188-.328.422-.469.563-.156.156-.328.328-.141.641.188.313.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.609 1.609.313.156.5.141.688-.078.188-.219.797-.938 1.016-1.25.219-.313.422-.266.719-.156.297.109 1.875.891 2.203 1.047.328.156.547.234.625.375.078.141.078.813-.172 1.516z" />
      </svg>
      <span className="hidden sm:inline text-xs font-semibold uppercase tracking-[0.16em]">
        WhatsApp
      </span>
    </motion.a>
  );
}
