import { Clock, CreditCard, Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";

import { Logo } from "@/components/layout/logo";
import {
  DubaiAreaLinks,
  EmirateLinks,
  ResourceLinks,
  ServiceLinks,
} from "@/components/layout/nav-links";
import { SocialLinks } from "@/components/layout/social-links";
import { Button } from "@/components/ui/button";
import { SiteImage } from "@/components/ui/site-image";
import { siteConfig, toTelHref } from "@/lib/site";

const footerLink =
  "inline-block rounded-sm py-1 text-[0.9375rem] text-white/80 transition-colors hover:text-white hover:underline hover:decoration-primary hover:decoration-2 hover:underline-offset-4 focus-visible:text-white focus-visible:outline-white";

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <nav aria-label={title}>
      <h2 className="mb-3.5 font-heading text-xl font-bold tracking-normal text-white">
        {title}
      </h2>
      <ul className="flex flex-col gap-0.5">{children}</ul>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="w-full bg-secondary text-white/80">
      {/* CTA band */}
      <section
        aria-labelledby="footer-cta-heading"
        className="w-full bg-neutral"
      >
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-6 px-4 py-10 sm:px-6 md:flex-row md:justify-between md:gap-8 lg:px-10">
          <div className="flex flex-col items-center gap-6 text-center md:items-start md:text-left">
            <h2
              id="footer-cta-heading"
              className="max-w-xl text-2xl leading-tight uppercase sm:text-3xl lg:text-4xl"
            >
              Moving made easy with{" "}
              <span className="text-primary">Noble Movers and Packers.</span>
            </h2>
            <Button action="whatsapp" variant="primary" size="md">
              Get a Quote
            </Button>
          </div>
          <div className="w-full max-w-sm shrink-0 md:max-w-xs lg:max-w-md">
            <SiteImage
              file="noble-truck-cutout.webp"
              alt="Noble Movers and Packers pink moving truck"
              ratio="16/9"
              sizes="(min-width: 1024px) 448px, (min-width: 768px) 320px, 384px"
            />
          </div>
        </div>
      </section>
      <div aria-hidden="true" className="hazard-top h-2.5" />

      <div className="mx-auto w-full max-w-7xl px-4 pt-12 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_0.8fr] lg:gap-x-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="w-44">
              <Logo variant="white" />
            </div>
            <p className="mt-4 max-w-[26rem] text-[0.9375rem] leading-snug">
              Our professional movers and packers in Dubai are trained to handle
              every detail with care. We move homes, apartments, villas,
              offices and furniture across Dubai and all of the UAE, 24 hours a
              day.
            </p>

            <SocialLinks className="mt-6" />

            <address className="mt-6 not-italic">
              <ul className="flex flex-col gap-3 text-[0.9375rem]">
                <li>
                  <a
                    href={toTelHref(siteConfig.phone)}
                    className="flex items-center gap-2 rounded-sm py-1 transition-colors hover:text-white focus-visible:outline-white"
                  >
                    <Phone
                      className="size-5 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    {siteConfig.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex items-center gap-2 rounded-sm py-1 break-all transition-colors hover:text-white focus-visible:outline-white"
                  >
                    <Mail
                      className="size-5 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    {siteConfig.email}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin
                    className="size-5 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  {siteConfig.serviceArea}
                </li>
                <li className="flex items-center gap-2">
                  <Clock
                    className="size-5 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  {siteConfig.hours}
                </li>
                <li className="flex items-center gap-2">
                  <CreditCard
                    className="size-5 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  We accept cash, card and bank transfer
                </li>
              </ul>
            </address>
          </div>

          <FooterColumn title="Our Services">
            <ServiceLinks linkClassName={footerLink} />
          </FooterColumn>
          <FooterColumn title="Locations">
            <EmirateLinks linkClassName={footerLink} />
          </FooterColumn>
          <FooterColumn title="Dubai Areas">
            <DubaiAreaLinks
              linkClassName={footerLink}
              allAreasLabel="Areas We Serve"
            />
          </FooterColumn>
          <FooterColumn title="Resources">
            <ResourceLinks linkClassName={footerLink} />
          </FooterColumn>
        </div>

        <p className="mt-10 border-t border-white/20 py-5 text-center text-sm">
          © {siteConfig.copyrightYear} {siteConfig.name}. All rights reserved.
          Licensed by Dubai Municipality.
        </p>
      </div>
    </footer>
  );
}
