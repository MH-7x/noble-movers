import { BadgeCheck, Building2, CalendarClock, CircleCheck, FileCheck, Layers, ReceiptText, Users } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SiteImage } from "@/components/ui/site-image";
import { TrustBarMarquee } from "@/components/trust/trust-bar-marquee";
import { QuoteV2 } from "@/components/quote/quote-v2";
import { FaqAccordion, FaqItem } from "@/components/faq/faq-accordion";
import { Hero, Band, SplitRow, CtaBar, TableBox, IconRow, PriceBand, CardGrid, Card } from "@/components/page/blocks";
import { ReviewsSection } from "@/components/reviews/reviews-section";
import { JsonLd } from "@/components/ui/json-ld";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Movers and Packers in Arjan | Apartments & Furniture",
  description: "Movers in Arjan for apartments and furniture. We plan around your building's permit and lift slot. 1BR from AED 800, all inclusive. Call +971 52 484 8007.",
  canonical: "https://noblemoversandpackersdubai.ae/movers-and-packers-in-arjan",
  image: "https://noblemoversandpackersdubai.ae/images/movers-in-arjan-dubailand-apartment-tower.webp",
  imageAlt: "Noble movers loading boxes from an Arjan apartment tower into a 3-ton truck",
  type: "article",
});

/** Page JSON-LD, from section 3 of dub-content/40-movers-and-packers-in-arjan.md. */
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-arjan#webpage",
      "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-arjan",
      "name": "Movers and Packers in Arjan | Apartments & Furniture",
      "description": "Movers in Arjan for apartments and furniture. We plan around your building's permit and lift slot. 1BR from AED 800, all inclusive. Call +971 52 484 8007.",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/#website"
      },
      "publisher": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "inLanguage": "en-AE",
      "primaryImageOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-arjan#primaryimage"
      },
      "breadcrumb": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-arjan#breadcrumb"
      },
      "about": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-arjan#service"
      },
      "mainEntity": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-arjan#service"
      }
    },
    {
      "@type": "ImageObject",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-arjan#primaryimage",
      "url": "https://noblemoversandpackersdubai.ae/images/movers-in-arjan-dubailand-apartment-tower.webp",
      "contentUrl": "https://noblemoversandpackersdubai.ae/images/movers-in-arjan-dubailand-apartment-tower.webp",
      "caption": "Noble movers loading boxes from an Arjan apartment tower into a 3-ton truck"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-arjan#breadcrumb",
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
          "name": "Movers and Packers in Arjan",
          "item": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-arjan"
        }
      ]
    },
    {
      "@type": "Service",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-arjan#service",
      "name": "Movers and Packers in Arjan",
      "serviceType": "Moving and Packing Services",
      "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-arjan",
      "provider": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Arjan, Dubailand",
        "containedInPlace": {
          "@type": "City",
          "name": "Dubai",
          "containedInPlace": {
            "@type": "Country",
            "name": "United Arab Emirates"
          }
        }
      },
      "description": "Movers in Arjan for apartments and furniture. We plan around your building's permit and lift slot. 1BR from AED 800, all inclusive. Call +971 52 484 8007.",
      "mainEntityOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-arjan#webpage"
      },
      "image": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-arjan#primaryimage"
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
        "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-arjan",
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
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-arjan#faq",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-arjan#webpage"
      },
      "mainEntity": [
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-arjan#question-1",
          "name": "How much does it cost to move a 1 bedroom apartment in Arjan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "From AED 800, including packing materials, crew, truck, dismantling and reassembly. High floors with a shared lift or a large amount of furniture can raise it, and we tell you before you book."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-arjan#question-2",
          "name": "Can you move just a sofa or a bed in Arjan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Small furniture moves are available. Your building will still ask you to book the service lift, so check the slot first."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-arjan#question-3",
          "name": "What documents does my Arjan building need?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usually a move form or NOC, your Emirates ID and your Ejari or title deed. Some buildings also ask for a deposit and our trade licence, which we send you."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-arjan#question-4",
          "name": "Can I move on a Friday or a Sunday?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on your building. Some allow weekend moves and some do not. We book around the slot your management gives you."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-arjan#question-5",
          "name": "Are cheap movers in Arjan worth the risk?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A low quote can leave out boxes, wrapping, reassembly or insurance, and unlicensed crews may be refused at the building. Compare what each quote includes, not just the total."
          }
        }
      ]
    }
  ]
};

export default function MoversAndPackersInArjanPage() {
  return (
    <>
<JsonLd data={schema} />
<Hero
title={<>Movers <span className="text-primary">in Arjan, Dubailand</span></>}
media={<SiteImage file="movers-in-arjan-dubailand-apartment-tower.webp" alt="Noble movers loading boxes from an Arjan apartment tower into a 3-ton truck" ratio="3/2" sizes="(min-width: 1024px) 560px, 100vw" eager />}
actions={<>
<Button action="whatsapp" size="md">Get a Free Moving Quote</Button>
<Button action="call" size="md" variant="dark">Call Now</Button>
</>}
>
<p>Noble Movers and Packers moves apartments and furniture in Arjan, the dense block of residential towers between Al Barsha South and the Miracle Garden, also listed as Arjan Dubailand or Arjan City. In Arjan, the truck is rarely the problem. The building&apos;s move permit and the service lift slot decide how the day goes, so we plan around those first and give you a fixed price that includes packing materials, crew, truck, dismantling and reassembly.</p>
<p>With more than 2,500 moves completed since 2018 and a 4.9 rating from over 700 reviews, our Dubai Municipality-licensed crew covers every Arjan apartment move with cargo and transit insurance.</p>
</Hero>
<TrustBarMarquee />
<SplitRow id="building-permits-and-service-lift-slots-in-arjan" heading="Building permits and service lift slots in Arjan" intro={<>
<p>Arjan is almost entirely apartment buildings, and many were built by different developers. Each building has its own management office, its own move form and its own rules for the service lift. Two towers on the same street can ask for different documents and allow different hours.</p>
</>}>
<ul role="list" className="grid grid-cols-1 gap-4">
<IconRow heading="What your building usually asks for" icon={Building2} tone="neutral">
<ul>
<li>A move-in or move-out form or NOC, submitted by you as tenant or owner.</li>
<li>Emirates ID, and Ejari or the title deed.</li>
<li>Sometimes a refundable deposit against damage to the lift or corridors.</li>
<li>A booked service lift slot, often in the morning.</li>
</ul>
<p>Noble does not apply for the permit. We send you our trade licence copy as soon as you book, and the truck plate and crew names in time for the building&apos;s form.</p>
</IconRow>
<IconRow heading="Why the lift slot matters more than the truck" icon={Building2} tone="neutral">
<p>A one-bedroom in a building with a free service lift can be loaded in a morning. The same flat in a tower where the lift is shared with deliveries and other move-outs can take much longer, because every trip waits. When you book, tell us your floor, whether the building has a dedicated service lift, and your slot time. We size the crew so the lift is never standing empty.</p>
</IconRow>
</ul>
</SplitRow>
<SplitRow id="arjan-at-a-glance-for-movers" tone="neutral" heading="Arjan at a glance for movers">
<TableBox label="Arjan at a glance for movers">
<table>
<thead><tr><th scope="col">What you need to know</th><th scope="col">Arjan</th></tr></thead>
<tbody>
<tr><th scope="row">Homes</th><td>Studios to 3 bedroom apartments in mid and high-rise towers, some townhouses at the edges</td></tr>
<tr><th scope="row">Who manages access</th><td>Each building&apos;s own management</td></tr>
<tr><th scope="row">Permit</th><td>Building move form or NOC, applied for by the resident</td></tr>
<tr><th scope="row">Busy times</th><td>Month-end and the first days of the month, when leases turn over</td></tr>
<tr><th scope="row">Main roads</th><td>Umm Suqeim Street, Hessa Street, Sheikh Mohammed Bin Zayed Road (E311)</td></tr>
<tr><th scope="row">Our trucks</th><td>Closed 3-ton trucks</td></tr>
</tbody>
</table>
</TableBox>
</SplitRow>
<PriceBand id="affordable-movers-in-arjan-what-the-fixed-price-" heading="Affordable movers in Arjan: what the fixed price covers"
intro={<>
<p>People searching for cheap movers in Arjan usually want one thing: a price that does not grow on the day. Our starting prices include packing materials, crew, truck, dismantling and reassembly.</p>
</>}
table={<TableBox label="Affordable movers in Arjan: what the fixed price covers" dark price>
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
<p>What can raise the quote for an Arjan flat is a high floor with a shared lift, a long walk from the loading point to the lift lobby, or a lot of heavy furniture. We ask about these on the first call and put the final figure in writing. If a quote from another company looks much lower, check whether boxes, wrapping and reassembly are included, and whether the company is licensed and insured.</p>
</IconRow>
</>}
cta={<CtaBar><strong>Send us your building name, floor and move date.</strong> Call <a href="tel:+971524848007" className="link">+971 52 484 8007</a>, <a href="https://wa.me/971524848007?text=Hi%20Noble%20Movers%2C%20I%20need%20a%20moving%20quote." className="link">WhatsApp us</a> or email <a href="mailto:noblemoversandpackers@gmail.com" className="link">noblemoversandpackers@gmail.com</a>. We answer 24 hours a day.</CtaBar>} />
<Band id="apartment-movers-in-arjan" heading="Apartment movers in Arjan" intro={<>
<p>We pack each room in labelled boxes, wrap sofas and mattresses, dismantle beds and wardrobes, and carry through the corridors with protection on the lift walls where the building asks for it. At your new home we rebuild furniture and place it room by room. For a full list of what an apartment move includes, see our <Link href="/apartment-movers-in-dubai" className="link">apartment movers in Dubai</Link> page.</p>
</>} />
<Band id="furniture-movers-in-arjan-single-items-and-small" tone="neutral" heading="Furniture movers in Arjan: single items and small moves" intro={<>
<p>Not every move is a full flat. We also handle single-item and few-item moves: a sofa set to a new building, a bedroom to a family member&apos;s flat, or furniture you have sold or bought. A small move still needs the building&apos;s permission to use the service lift, so book the slot before you book us. Our <Link href="/furniture-movers-in-dubai" className="link">furniture movers in Dubai</Link> handle dismantling, padding and reassembly.</p>
</>} />
<Band id="house-shifting-from-arjan-to-other-areas" heading="House shifting from Arjan to other areas" intro={<>
<p>Many Arjan residents move on to JVC, Al Barsha South, Dubai Hills or a villa in Dubailand. Moves from one tower to another need two sets of approvals: a move-out from the old building and a move-in at the new one. We match the timings so the truck does not wait outside a building that has not opened its lift yet.</p>
</>} />
<Band id="how-moving-day-runs-in-an-arjan-tower" tone="neutral" heading="How moving day runs in an Arjan tower" intro={<>
<ol>
<li>We confirm your move-out and move-in slots and send the crew details to you.</li>
<li>The truck parks at the building&apos;s loading point, and the crew protects the lift and corridor.</li>
<li>Boxes go down first, then furniture, so the heaviest items travel when the lift is clear.</li>
<li>At the new building the order is reversed, and beds go up first so you can sleep there that night.</li>
<li>We rebuild furniture and take away packing waste.</li>
</ol>
<p>Our guide on <Link href="/blog/how-to-prepare-for-an-apartment-move" className="link">how to prepare for an apartment move</Link> lists what to do in the week before.</p>
</>} />
<Band id="summer-moves-in-arjan" heading="Summer moves in Arjan" intro={<>
<p>Between May and October the risk in Arjan is waiting time, not distance. A truck parked in the sun while the crew waits for the lift gets hot quickly. We book early-morning slots where buildings allow them, keep the truck closed between lift runs, and carry electronics, candles, cosmetics and medicines last on and first off.</p>
</>} />
<Band id="why-choose-noble-movers-in-arjan" tone="neutral" heading="Why Choose Noble Movers in Arjan?" intro={<>
<p>Arjan is a tower district in Dubailand, so a move here is shaped by the building: its move form, its service lift and its loading bay. Here is why Arjan tenants and owners book Noble.</p>
</>}>
<CardGrid cols={3}>
<Card heading="Crews Sized to Your Service Lift" tone="white" icon={Users}>
<p>A slow lift with a short booking slot needs a different team from a fast one. We ask about your building on the first call and send enough people to finish inside your slot.</p>
</Card>
<Card heading="Paperwork for Your Building's NOC" tone="white" icon={FileCheck}>
<p>You apply for the move form or NOC with your building management. Our trade licence copy reaches you when you book, followed by the truck plate and crew names.</p>
</Card>
<Card heading="Month-End Moves Booked Ahead" tone="white" icon={CalendarClock}>
<p>Leases in Arjan turn over at the end of the month and lift slots fill quickly, so early booking helps. Same-day moves are possible, subject to availability and permits.</p>
</Card>
<Card heading="Apartment Prices That Stay Fixed" tone="white" icon={ReceiptText}>
<p>Apartment moves follow our fixed starting prices, with packing materials, crew, truck, dismantling and reassembly included. The figure you agree is the figure you pay.</p>
</Card>
<Card heading="Lifts and Corridors Padded" tone="white" icon={Layers}>
<p>Lift walls, corridor corners and floors are covered before loading starts. That keeps building management happy and helps protect any damage deposit you have paid.</p>
</Card>
<Card heading="Licensed, Insured, Answering 24/7" tone="white" icon={BadgeCheck}>
<p>Noble holds a Dubai Municipality licence, insures every move for cargo and transit, and is rated 4.9 from 700+ reviews. Our team has handled 2,500+ moves since 2018 and answers day and night.</p>
</Card>
</CardGrid>
<p className="mt-8 text-base leading-relaxed">Moving elsewhere in the district or comparing options? See our <Link href="/movers-and-packers-in-dubailand" className="link">movers and packers in Dubailand</Link>, <Link href="/apartment-movers-in-dubai" className="link">apartment movers in Dubai</Link> and <Link href="/affordable-movers-in-dubai" className="link">affordable movers in Dubai</Link> pages.</p>
</Band>
<ReviewsSection heading="What Arjan customers say about Noble Movers and Packers" />
<FaqAccordion heading="Frequently asked questions about movers and packers in Arjan"
footer={<>
<h3 className="text-lg sm:text-xl">Nearby areas</h3>
<div className="mt-4 flex flex-wrap gap-3">
<Button action="link" href="/movers-and-packers-in-majan" variant="outline" size="md">Movers in Majan</Button>
<Button action="link" href="/movers-and-packers-in-jvc" variant="outline" size="md">Movers in JVC</Button>
<Button action="link" href="/movers-and-packers-in-al-barsha" variant="outline" size="md">Movers in Al Barsha</Button>
<Button action="link" href="/movers-and-packers-in-dubailand" variant="outline" size="md">Movers in Dubailand</Button>
<Button action="link" href="/areas-we-serve" variant="outline" size="md">All areas we serve</Button>
</div>
</>}
>
<FaqItem question="How much does it cost to move a 1 bedroom apartment in Arjan?" open>
<p>From AED 800, including packing materials, crew, truck, dismantling and reassembly. High floors with a shared lift or a large amount of furniture can raise it, and we tell you before you book.</p>
</FaqItem>
<FaqItem question="Can you move just a sofa or a bed in Arjan?">
<p>Yes. Small furniture moves are available. Your building will still ask you to book the service lift, so check the slot first.</p>
</FaqItem>
<FaqItem question="What documents does my Arjan building need?">
<p>Usually a move form or NOC, your Emirates ID and your Ejari or title deed. Some buildings also ask for a deposit and our trade licence, which we send you.</p>
</FaqItem>
<FaqItem question="Can I move on a Friday or a Sunday?">
<p>It depends on your building. Some allow weekend moves and some do not. We book around the slot your management gives you.</p>
</FaqItem>
<FaqItem question="Are cheap movers in Arjan worth the risk?">
<p>A low quote can leave out boxes, wrapping, reassembly or insurance, and unlicensed crews may be refused at the building. Compare what each quote includes, not just the total.</p>
</FaqItem>
</FaqAccordion>
<section className="px-4 pb-14 sm:px-6 lg:pb-24"><div className="mx-auto max-w-7xl md:px-10">
<SiteImage file="arjan-dubai-service-lift-move.webp" alt="Noble Movers and Packers crew using a padded service lift in an Arjan building" ratio="8/3" sizes="(min-width: 1280px) 1160px, 100vw" />
</div></section>
<QuoteV2
heading="Get a fixed quote for your Arjan move."
description={<>Call <a href="tel:+971524848007" className="link">+971 52 484 8007</a>, <a href="https://wa.me/971524848007?text=Hi%20Noble%20Movers%2C%20I%20need%20a%20moving%20quote." className="link">WhatsApp us</a> or email <a href="mailto:noblemoversandpackers@gmail.com" className="link">noblemoversandpackers@gmail.com</a>. We answer 24 hours a day.</>}
actions={<Button action="whatsapp" size="md">WhatsApp Us</Button>}
/>
    </>
  );
}
