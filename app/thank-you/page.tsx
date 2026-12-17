import type { Metadata } from "next";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Thank You | Noble Movers and Packers" },
  description: "Your quote request has been sent to Noble Movers and Packers.",
  // Only people who just sent the form land here. Keep it out of search.
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <section
      aria-labelledby="thank-you-heading"
      className="px-4 py-16 sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-3xl text-center md:px-10">
        <h1 id="thank-you-heading" className="text-3xl sm:text-4xl lg:text-5xl">
          Thank <span className="text-primary">You</span>
        </h1>
        <p className="mt-5 text-base leading-relaxed sm:text-lg">
          We have your quote request and will call you shortly. We answer 24
          hours a day. If your move is urgent, call or WhatsApp us on{" "}
          {siteConfig.phoneDisplay}.
        </p>
        <p className="mt-3 text-sm font-semibold sm:text-base">
          We typically respond within 1 hour.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button action="link" href="/" size="lg">
            Back to Home
          </Button>
          <Button action="whatsapp" size="lg" variant="whatsapp">
            WhatsApp Us
          </Button>
        </div>
      </div>
    </section>
  );
}
