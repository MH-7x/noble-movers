import { MessageCircle, Phone } from "lucide-react";

import { siteConfig, toTelHref, toWhatsAppHref } from "@/lib/site";

/**
 * Two round buttons fixed to the right edge of every page: WhatsApp and Call.
 * Each is a plain link (no JavaScript), 56px across, with an accessible name.
 */
export function FloatingActions() {
  return (
    <div className="fixed right-3 bottom-4 z-40 flex flex-col gap-3 sm:right-5 sm:bottom-6">
      <a
        href={toWhatsAppHref(siteConfig.whatsapp, siteConfig.whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp (opens in a new tab)"
        className="grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-[0_6px_18px_-4px_rgb(0_0_0/0.45)] transition-colors hover:bg-whatsapp-hover"
      >
        <MessageCircle aria-hidden="true" className="size-7" />
      </a>
      <a
        href={toTelHref(siteConfig.phone)}
        aria-label={`Call ${siteConfig.phoneDisplay}`}
        className="grid size-14 place-items-center rounded-full bg-primary-hover text-white shadow-[0_6px_18px_-4px_rgb(0_0_0/0.45)] transition-colors hover:bg-primary-strong"
      >
        <Phone aria-hidden="true" className="size-7" />
      </a>
    </div>
  );
}
