import type { Metadata } from "next";
import { Phone } from "lucide-react";
import Link from "next/link";

import {
  DubaiAreaLinks,
  EmirateLinks,
  ServiceLinks,
} from "@/components/layout/nav-links";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "That page could not be found. Browse our moving services in Dubai and across the UAE, or get in touch for a free quote.",
  // A 404 should never be indexed, and must not be followed into the void.
  robots: { index: false, follow: false },
};

const listLink = "link";

export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="px-4 py-16 sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-7xl md:px-10">
        <p className="font-heading text-base font-bold text-body">Error 404</p>

        <h1
          id="not-found-heading"
          className="mt-3 text-3xl sm:text-4xl lg:text-5xl"
        >
          We couldn&apos;t find that <span className="text-primary">page</span>
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed sm:text-lg">
          The page may have been moved or the address mistyped. Everything we do
          is listed below, or call us and we&apos;ll point you to the right
          place.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button action="link" href="/" size="lg">
            Back to Home
          </Button>
          <Button
            action="call"
            size="lg"
            variant="dark"
            icon={<Phone />}
            aria-label={`Call ${siteConfig.phoneDisplay}`}
          >
            {siteConfig.phoneDisplay}
          </Button>
        </div>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <nav aria-labelledby="nf-services-heading">
            <h2 id="nf-services-heading" className="text-lg sm:text-xl">
              Our moving services
            </h2>
            <ul role="list" className="mt-4 space-y-2">
              <ServiceLinks linkClassName={listLink} />
            </ul>
          </nav>

          <nav aria-labelledby="nf-areas-heading">
            <h2 id="nf-areas-heading" className="text-lg sm:text-xl">
              Where we work
            </h2>
            <ul role="list" className="mt-4 space-y-2">
              <EmirateLinks linkClassName={listLink} />
            </ul>
          </nav>

          <nav aria-labelledby="nf-dubai-heading">
            <h2 id="nf-dubai-heading" className="text-lg sm:text-xl">
              Dubai areas
            </h2>
            <ul role="list" className="mt-4 space-y-2">
              <DubaiAreaLinks linkClassName={listLink} />
            </ul>
            <p className="mt-4 text-base leading-relaxed">
              <Link href="/contact-us" className="link">
                Contact us
              </Link>{" "}
              for a free survey and a fixed quote.
            </p>
          </nav>
        </div>
      </div>
    </section>
  );
}
