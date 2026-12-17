import { Building2, CircleCheck, ClipboardCheck, FileCheck, House, ReceiptText, Route, Star, Wrench } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SiteImage } from "@/components/ui/site-image";
import { TrustBarMarquee } from "@/components/trust/trust-bar-marquee";
import { QuoteV2 } from "@/components/quote/quote-v2";
import { FaqAccordion, FaqItem } from "@/components/faq/faq-accordion";
import { Hero, Band, SplitRow, CardGrid, Card, CtaBar, TableBox, IconRow, PriceBand } from "@/components/page/blocks";
import { ReviewsSection } from "@/components/reviews/reviews-section";
import { JsonLd } from "@/components/ui/json-ld";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Movers and Packers in Majan Dubailand | Apartment Moves",
  description: "Movers and packers in Majan, Dubailand for apartments and furniture. Early lift slots, permit papers ready, 1BR from AED 800. Call +971 52 484 8007.",
  canonical: "https://noblemoversandpackersdubai.ae/movers-and-packers-in-majan",
  image: "https://noblemoversandpackersdubai.ae/images/movers-and-packers-in-majan-dubailand.webp",
  imageAlt: "Noble Movers and Packers truck outside an apartment building in Majan, Dubailand",
  type: "article",
});

/** Page JSON-LD, from section 3 of dub-content/42-movers-and-packers-in-majan.md. */
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-majan#webpage",
      "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-majan",
      "name": "Movers and Packers in Majan Dubailand | Apartment Moves",
      "description": "Movers and packers in Majan, Dubailand for apartments and furniture. Early lift slots, permit papers ready, 1BR from AED 800. Call +971 52 484 8007.",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/#website"
      },
      "publisher": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "inLanguage": "en-AE",
      "primaryImageOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-majan#primaryimage"
      },
      "breadcrumb": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-majan#breadcrumb"
      },
      "about": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-majan#service"
      },
      "mainEntity": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-majan#service"
      }
    },
    {
      "@type": "ImageObject",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-majan#primaryimage",
      "url": "https://noblemoversandpackersdubai.ae/images/movers-and-packers-in-majan-dubailand.webp",
      "contentUrl": "https://noblemoversandpackersdubai.ae/images/movers-and-packers-in-majan-dubailand.webp",
      "caption": "Noble Movers and Packers truck outside an apartment building in Majan, Dubailand"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-majan#breadcrumb",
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
          "name": "Movers and Packers in Majan",
          "item": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-majan"
        }
      ]
    },
    {
      "@type": "Service",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-majan#service",
      "name": "Movers and Packers in Majan",
      "serviceType": "Moving and Packing Services",
      "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-majan",
      "provider": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Majan, Dubailand",
        "containedInPlace": {
          "@type": "City",
          "name": "Dubai",
          "containedInPlace": {
            "@type": "Country",
            "name": "United Arab Emirates"
          }
        }
      },
      "description": "Movers and packers in Majan, Dubailand for apartments and furniture. Early lift slots, permit papers ready, 1BR from AED 800. Call +971 52 484 8007.",
      "mainEntityOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-majan#webpage"
      },
      "image": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-majan#primaryimage"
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
        "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-majan",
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
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-majan#faq",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-majan#webpage"
      },
      "mainEntity": [
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-majan#question-1",
          "name": "Who issues the move permit in Majan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Your building's management, not a single community office. Ask them for their move form and lift booking. We send our trade licence and crew details for you to attach."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-majan#question-2",
          "name": "Is Majan the same as Arjan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Both are in Dubailand and are often searched together, but they are separate districts with different buildings and rules. Our movers in Arjan page covers Arjan."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-majan#question-3",
          "name": "What time can a move start in Majan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on the building. Many allow moves from the morning until early evening. We try to book the first lift slot."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-majan#question-4",
          "name": "What does a 2 bedroom move in Majan cost?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "From AED 1,350, including packing materials, crew, truck, dismantling and reassembly."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-majan#question-5",
          "name": "Can you move only some furniture?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We move single rooms and a few heavy pieces as well as full homes."
          }
        }
      ]
    }
  ]
};

export default function MoversAndPackersInMajanPage() {
  return (
    <>
<JsonLd data={schema} />
<Hero
title={<>Movers and Packers <span className="text-primary">in Majan, Dubailand</span></>}
media={<SiteImage file="movers-and-packers-in-majan-dubailand.webp" alt="Noble Movers and Packers truck outside an apartment building in Majan, Dubailand" ratio="3/2" sizes="(min-width: 1024px) 560px, 100vw" eager />}
actions={<>
<Button action="whatsapp" size="md">Get a Free Moving Quote</Button>
<Button action="call" size="md" variant="dark">Call Now</Button>
</>}
>
<p>Noble Movers and Packers moves apartments and furniture in Majan, the residential district in Dubailand off Sheikh Mohammed Bin Zayed Road (E311), near Al Barari, Living Legends and Falcon City. Majan has no single master gate. Each building sets its own move rules, forms and lift times, so a move here is planned building by building. You get one fixed written price that includes packing materials, crew, truck, dismantling and reassembly.</p>
<p>Since 2018, our Dubai Municipality-licensed crews have handled over 2,500 relocations across the emirate, earning a 4.9 rating from 700+ reviews with cargo and transit insurance included on every Majan move.</p>
</Hero>
<TrustBarMarquee />
<SplitRow id="building-by-building-rules-in-majan" heading="Building-by-building rules in Majan" intro={<>
<p>Majan grew one plot at a time, with buildings from many different developers. That means there is no single community office for movers. The management of your building decides what you need, and the management at your new address may ask for something different.</p>
<p>Along the Sheikh Mohammed Bin Zayed Road (E311) corridor, established mid-rise towers such as Madison Residency and Sherena Residence sit beside newer apartment blocks with very different loading layouts. Some buildings route our closed 3-ton trucks into a ground-level loading bay right beside the service corridor, while others restrict commercial vehicles to street-side bays because basement parking ramps have tight height clearance. Confirming your building name early lets us plan trolley routes and crew numbers before moving day.</p>
<p>Most moves in Majan are studio, one-bedroom and two-bedroom flats where booking the dedicated service lift is the main bottleneck. Securing an early-morning lift slot avoids competing with deliveries and maintenance teams, keeps corridors clear, and lets our crew dismantle wardrobes, load boxes and finish well within your building&apos;s permitted moving hours.</p>
</>}>
<ul role="list" className="grid grid-cols-1 gap-4">
<IconRow heading="What most Majan buildings ask for" icon={Building2} tone="neutral">
<ul>
<li>A move-in or move-out form, or an NOC from the landlord or developer.</li>
<li>Emirates ID, and Ejari or the title deed.</li>
<li>A service lift booking, often in a morning slot.</li>
<li>In some buildings, a refundable deposit against damage to common areas.</li>
</ul>
<p>You apply; Noble does not apply on your behalf. As soon as you book, we send our trade licence copy, and the truck plate and crew names follow in time for the form.</p>
</IconRow>
<IconRow heading="Early lift slots" icon={Building2} tone="neutral">
<p>Many Majan buildings have one service lift for the whole tower. The early slot, often from 7 or 8 in the morning, is the quietest. We try to book our crews for that window where your building allows it, because the lift is free and the street is clear for the truck.</p>
</IconRow>
</ul>
</SplitRow>
<SplitRow id="majan-at-a-glance-for-movers" tone="neutral" heading="Majan at a glance for movers">
<TableBox label="Majan at a glance for movers">
<table>
<thead><tr><th scope="col">What you need to know</th><th scope="col">Majan</th></tr></thead>
<tbody>
<tr><th scope="row">Homes</th><td>Studios to 3 bedroom apartments in low and mid-rise buildings</td></tr>
<tr><th scope="row">Who manages access</th><td>Each building&apos;s management</td></tr>
<tr><th scope="row">Neighbours</th><td>Al Barari, Living Legends, Falcon City, Liwan</td></tr>
<tr><th scope="row">Main road</th><td>Sheikh Mohammed Bin Zayed Road (E311)</td></tr>
<tr><th scope="row">Our trucks</th><td>Closed 3-ton trucks</td></tr>
<tr><th scope="row">Is Majan the same as Arjan?</th><td>No. Both are in Dubailand and often searched together, but they are separate districts on different sides of the E311</td></tr>
</tbody>
</table>
</TableBox>
</SplitRow>
<PriceBand id="how-much-does-a-move-in-majan-cost" heading="How much does a move in Majan cost?"
table={<TableBox label="How much does a move in Majan cost?" dark price>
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
<p>These prices include packing materials, crew, truck, dismantling and reassembly. The final figure for a Majan flat depends on floor height and lift access, how much heavy furniture you have, and how far you are moving. We write it down before the move, and it does not change on the day for anything we already saw.</p>
</IconRow>
<IconRow icon={ClipboardCheck} tone="dark">
<p>If you are comparing cheap movers in Majan, check what each quote includes. A low price that leaves out boxes, wrapping or reassembly, or a crew without a trade licence that the building turns away at the door, costs more in the end.</p>
</IconRow>
</>}
cta={<CtaBar><strong>Send us your Majan building name, floor and move date.</strong> Call <a href="tel:+971524848007" className="link">+971 52 484 8007</a>, <a href="https://wa.me/971524848007?text=Hi%20Noble%20Movers%2C%20I%20need%20a%20moving%20quote." className="link">WhatsApp us</a> or email <a href="mailto:noblemoversandpackers@gmail.com" className="link">noblemoversandpackers@gmail.com</a>. We answer 24 hours a day.</CtaBar>} />
<Band id="services-we-provide-in-majan" heading="Services we provide in Majan">
<CardGrid cols={2}>
<Card heading="Apartment movers in Majan" tone="neutral" icon={Building2}>
<p>Room-by-room packing, labelled boxes, wrapped furniture and full reassembly at the new address. Our <Link href="/apartment-movers-in-dubai" className="link">apartment movers in Dubai</Link> page lists every step.</p>
</Card>
<Card heading="House shifting" tone="neutral" icon={House}>
<p>Whole-home moves from Majan to anywhere in Dubai or the UAE, and moves into Majan from older parts of the city.</p>
</Card>
<Card heading="Furniture movers in Majan" tone="neutral" icon={Wrench}>
<p>Moving a few large pieces, a bedroom set or furniture between family flats. Book the building&apos;s lift before you book the crew. See our <Link href="/furniture-movers-in-dubai" className="link">furniture movers in Dubai</Link> page.</p>
</Card>
<Card heading="Setup extras" tone="neutral" icon={Wrench}>
<p>Curtain hanging, TV mounting and AC disconnection can be added to the move.</p>
</Card>
</CardGrid>
</Band>
<Band id="how-moving-day-runs-in-majan" tone="neutral" heading="How moving day runs in Majan" intro={<>
<ol>
<li>We confirm the lift slots at both buildings and share crew details with you.</li>
<li>The truck parks at the loading point and the crew pads the lift and corridor.</li>
<li>Boxes go down first, then furniture.</li>
<li>At the new address, beds and wardrobes are rebuilt first.</li>
<li>We remove the packing waste and check each room with you.</li>
</ol>
</>} />
<Band id="summer-moves-in-majan" heading="Summer moves in Majan" intro={<>
<p>From May to October we aim for the first lift slot of the day in Majan. It is the coolest hour and the lift is free, so the truck spends less time standing in the sun. Between runs the truck stays closed. Electronics, medicines, cosmetics and candles go on the truck last and come off first.</p>
</>} />
<Band id="why-choose-noble-movers-in-majan" tone="neutral" heading="Why Choose Noble Movers in Majan?" intro={<>
<p>Majan&apos;s apartment buildings each set their own move rules, from forms and lift hours to deposits. Noble plans every Majan move around the building you are leaving and the one you are moving into.</p>
</>}>
<CardGrid cols={3}>
<Card heading="We Ask About Your Building First" tone="white" icon={ClipboardCheck}>
<p>Lift size, loading point, allowed hours and deposits differ from one Majan building to the next. We cover them on the first call, so nothing catches you out on the day.</p>
</Card>
<Card heading="Licence and Crew Details on Time" tone="white" icon={FileCheck}>
<p>You apply for the building&apos;s move form. We send our trade licence copy as soon as you book, and the truck plate and crew names in time for your application.</p>
</Card>
<Card heading="Low and Mid-Rise Apartment Moves" tone="white" icon={Building2}>
<p>Studios to three bedrooms make up most Majan moves. Furniture is taken apart to fit the lift, wrapped, and rebuilt in your new home.</p>
</Card>
<Card heading="Right Beside the E311" tone="white" icon={Route}>
<p>Majan sits off Sheikh Mohammed Bin Zayed Road, next to Al Barari and Living Legends, which keeps travel short for moves to Arjan, Dubai Hills or Motor City.</p>
</Card>
<Card heading="Fixed and All-Inclusive" tone="white" icon={ReceiptText}>
<p>Our apartment prices are fixed and include packing materials, crew, a closed 3-ton truck, dismantling and reassembly. There is no separate charge for the lift.</p>
</Card>
<Card heading="4.9★ From 700+ Customers" tone="white" icon={Star}>
<p>Since 2018 we have completed over 2,500 moves. Each one is carried out under our Dubai Municipality licence, covered by cargo and transit insurance and backed by 24/7 support.</p>
</Card>
</CardGrid>
<p className="mt-8 text-base leading-relaxed">Moving elsewhere in the district or comparing transparent flat-rate options? Visit our <Link href="/movers-and-packers-in-dubailand" className="link">movers and packers in Dubailand</Link>, <Link href="/apartment-movers-in-dubai" className="link">apartment movers in Dubai</Link> and <Link href="/affordable-movers-in-dubai" className="link">affordable movers in Dubai</Link> pages.</p>
</Band>
<ReviewsSection heading="What Majan customers say about Noble Movers and Packers" />
<FaqAccordion heading="Frequently asked questions about movers and packers in Majan"
footer={<>
<h3 className="text-lg sm:text-xl">Nearby areas</h3>
<div className="mt-4 flex flex-wrap gap-3">
<Button action="link" href="/movers-and-packers-in-arjan" variant="outline" size="md">Movers in Arjan</Button>
<Button action="link" href="/movers-and-packers-in-al-barari" variant="outline" size="md">Movers in Al Barari</Button>
<Button action="link" href="/movers-and-packers-in-dubailand" variant="outline" size="md">Movers in Dubailand</Button>
<Button action="link" href="/movers-and-packers-in-dubai-silicon-oasis" variant="outline" size="md">Movers in Dubai Silicon Oasis</Button>
<Button action="link" href="/areas-we-serve" variant="outline" size="md">All areas we serve</Button>
</div>
</>}
>
<FaqItem question="Who issues the move permit in Majan?" open>
<p>Your building&apos;s management, not a single community office. Ask them for their move form and lift booking. We send our trade licence and crew details for you to attach.</p>
</FaqItem>
<FaqItem question="Is Majan the same as Arjan?">
<p>No. Both are in Dubailand and are often searched together, but they are separate districts with different buildings and rules. Our <Link href="/movers-and-packers-in-arjan" className="link">movers in Arjan</Link> page covers Arjan.</p>
</FaqItem>
<FaqItem question="What time can a move start in Majan?">
<p>It depends on the building. Many allow moves from the morning until early evening. We try to book the first lift slot.</p>
</FaqItem>
<FaqItem question="What does a 2 bedroom move in Majan cost?">
<p>From AED 1,350, including packing materials, crew, truck, dismantling and reassembly.</p>
</FaqItem>
<FaqItem question="Can you move only some furniture?">
<p>Yes. We move single rooms and a few heavy pieces as well as full homes.</p>
</FaqItem>
</FaqAccordion>
<section className="px-4 pb-14 sm:px-6 lg:pb-24"><div className="mx-auto max-w-7xl md:px-10">
<SiteImage file="majan-dubai-early-morning-move.webp" alt="Noble Movers and Packers crew loading furniture in the early morning in Majan" ratio="8/3" sizes="(min-width: 1280px) 1160px, 100vw" />
</div></section>
<QuoteV2
heading="Get a fixed quote for your Majan move."
description={<>Call <a href="tel:+971524848007" className="link">+971 52 484 8007</a>, <a href="https://wa.me/971524848007?text=Hi%20Noble%20Movers%2C%20I%20need%20a%20moving%20quote." className="link">WhatsApp us</a> or email <a href="mailto:noblemoversandpackers@gmail.com" className="link">noblemoversandpackers@gmail.com</a>. We answer 24 hours a day.</>}
actions={<Button action="whatsapp" size="md">WhatsApp Us</Button>}
/>
    </>
  );
}
