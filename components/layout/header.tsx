import { MessageCircle, Phone } from "lucide-react";

import { DesktopNav } from "@/components/layout/desktop-nav";
import { Logo } from "@/components/layout/logo";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { SocialLinks } from "@/components/layout/social-links";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export function Header() {
  return (
    <header className="site-header z-50 w-full bg-white">
      <div className="mx-auto flex w-full max-w-7xl flex-col px-4 sm:px-6 lg:grid lg:h-[84px] lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:px-10">
        {/* Social and opening hours (desktop only; the mobile menu has them) */}
        <div className="hidden lg:order-1 lg:block">
          <p className="mb-1 font-heading text-sm font-bold text-secondary">
            Connect On Social
          </p>
          <div className="flex items-center gap-4">
            <SocialLinks />
            <p className="text-sm leading-tight text-body">Open 24 hours</p>
          </div>
        </div>

        {/* Logo (+ menu button on mobile) */}
        <div className="order-2 flex h-[60px] items-center justify-between lg:h-auto lg:justify-center">
          <div className="w-36 lg:w-[186px]">
            <Logo eager />
          </div>
          <MobileMenu />
        </div>

        {/* Quick contact (desktop only; phones have the floating call and WhatsApp buttons) */}
        <div className="order-1 hidden lg:order-3 lg:flex lg:flex-col lg:justify-center lg:justify-self-end">
          <p className="mb-1 hidden font-heading text-sm font-bold text-secondary lg:block">
            Contact Us Quickly
          </p>
          <div className="grid grid-cols-[1.5fr_1fr] gap-2 lg:flex">
            <Button
              action="call"
              variant="primary"
              size="xs"
              icon={<Phone />}
              aria-label={`Call ${siteConfig.phoneDisplay}`}
              className="px-3 text-[0.9375rem] whitespace-nowrap sm:px-5 sm:text-base"
            >
              {siteConfig.phoneDisplay}
            </Button>
            <Button
              action="whatsapp"
              variant="whatsapp"
              size="xs"
              icon={<MessageCircle />}
              aria-label="Chat with us on WhatsApp (opens in a new tab)"
              className="px-3 whitespace-nowrap sm:px-5"
            >
              WhatsApp
            </Button>
          </div>
        </div>
      </div>

      {/* Desktop navigation (stays pinned once the top bar has scrolled away) */}
      <DesktopNav />
    </header>
  );
}
