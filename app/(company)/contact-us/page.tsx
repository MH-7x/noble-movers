import { CircleCheck, ClipboardCheck, MapPin } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { QuoteV2 } from "@/components/quote/quote-v2";
import { ContactSection } from "@/components/contact/contact-section";
import { FaqAccordion, FaqItem } from "@/components/faq/faq-accordion";
import { Hero, Band, SplitRow, CardGrid, Card, NumberedList, NumberedItem, CheckItem } from "@/components/page/blocks";
import { JsonLd } from "@/components/ui/json-ld";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Contact Noble Movers and Packers | Free Moving Quote",
  description: "Call or WhatsApp Noble Movers and Packers on +971 52 484 8007 for a free moving quote, bookings and 24/7 support in Dubai and across the UAE.",
  canonical: "https://noblemoversandpackersdubai.ae/contact-us",
  image: "https://noblemoversandpackersdubai.ae/images/noble-movers-and-packers-in-dubai-truck.webp",
  imageAlt: "Noble Movers and Packers pink moving truck in Dubai",
  type: "article",
});

/** Page JSON-LD, from section 3 of noble/22-contact-us.md. */
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": "https://noblemoversandpackersdubai.ae/contact-us#webpage",
      "url": "https://noblemoversandpackersdubai.ae/contact-us",
      "name": "Contact Noble Movers and Packers | Free Moving Quote",
      "description": "Call or WhatsApp Noble Movers and Packers on +971 52 484 8007 for a free moving quote, bookings and 24/7 support in Dubai and across the UAE.",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/#website"
      },
      "publisher": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "inLanguage": "en-AE",
      "primaryImageOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/contact-us#primaryimage"
      },
      "breadcrumb": {
        "@id": "https://noblemoversandpackersdubai.ae/contact-us#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      }
    },
    {
      "@type": "ImageObject",
      "@id": "https://noblemoversandpackersdubai.ae/contact-us#primaryimage",
      "url": "https://noblemoversandpackersdubai.ae/images/noble-movers-and-packers-in-dubai-truck.webp",
      "contentUrl": "https://noblemoversandpackersdubai.ae/images/noble-movers-and-packers-in-dubai-truck.webp",
      "caption": "Noble Movers and Packers pink moving truck in Dubai"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://noblemoversandpackersdubai.ae/contact-us#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://noblemoversandpackersdubai.ae/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Contact Us",
          "item": "https://noblemoversandpackersdubai.ae/contact-us"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://noblemoversandpackersdubai.ae/contact-us#faq",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/contact-us#webpage"
      },
      "mainEntity": [
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/contact-us#question-1",
          "name": "What is the Noble Movers and Packers contact number?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Call +971 52 484 8007. You can also reach us on WhatsApp using the same number."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/contact-us#question-2",
          "name": "Is the moving quotation free?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. You can request a free quotation and, where needed, arrange a free on-site survey before booking."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/contact-us#question-3",
          "name": "Which payment methods do you accept?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We accept cash, debit and credit cards, and bank transfer. The amount and payment method are confirmed in writing before moving day."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/contact-us#question-4",
          "name": "Can I contact you outside normal business hours?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Our customer support is available 24/7. Moving dates and survey appointments are arranged according to availability."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/contact-us#question-5",
          "name": "What should I share when requesting a quote?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Tell us your preferred moving date, collection and destination locations, property type, approximate inventory and any special handling or building access requirements."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/contact-us#question-6",
          "name": "Can I arrange a survey before booking?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We arrange free on-site surveys where necessary, particularly for larger residential and office relocations."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/contact-us#question-7",
          "name": "Can I book a move outside Dubai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Share your collection and destination locations so we can confirm coverage and availability."
          }
        }
      ]
    }
  ]
};

export default function ContactUsPage() {
  return (
    <>
<JsonLd data={schema} />
<Hero
title={<>Contact Noble <span className="text-primary">Movers and Packers</span></>}

actions={<>
<Button action="call" size="md" variant="dark">Call +971 52 484 8007</Button>
<Button action="whatsapp" size="md">Chat on WhatsApp</Button>
</>}
>
<p>Request a free moving quote, check availability for your preferred date or get help with an existing booking. Our team serves Dubai and the UAE, with customer support available 24/7.</p>
</Hero>
<Band id="get-in-touch-with-our-moving-team" heading="Get in Touch With Our Moving Team">


<CardGrid cols={3}>
<Card heading="Phone" tone="neutral" icon={CircleCheck}>
<p>Speak to our team about quotations, moving dates or an existing booking.</p>
<Button action="call" size="md" variant="dark">+971 52 484 8007</Button>
</Card>
<Card heading="WhatsApp" tone="neutral" icon={ClipboardCheck}>
<p>Send your moving details or photographs of items that need special handling.</p>
<Button action="whatsapp" size="md">+971 52 484 8007</Button>
</Card>
<Card heading="Email" tone="neutral" icon={MapPin}>
<p>For detailed relocation enquiries and written correspondence, email us at:</p>
<Button action="link" href="mailto:noblemoversandpackers@gmail.com" size="md" variant="dark">noblemoversandpackers@gmail.com</Button>
<ul role="list" className="!list-none !pl-0 space-y-4">
<CheckItem label="Customer support:">24 hours a day, seven days a week.</CheckItem>
</ul>
</Card>
</CardGrid>
</Band>
<QuoteV2
heading="Request a Free Moving Quote"
description={<>Your quotation depends on the belongings you&apos;re moving, the distance between properties and any packing or access requirements. Use our quote form to share the details. We&apos;ll review your request and arrange a free on-site survey if needed before providing a fixed, all-inclusive quote for the agreed services. We use the details you submit to respond to your enquiry and arrange the services you request. Read our <Link href="/privacy-policy" className="link">Privacy Policy</Link> for more information.</>}
buttonLabel="Request My Free Quote"
/>
<SplitRow id="what-happens-after-you-contact-us" tone="neutral" heading="What Happens After You Contact Us?">
<NumberedList>
<NumberedItem number={1} heading="Discuss your move">
<p>We review your moving date, inventory and collection and delivery locations.</p>
</NumberedItem>
<NumberedItem number={2} heading="Arrange a survey">
<p>Where necessary, we assess packing needs and access at your property.</p>
</NumberedItem>
<NumberedItem number={3} heading="Receive your quote">
<p>We confirm the agreed services and fixed price.</p>
</NumberedItem>
<NumberedItem number={4} heading="Book your moving date">
<p>Once you accept the quotation, we coordinate the arrangements for your move.</p>
</NumberedItem>
</NumberedList>
</SplitRow>
<Band id="our-service-coverage" heading="Our Service Coverage" intro={<>
<p>Noble Movers and Packers is a service-area business based in <Link href="/" className="link">Dubai</Link>. We come directly to your property for surveys and moving services. We do not operate a customer-visitable office.</p>
<p>We also serve <Link href="/movers-in-sharjah" className="link">Sharjah</Link>, <Link href="/movers-in-ajman" className="link">Ajman</Link>, <Link href="/movers-and-packers-in-abu-dhabi" className="link">Abu Dhabi</Link>, <Link href="/movers-in-ras-al-khaimah" className="link">Ras Al Khaimah</Link>, <Link href="/movers-in-al-ain" className="link">Al Ain</Link> and <Link href="/movers-in-fujairah" className="link">Fujairah</Link>. Contact us to confirm availability in your neighbourhood.</p>
</>}>


</Band>
<FaqAccordion heading="Frequently Asked Questions">
<FaqItem question="What is the Noble Movers and Packers contact number?" open>
<p>Call <a href="tel:+971524848007" className="link">+971 52 484 8007</a>. You can also reach us on <a href="https://wa.me/971524848007?text=Hi%20Noble%20Movers%2C%20I%20need%20a%20moving%20quote." className="link">WhatsApp</a> using the same number.</p>
</FaqItem>
<FaqItem question="Is the moving quotation free?">
<p>Yes. You can request a free quotation and, where needed, arrange a free on-site survey before booking.</p>
</FaqItem>
<FaqItem question="Which payment methods do you accept?">
<p>We accept cash, debit and credit cards, and bank transfer. The amount and payment method are confirmed in writing before moving day.</p>
</FaqItem>
<FaqItem question="Can I contact you outside normal business hours?">
<p>Yes. Our customer support is available 24/7. Moving dates and survey appointments are arranged according to availability.</p>
</FaqItem>
<FaqItem question="What should I share when requesting a quote?">
<p>Tell us your preferred moving date, collection and destination locations, property type, approximate inventory and any special handling or building access requirements.</p>
</FaqItem>
<FaqItem question="Can I arrange a survey before booking?">
<p>Yes. We arrange free on-site surveys where necessary, particularly for larger residential and office relocations.</p>
</FaqItem>
<FaqItem question="Can I book a move outside Dubai?">
<p>Yes. Share your collection and destination locations so we can confirm coverage and availability.</p>
</FaqItem>
</FaqAccordion>
<ContactSection id="contact-cta" heading="Ready to Discuss Your Move?" buttonLabel="Chat on WhatsApp">
<p>Have a date in mind? Speak to our team to check availability and get a quotation before confirming your booking.</p>
</ContactSection>
    </>
  );
}
