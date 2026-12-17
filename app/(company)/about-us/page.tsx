import { Building2, FileCheck, Headset, ReceiptText, ShieldCheck, Sun } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SiteImage } from "@/components/ui/site-image";
import { FaqAccordion, FaqItem } from "@/components/faq/faq-accordion";
import { Hero, Band, SplitRow, Prose, CardGrid, Card, StatBand, Stat, MissionBand, ValueRow, DarkRows, DarkRow } from "@/components/page/blocks";
import { JsonLd } from "@/components/ui/json-ld";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "About Noble Movers and Packers | Dubai Movers Since 2018",
  description: "Meet Noble Movers and Packers, a Dubai Municipality licensed moving company since 2018. 2,500+ moves, 4.9★ from 700+ reviews, serving all 7 emirates.",
  canonical: "https://noblemoversandpackersdubai.ae/about-us",
  image: "https://noblemoversandpackersdubai.ae/images/about-noble-movers-and-packers-team.webp",
  imageAlt: "The Noble Movers and Packers team in front of a company moving truck in Dubai",
  type: "article",
});

/** Page JSON-LD, from section 3 of noble/02-about-us.md. */
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": "https://noblemoversandpackersdubai.ae/about-us#webpage",
      "url": "https://noblemoversandpackersdubai.ae/about-us",
      "name": "About Noble Movers and Packers | Dubai Movers Since 2018",
      "description": "Meet Noble Movers and Packers, a Dubai Municipality licensed moving company since 2018. 2,500+ moves, 4.9★ from 700+ reviews, serving all 7 emirates.",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/#website"
      },
      "publisher": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "inLanguage": "en-AE",
      "primaryImageOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/about-us#primaryimage"
      },
      "breadcrumb": {
        "@id": "https://noblemoversandpackersdubai.ae/about-us#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "about": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      }
    },
    {
      "@type": "ImageObject",
      "@id": "https://noblemoversandpackersdubai.ae/about-us#primaryimage",
      "url": "https://noblemoversandpackersdubai.ae/images/about-noble-movers-and-packers-team.webp",
      "contentUrl": "https://noblemoversandpackersdubai.ae/images/about-noble-movers-and-packers-team.webp",
      "caption": "The Noble Movers and Packers team in front of a company moving truck in Dubai"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://noblemoversandpackersdubai.ae/about-us#breadcrumb",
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
          "name": "About Us",
          "item": "https://noblemoversandpackersdubai.ae/about-us"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://noblemoversandpackersdubai.ae/about-us#faq",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/about-us#webpage"
      },
      "mainEntity": [
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/about-us#question-1",
          "name": "When was Noble Movers and Packers established?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We have been operating since 2018, serving residential and commercial customers across Dubai and the UAE."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/about-us#question-2",
          "name": "Where can I read Noble Movers and Packers reviews?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Contact our team for the link to our customer review profile."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/about-us#question-3",
          "name": "Are your moves insured?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Cargo and transit insurance is included, subject to policy terms. Our team can explain the coverage and exclusions before you confirm a move."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/about-us#question-4",
          "name": "Do you help with moving permits and lift bookings?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We help coordinate building access and moving approvals where required. Requirements vary by building and community, so tell us about any restrictions when requesting your quote."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/about-us#question-5",
          "name": "Which areas do you serve?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We serve Dubai, Sharjah, Ajman, Abu Dhabi, Ras Al Khaimah, Al Ain, Fujairah and Umm Al Quwain. Contact us to confirm availability for your move."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/about-us#question-6",
          "name": "Which payment methods do you accept?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We accept cash, debit and credit cards, and bank transfer. The amount and payment method are confirmed in writing before moving day."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/about-us#question-7",
          "name": "How can I request a quotation?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Call or WhatsApp +971 52 484 8007, or use our website quote form."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/about-us#question-8",
          "name": "Which moving services do you provide?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We offer local, house, furniture, office, apartment and villa moving, plus same-day moves (subject to availability and permits), unpacking, handyman work and appliance disconnection."
          }
        }
      ]
    }
  ]
};

export default function AboutUsPage() {
  return (
    <>
<JsonLd data={schema} />
<Hero
title={<>About Noble <span className="text-primary">Movers and Packers</span></>}
media={<SiteImage file="about-noble-movers-and-packers-team.webp" alt="The Noble Movers and Packers team in front of a company moving truck in Dubai" ratio="4/3" sizes="(min-width: 1024px) 560px, 100vw" eager />}
actions={<>
<Button action="link" href="/contact-us#quote" size="md" variant="neutral">Get a Free Moving Quote</Button>
</>}
>
<p>We&apos;re a Dubai-based moving and packing company helping families and businesses relocate across the UAE since 2018. Our team handles packing, furniture dismantling, transport and reassembly, with unpacking, appliance disconnection and same-day moves available, subject to availability and permits.</p>
<p>Having completed more than 2,500 moves, we know how much the details matter: booking the service lift, protecting fragile belongings and making sure you understand the cost before moving day.</p>
</Hero>
<SplitRow id="our-story-moving-dubai-since-2018" heading="Our Story — Moving Dubai Since 2018" aside={<SiteImage file="noble-movers-and-packers-crew-carrying-furniture-from-apartment-tower.webp" alt="Noble Movers and Packers crew carrying furniture from a Dubai apartment tower to a covered truck" ratio="4/3" sizes="(min-width: 1024px) 480px, 100vw" />}>
<Prose>
<p>Noble Movers and Packers has been operating since 2018. Our work takes us from apartment towers and family villas to offices and commercial buildings across Dubai and the UAE.</p>
<p>A move from a high-rise in Dubai Marina brings different challenges from a villa relocation in Arabian Ranches. Lift reservations, loading access, community approvals and the summer heat all affect how we plan the job. Our experience with these conditions shapes the way we organise each move, from the initial survey to the final furniture assembly.</p>
</Prose>
</SplitRow>
<StatBand id="our-experience-in-numbers" heading="Our Experience in Numbers">
<Stat value="Since 2018" label="serving customers in the UAE" />
<Stat value="2,500" label="successful moves completed" />
<Stat value="4.9/5" label="customer rating" />
<Stat value="700+" label="customer reviews" />
</StatBand>
<MissionBand id="our-mission-vision-and-values" heading="Our Mission, Vision and Values"
mission={{ heading: "Our Mission", text: <>
<p>To make moving easier through careful handling, clear quotations and reliable communication, giving customers more time to focus on their new home or workplace.</p>
</> }}
vision={{ heading: "Our Vision", text: <>
<p>To build a moving company that customers across the UAE can confidently return to and recommend.</p>
</> }}
valuesHeading="Our Core Values">
<ValueRow name="Care">Protect belongings and property during packing, loading and delivery.</ValueRow>
<ValueRow name="Honesty">Explain the cost and agreed scope before booking.</ValueRow>
<ValueRow name="Punctuality">Plan the move around the agreed schedule and access arrangements.</ValueRow>
<ValueRow name="Accountability">Take responsibility for the work entrusted to us.</ValueRow>
<ValueRow name="Communication">Keep customers informed and be available to answer questions throughout the move.</ValueRow>
</MissionBand>
<SplitRow id="the-people-behind-every-move" tone="neutral" heading="The People Behind Every Move" aside={<SiteImage file="packers-furniture-handlers-and-drivers-noble-movers-and-packers.webp" alt="Noble Movers and Packers packers, furniture handlers and drivers working together on a move" ratio="4/3" sizes="(min-width: 1024px) 480px, 100vw" />}>
<Prose>
<p>Our moving team brings together packers, furniture handlers, drivers and customer support staff. Packers protect and label belongings, furniture handlers dismantle and reassemble larger pieces, and drivers transport items in covered vehicles.</p>
<p>Our support team coordinates bookings and keeps customers informed. Working together matters particularly when a move involves several rooms, restricted building access or a tight office relocation schedule.</p>
</Prose>
</SplitRow>
<Band id="what-makes-noble-movers-and-packers-different" heading="What Makes Noble Movers and Packers Different?">


<CardGrid cols={3}>
<Card heading="Licensed Moving Operations" tone="neutral" icon={FileCheck}>
<p>We operate as a fully licensed moving company, licensed by Dubai Municipality, and follow applicable local requirements. Our team understands the access procedures used in Dubai&apos;s residential towers and gated communities.</p>
</Card>
<Card heading="Cargo and Transit Insurance" tone="neutral" icon={ShieldCheck}>
<p>Our moves include cargo and transit insurance, subject to policy terms. Ask our team about the coverage, limits and exclusions before booking.</p>
</Card>
<Card heading="Fixed, All-Inclusive Quotes" tone="neutral" icon={ReceiptText}>
<p>We assess the inventory, distance and access requirements before quoting. Your fixed price covers the agreed services, so you can confirm your booking knowing what is included.</p>
</Card>
<Card heading="Building Access Coordination" tone="neutral" icon={Building2}>
<p>We help coordinate moving permits, no-objection certificates (NOCs), service lift bookings and community access clearances where required.</p>
</Card>
<Card heading="Moving in Dubai&apos;s Summer" tone="neutral" icon={Sun}>
<p>From May to October, we plan for the heat with early-morning scheduling where possible, reduced vehicle exposure to direct sunlight and heat-sensitive items loaded last so they spend as little time as possible in the truck.</p>
</Card>
<Card heading="24/7 Customer Support" tone="neutral" icon={Headset}>
<p>Contact our support team at any hour for enquiries, booking questions or updates during your move.</p>
</Card>
</CardGrid>
</Band>
<DarkRows id="our-moving-and-packing-services" heading="Our Moving and Packing Services" intro={<>
<p>Choose the service that fits what you need to relocate.</p>
</>}>
<DarkRow heading="Local Moving">
<p>Small and partial moves within Dubai, with packing, loading and transport arranged around your requirements. Explore <Link href="/local-movers-in-dubai" className="link">local moving</Link>.</p>
</DarkRow>
<DarkRow heading="House Moving">
<p>Packing and transport for household belongings, with furniture reassembly and optional unpacking at your new home. Explore <Link href="/house-movers-in-dubai" className="link">house moving</Link>.</p>
</DarkRow>
<DarkRow heading="Furniture Moving">
<p>Dismantling, padding, transport and reassembly of furniture, from individual pieces to larger collections. Explore <Link href="/furniture-movers-in-dubai" className="link">furniture moving</Link>.</p>
</DarkRow>
<DarkRow heading="Office Moving">
<p>Relocation of office furniture, IT equipment and files, planned around working hours to help minimise disruption. Explore <Link href="/office-movers-in-dubai" className="link">office moving</Link>.</p>
</DarkRow>
<DarkRow heading="Apartment Moving">
<p>Studio and multi-bedroom apartment moves with attention to service lift bookings and building access. Explore <Link href="/apartment-movers-in-dubai" className="link">apartment moving</Link>.</p>
</DarkRow>
<DarkRow heading="Villa Moving">
<p>Multi-room relocations with careful handling of large furniture, fragile belongings and luxury items. Explore <Link href="/villa-movers-in-dubai" className="link">villa moving</Link>.</p>
</DarkRow>
<DarkRow heading="Handyman, AC and Appliance Services">
<p>Appliance disconnection, AC unit removal and small handyman jobs arranged alongside your move, so everything is ready to load on moving day. Ask about <Link href="/house-movers-in-dubai" className="link">house moving</Link> with these services included.</p>
</DarkRow>
</DarkRows>
<Band id="serving-dubai-and-across-the-uae" tone="neutral" heading="Serving Dubai and Across the UAE" intro={<>
<p>Our primary service area is <Link href="/" className="link">Dubai</Link>, including Dubai Marina, Downtown Dubai, Business Bay, <Link href="/movers-and-packers-in-palm-jumeirah" className="link">Palm Jumeirah</Link>, JVC, Al Barsha, Mirdif, Arabian Ranches, <Link href="/movers-and-packers-in-damac-hills-2" className="link">DAMAC Hills 2</Link>, <Link href="/movers-and-packers-in-tilal-al-ghaf" className="link">Tilal Al Ghaf</Link>, <Link href="/movers-and-packers-in-al-furjan" className="link">Al Furjan</Link>, <Link href="/movers-and-packers-in-dubailand" className="link">Dubailand</Link>, <Link href="/movers-and-packers-in-dubai-silicon-oasis" className="link">Dubai Silicon Oasis</Link>, <Link href="/movers-and-packers-in-motor-city" className="link">Motor City</Link> and <Link href="/movers-and-packers-in-dubai-sports-city" className="link">Dubai Sports City</Link>. We also arrange relocations in <Link href="/movers-in-sharjah" className="link">Sharjah</Link>, <Link href="/movers-in-ajman" className="link">Ajman</Link>, <Link href="/movers-and-packers-in-abu-dhabi" className="link">Abu Dhabi</Link>, <Link href="/movers-in-ras-al-khaimah" className="link">Ras Al Khaimah</Link>, <Link href="/movers-in-al-ain" className="link">Al Ain</Link> and <Link href="/movers-in-fujairah" className="link">Fujairah</Link>.</p>
<p>We come to your property rather than operating a customer-visitable office. Contact us to confirm availability for your collection and destination locations.</p>
</>}>


</Band>
<FaqAccordion heading="Frequently Asked Questions">
<FaqItem question="When was Noble Movers and Packers established?" open>
<p>We have been operating since 2018, serving residential and commercial customers across Dubai and the UAE.</p>
</FaqItem>
<FaqItem question="Where can I read Noble Movers and Packers reviews?">
<p>Contact our team for the link to our customer review profile.</p>
</FaqItem>
<FaqItem question="Are your moves insured?">
<p>Cargo and transit insurance is included, subject to policy terms. Our team can explain the coverage and exclusions before you confirm a move.</p>
</FaqItem>
<FaqItem question="Do you help with moving permits and lift bookings?">
<p>Yes. We help coordinate building access and moving approvals where required. Requirements vary by building and community, so tell us about any restrictions when requesting your quote.</p>
</FaqItem>
<FaqItem question="Which areas do you serve?">
<p>We serve Dubai, Sharjah, Ajman, Abu Dhabi, Ras Al Khaimah, Al Ain, Fujairah and Umm Al Quwain. Contact us to confirm availability for your move.</p>
</FaqItem>
<FaqItem question="Which payment methods do you accept?">
<p>We accept cash, debit and credit cards, and bank transfer. The amount and payment method are confirmed in writing before moving day.</p>
</FaqItem>
<FaqItem question="How can I request a quotation?">
<p>Call or WhatsApp +971 52 484 8007, or use our website quote form.</p>
</FaqItem>
<FaqItem question="Which moving services do you provide?">
<p>We offer local, house, furniture, office, apartment and villa moving, plus same-day moves (subject to availability and permits), unpacking, handyman work and appliance disconnection.</p>
</FaqItem>
</FaqAccordion>
<Band id="planning-a-move-talk-to-our-team" heading="Planning a Move? Talk to Our Team" intro={<>
<p>Tell us where you&apos;re moving, what needs to be transported and when you&apos;d like to relocate. We&apos;ll discuss your requirements and arrange a free quotation.</p>
<Button action="link" href="/contact-us#quote" size="md" variant="neutral">Get a Free Moving Quote</Button>
<Button action="call" size="md" variant="dark">Call +971 52 484 8007</Button>
</>}>


</Band>
    </>
  );
}
