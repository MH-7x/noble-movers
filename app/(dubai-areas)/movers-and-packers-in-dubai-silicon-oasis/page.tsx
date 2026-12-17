import { BadgeCheck, Briefcase, Building2, CircleCheck, ClipboardCheck, House, Laptop, ReceiptText } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SiteImage } from "@/components/ui/site-image";
import { TrustBarMarquee } from "@/components/trust/trust-bar-marquee";
import { QuoteV2 } from "@/components/quote/quote-v2";
import { FaqAccordion, FaqItem } from "@/components/faq/faq-accordion";
import { Hero, Band, SplitRow, CardGrid, Card, CtaBar, TableBox, IconRow, PriceBand, Prose } from "@/components/page/blocks";
import { ReviewsSection } from "@/components/reviews/reviews-section";
import { JsonLd } from "@/components/ui/json-ld";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Movers and Packers in Dubai Silicon Oasis | Homes & Offices",
  description: "Movers in Dubai Silicon Oasis for apartments, Cedre villas and free zone offices. Weekend office moves, IT packing, fixed price. Call +971 52 484 8007.",
  canonical: "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-silicon-oasis",
  image: "https://noblemoversandpackersdubai.ae/images/movers-in-dubai-silicon-oasis-dso.webp",
  imageAlt: "Noble Movers and Packers crew loading a 3-ton truck outside an apartment building in Dubai Silicon Oasis",
  type: "article",
});

/** Page JSON-LD, from section 3 of dub-content/45-movers-and-packers-in-dubai-silicon-oasis.md. */
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-silicon-oasis#webpage",
      "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-silicon-oasis",
      "name": "Movers and Packers in Dubai Silicon Oasis | Homes & Offices",
      "description": "Movers in Dubai Silicon Oasis for apartments, Cedre villas and free zone offices. Weekend office moves, IT packing, fixed price. Call +971 52 484 8007.",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/#website"
      },
      "publisher": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "inLanguage": "en-AE",
      "primaryImageOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-silicon-oasis#primaryimage"
      },
      "breadcrumb": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-silicon-oasis#breadcrumb"
      },
      "about": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-silicon-oasis#service"
      },
      "mainEntity": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-silicon-oasis#service"
      }
    },
    {
      "@type": "ImageObject",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-silicon-oasis#primaryimage",
      "url": "https://noblemoversandpackersdubai.ae/images/movers-in-dubai-silicon-oasis-dso.webp",
      "contentUrl": "https://noblemoversandpackersdubai.ae/images/movers-in-dubai-silicon-oasis-dso.webp",
      "caption": "Noble Movers and Packers crew loading a 3-ton truck outside an apartment building in Dubai Silicon Oasis"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-silicon-oasis#breadcrumb",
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
          "name": "Areas We Serve",
          "item": "https://noblemoversandpackersdubai.ae/areas-we-serve"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Movers and Packers in Dubai Silicon Oasis",
          "item": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-silicon-oasis"
        }
      ]
    },
    {
      "@type": "Service",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-silicon-oasis#service",
      "name": "Movers and Packers in Dubai Silicon Oasis",
      "serviceType": "Moving and Packing Services",
      "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-silicon-oasis",
      "provider": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Dubai Silicon Oasis (DSO)",
        "containedInPlace": {
          "@type": "City",
          "name": "Dubai",
          "containedInPlace": {
            "@type": "Country",
            "name": "United Arab Emirates"
          }
        }
      },
      "description": "Movers in Dubai Silicon Oasis for apartments, Cedre villas and free zone offices. Weekend office moves, IT packing, fixed price. Call +971 52 484 8007.",
      "mainEntityOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-silicon-oasis#webpage"
      },
      "image": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-silicon-oasis#primaryimage"
      },
      "offers": {
        "@type": "Offer",
        "priceCurrency": "AED",
        "price": "550",
        "priceSpecification": {
          "@type": "PriceSpecification",
          "minPrice": 550,
          "priceCurrency": "AED",
          "valueAddedTaxIncluded": false
        },
        "description": "Studio apartment move from AED 550; 1-bedroom from AED 800; 2-bedroom from AED 1,350; 3-bedroom from AED 1,550. Villas and offices priced after a free survey.",
        "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-silicon-oasis",
        "seller": {
          "@id": "https://noblemoversandpackersdubai.ae/#organization"
        }
      },
      "hoursAvailable": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "opens": "00:00",
        "closes": "23:59"
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-silicon-oasis#faq",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-silicon-oasis#webpage"
      },
      "mainEntity": [
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-silicon-oasis#question-1",
          "name": "Can you move our office over a weekend?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We move offices at weekends and overnight, where your building allows it."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-silicon-oasis#question-2",
          "name": "Do Cedre Villas need a gate pass for movers?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Your move has to be approved by the community, and security needs the truck and crew details. We send these to you in time for your application."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-silicon-oasis#question-3",
          "name": "Will my DSO building ask for a deposit?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Some do, as a refundable guarantee against damage to the lift or corridors. Ask your building management when you apply for the move."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-silicon-oasis#question-4",
          "name": "Does moving our office out of DSO need a new licence?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "That depends on your company's licence and is a question for the Dubai Silicon Oasis Authority or your adviser. We take care of the physical move."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-silicon-oasis#question-5",
          "name": "How much does a 2 bedroom apartment move in DSO cost?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "From AED 1,350, including packing materials, crew, truck, dismantling and reassembly."
          }
        }
      ]
    }
  ]
};

export default function MoversAndPackersInDubaiSiliconOasisPage() {
  return (
    <>
<JsonLd data={schema} />
<Hero
title={<>Movers <span className="text-primary">in Dubai Silicon Oasis (DSO)</span></>}
media={<SiteImage file="movers-in-dubai-silicon-oasis-dso.webp" alt="Noble Movers and Packers crew loading a 3-ton truck outside an apartment building in Dubai Silicon Oasis" ratio="3/2" sizes="(min-width: 1024px) 560px, 100vw" eager />}
actions={<>
<Button action="whatsapp" size="md">Get a Free Moving Quote</Button>
<Button action="call" size="md" variant="dark">Call Now</Button>
</>}
>
<p>Noble Movers and Packers moves apartments, villas and offices in Dubai Silicon Oasis, the free zone and residential community at the junction of Sheikh Mohammed Bin Zayed Road (E311) and Al Ain Road (E66). DSO is run by its own authority, and every building and villa cluster inside it sets its own move rules. We plan apartment, villa and office moves separately, because each one needs different paperwork and timing.</p>
<p>Licensed by Dubai Municipality with cargo and transit insurance on every relocation, Noble brings a track record of 2,500+ moves since 2018 and a 4.9 rating from more than 700 reviews to DSO homes and offices.</p>
</Hero>
<TrustBarMarquee />
<SplitRow id="dubai-silicon-oasis-at-a-glance-for-movers" heading="Dubai Silicon Oasis at a glance for movers">
<TableBox label="Dubai Silicon Oasis at a glance for movers">
<table>
<thead><tr><th scope="col">What you need to know</th><th scope="col">Dubai Silicon Oasis</th></tr></thead>
<tbody>
<tr><th scope="row">Area authority</th><td>Dubai Silicon Oasis Authority (DSOA), part of the Dubai Integrated Economic Zones Authority (DIEZ)</td></tr>
<tr><th scope="row">Homes</th><td>Apartment buildings, plus villa communities such as Cedre Villas</td></tr>
<tr><th scope="row">Business premises</th><td>Free zone offices and tech buildings</td></tr>
<tr><th scope="row">Who approves a move</th><td>Your building or community management</td></tr>
<tr><th scope="row">Main roads</th><td>E311, E66, with Academic City and International City next door</td></tr>
<tr><th scope="row">Our trucks</th><td>Closed 3-ton trucks</td></tr>
</tbody>
</table>
</TableBox>
</SplitRow>
<Band id="which-move-are-you-planning-in-dso" tone="neutral" heading="Which move are you planning in DSO?">
<CardGrid cols={3}>
<Card heading="Apartment movers in Silicon Oasis" tone="white" icon={Building2}>
<p>Most residents live in apartment buildings. These moves depend on the building&apos;s move form, a booked service lift and the loading point. Our crew packs, wraps, dismantles and rebuilds, at fixed prices for studios to three bedrooms.</p>
</Card>
<Card heading="Villa movers in Cedre Villas and other DSO communities" tone="white" icon={House}>
<p>DSO&apos;s villa communities are gated. Security admits a moving truck when the resident&apos;s move is approved and the truck and crew details have been passed on. Villas are priced after a free survey.</p>
</Card>
<Card heading="Office movers in Dubai Silicon Oasis" tone="white" icon={Briefcase}>
<p>DSO has a large number of small and mid-sized companies in free zone buildings. Office moves here are planned around your working week. We usually move offices in the evening, overnight or at the weekend, so your team loses as little working time as possible.</p>
</Card>
</CardGrid>
</Band>
<Band id="free-zone-office-relocation-in-dso" heading="Free zone office relocation in DSO" intro={<>
<p>An office move inside DSO, or out of it, has two parts. The physical move is ours: workstations, computers, files, furniture and equipment. The administrative side, such as licence address changes, lease changes and any free zone approvals, belongs to your company and the authority. Check those with the Dubai Silicon Oasis Authority or your business adviser before you sign a new lease.</p>
<p>For the physical move we:</p>
<ul>
<li>survey the office in person or by video and list every desk, screen and cabinet,</li>
<li>label each item and its cables to a desk number on your new floor plan,</li>
<li>pack computers, monitors, printers and small servers in padded cartons,</li>
<li>dismantle and rebuild desks, meeting tables and shelving,</li>
<li>book loading times and lift use with both buildings&apos; management through you.</li>
</ul>
<p>See our <Link href="/office-movers-in-dubai" className="link">office movers in Dubai</Link> page for more detail.</p>
</>} />
<SplitRow id="what-you-provide-and-what-noble-provides-in-dso" tone="neutral" heading="What you provide and what Noble provides in DSO">
<TableBox label="What you provide and what Noble provides in DSO">
<table>
<thead><tr><th scope="col">You provide</th><th scope="col">Noble provides</th></tr></thead>
<tbody>
<tr><th scope="row">Building or community move form, submitted by you</th><td>Trade licence copy for your application</td></tr>
<tr><th scope="row">Emirates ID, and Ejari or title deed (homes)</th><td>Truck plate number and crew names</td></tr>
<tr><th scope="row">Company trade licence and tenancy contract (offices)</th><td>Arrival time matched to your approved slot</td></tr>
<tr><th scope="row">Lift booking and any deposit the building asks for</th><td>Floor, lift and corridor protection</td></tr>
</tbody>
</table>
</TableBox>
<Prose>
<p>Noble does not apply for permits on your behalf. Our <Link href="/blog/building-noc-and-moving-permit-guide" className="link">building NOC and moving permit guide</Link> explains the general process.</p>
</Prose>
<CtaBar><strong>Tell us if it is an apartment, villa or office, plus the address and date.</strong> Call <a href="tel:+971524848007" className="link">+971 52 484 8007</a>, <a href="https://wa.me/971524848007?text=Hi%20Noble%20Movers%2C%20I%20need%20a%20moving%20quote." className="link">WhatsApp us</a> or email <a href="mailto:noblemoversandpackers@gmail.com" className="link">noblemoversandpackers@gmail.com</a>. We answer 24 hours a day.</CtaBar>
</SplitRow>
<PriceBand id="how-much-does-a-move-in-dubai-silicon-oasis-cost" heading="How much does a move in Dubai Silicon Oasis cost?"
table={<TableBox label="How much does a move in Dubai Silicon Oasis cost?" dark price>
<table>
<thead><tr><th scope="col">Apartment size</th><th scope="col" className="pr-0 text-right">Starting price</th></tr></thead>
<tbody>
<tr><th scope="row">Studio</th><td className="pr-0 text-right font-heading font-bold sm:whitespace-nowrap">from AED 550</td></tr>
<tr><th scope="row">1 bedroom</th><td className="pr-0 text-right font-heading font-bold sm:whitespace-nowrap">from AED 800</td></tr>
<tr><th scope="row">2 bedroom</th><td className="pr-0 text-right font-heading font-bold sm:whitespace-nowrap">from AED 1,350</td></tr>
<tr><th scope="row">3 bedroom</th><td className="pr-0 text-right font-heading font-bold sm:whitespace-nowrap">from AED 1,550</td></tr>
</tbody>
</table>
</TableBox>}
side={<>
<IconRow icon={CircleCheck} tone="dark">
<p>Apartment prices include packing materials, crew, truck, dismantling and reassembly. Villas and offices get a free survey and one fixed written price. In DSO, office prices depend on the number of workstations, the IT equipment to pack, and whether the move runs at night or over a weekend.</p>
</IconRow>
</>} />
<Band id="when-to-book-a-move-in-dso" heading="When to book a move in DSO" intro={<>
<p>Apartment and villa moves need a few days for the permit, so book as soon as your date is fixed. Office moves need more notice, because we survey the space and plan the floor layout first. Same-day apartment moves are possible, subject to availability and permits.</p>
</>} />
<Band id="summer-moves-in-dso" tone="neutral" heading="Summer moves in DSO" intro={<>
<p>From May to October we run residential moves early in the morning, before the heat sits on the loading bays. Office moves at night or at weekends avoid the heat altogether. The truck stays closed between loads, and electronics travel in padded cartons, loaded last and unloaded first.</p>
</>} />
<Band id="why-choose-noble-movers-in-dubai-silicon-oasis" tone="white" heading="Why Choose Noble Movers in Dubai Silicon Oasis?" intro={<>
<p>Dubai Silicon Oasis combines apartment buildings, villa communities such as Cedre Villas, and free zone offices. Noble handles the physical move and is clear about which paperwork stays with you.</p>
</>}>
<CardGrid cols={3}>
<Card heading="A Clear Split of the Paperwork" tone="neutral" icon={ClipboardCheck}>
<p>You submit the building or community move form with your Emirates ID and Ejari or title deed. We supply our trade licence copy, truck plate and crew names, and arrive inside your approved slot.</p>
</Card>
<Card heading="Free Zone Office Relocation" tone="neutral" icon={Briefcase}>
<p>Tech and free zone offices are moved after hours or at weekends where the building allows. Licence questions stay with the authority; the desks and servers are ours to move.</p>
</Card>
<Card heading="Labelled IT Packing" tone="neutral" icon={Laptop}>
<p>Computers, monitors and network equipment are packed, labelled to a floor plan and placed at the right desk on arrival.</p>
</Card>
<Card heading="Cedre Villas and Apartment Moves" tone="neutral" icon={House}>
<p>Cedre Villas need community approval and security details. Apartment buildings need a lift booking and sometimes a deposit. We plan for both.</p>
</Card>
<Card heading="Written, Fixed Pricing" tone="neutral" icon={ReceiptText}>
<p>Apartments follow fixed starting prices; villas and offices are quoted after a free survey. The price includes materials, crew, truck, dismantling and reassembly.</p>
</Card>
<Card heading="Licensed and Proven" tone="neutral" icon={BadgeCheck}>
<p>Dubai Municipality licensed, insured on every move and trusted with more than 2,500 moves since 2018. Rated 4.9 from 700+ reviews, with support 24/7.</p>
</Card>
</CardGrid>
<p className="mt-8 text-base leading-relaxed">For full checklists and pricing breakdowns across Dubai, see our <Link href="/office-movers-in-dubai" className="link">office movers in Dubai</Link> and <Link href="/apartment-movers-in-dubai" className="link">apartment movers in Dubai</Link> pages.</p>
</Band>
<ReviewsSection heading="What Dubai Silicon Oasis customers say about Noble Movers and Packers" />
<FaqAccordion heading="Frequently asked questions about movers and packers in Dubai Silicon Oasis"
footer={<>
<h3 className="text-lg sm:text-xl">Nearby areas</h3>
<div className="mt-4 flex flex-wrap gap-3">
<Button action="link" href="/movers-and-packers-in-mirdif" variant="outline" size="md">Movers in Mirdif</Button>
<Button action="link" href="/movers-and-packers-in-dubailand" variant="outline" size="md">Movers in Dubailand</Button>
<Button action="link" href="/movers-and-packers-in-al-warqa" variant="outline" size="md">Movers in Al Warqa</Button>
<Button action="link" href="/movers-and-packers-in-nad-al-sheba" variant="outline" size="md">Movers in Nad Al Sheba</Button>
<Button action="link" href="/areas-we-serve" variant="outline" size="md">All areas we serve</Button>
</div>
</>}
>
<FaqItem question="Can you move our office over a weekend?" open>
<p>Yes. We move offices at weekends and overnight, where your building allows it.</p>
</FaqItem>
<FaqItem question="Do Cedre Villas need a gate pass for movers?">
<p>Yes. Your move has to be approved by the community, and security needs the truck and crew details. We send these to you in time for your application.</p>
</FaqItem>
<FaqItem question="Will my DSO building ask for a deposit?">
<p>Some do, as a refundable guarantee against damage to the lift or corridors. Ask your building management when you apply for the move.</p>
</FaqItem>
<FaqItem question="Does moving our office out of DSO need a new licence?">
<p>That depends on your company&apos;s licence and is a question for the Dubai Silicon Oasis Authority or your adviser. We take care of the physical move.</p>
</FaqItem>
<FaqItem question="How much does a 2 bedroom apartment move in DSO cost?">
<p>From AED 1,350, including packing materials, crew, truck, dismantling and reassembly.</p>
</FaqItem>
</FaqAccordion>
<section className="px-4 pb-14 sm:px-6 lg:pb-24"><div className="mx-auto max-w-7xl md:px-10">
<SiteImage file="dubai-silicon-oasis-office-move.webp" alt="Noble Movers and Packers crew moving desks and computers in a Dubai Silicon Oasis office" ratio="8/3" sizes="(min-width: 1280px) 1160px, 100vw" />
</div></section>
<QuoteV2
heading="Get a fixed quote for your Dubai Silicon Oasis move."
description={<>Call <a href="tel:+971524848007" className="link">+971 52 484 8007</a>, <a href="https://wa.me/971524848007?text=Hi%20Noble%20Movers%2C%20I%20need%20a%20moving%20quote." className="link">WhatsApp us</a> or email <a href="mailto:noblemoversandpackers@gmail.com" className="link">noblemoversandpackers@gmail.com</a>. We answer 24 hours a day.</>}
actions={<Button action="whatsapp" size="md">WhatsApp Us</Button>}
/>
    </>
  );
}
