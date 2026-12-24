import { Building2, CircleCheck, ClipboardCheck, FileCheck, House, ReceiptText, Route, Star, Users, Wrench } from "lucide-react";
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
  title: "Movers and Packers in Al Furjan | Villas & Apartments",
  description: "Movers in Al Furjan for villas, townhouses and apartments. Same-day and urgent moves subject to availability and permits. Call +971 52 484 8007.",
  canonical: "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-furjan",
  image: "https://noblemoversandpackersdubai.ae/images/movers-in-al-furjan-villa-move.webp",
  imageAlt: "Noble Movers and Packers crew loading a 3-ton truck outside an Al Furjan villa",
  type: "article",
});

/** Page JSON-LD, from section 3 of dub-content/41-movers-and-packers-in-al-furjan.md. */
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-furjan#webpage",
      "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-furjan",
      "name": "Movers and Packers in Al Furjan | Villas & Apartments",
      "description": "Movers in Al Furjan for villas, townhouses and apartments. Same-day and urgent moves subject to availability and permits. Call +971 52 484 8007.",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/#website"
      },
      "publisher": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "inLanguage": "en-AE",
      "primaryImageOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-furjan#primaryimage"
      },
      "breadcrumb": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-furjan#breadcrumb"
      },
      "about": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-furjan#service"
      },
      "mainEntity": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-furjan#service"
      }
    },
    {
      "@type": "ImageObject",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-furjan#primaryimage",
      "url": "https://noblemoversandpackersdubai.ae/images/movers-in-al-furjan-villa-move.webp",
      "contentUrl": "https://noblemoversandpackersdubai.ae/images/movers-in-al-furjan-villa-move.webp",
      "caption": "Noble Movers and Packers crew loading a 3-ton truck outside an Al Furjan villa"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-furjan#breadcrumb",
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
          "name": "Movers and Packers in Al Furjan",
          "item": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-furjan"
        }
      ]
    },
    {
      "@type": "Service",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-furjan#service",
      "name": "Movers and Packers in Al Furjan",
      "serviceType": "Moving and Packing Services",
      "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-furjan",
      "provider": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Al Furjan",
        "containedInPlace": {
          "@type": "City",
          "name": "Dubai",
          "containedInPlace": {
            "@type": "Country",
            "name": "United Arab Emirates"
          }
        }
      },
      "description": "Movers in Al Furjan for villas, townhouses and apartments. Same-day and urgent moves subject to availability and permits. Call +971 52 484 8007.",
      "mainEntityOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-furjan#webpage"
      },
      "image": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-furjan#primaryimage"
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
        "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-furjan",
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
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-furjan#faq",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-furjan#webpage"
      },
      "mainEntity": [
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-furjan#question-1",
          "name": "Can you move me today if my Nakheel permit is still pending?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not into a gated villa area or a building that needs the permit. Once the permit is approved, we can often move the same day, subject to availability and permits."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-furjan#question-2",
          "name": "How do I get the Nakheel move permit for Al Furjan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Apply through the My Nakheel app or Nakheel's website at least 24 hours ahead. Attach your ID, Ejari or title deed and our trade licence, which we send you."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-furjan#question-3",
          "name": "How long does a 4 bedroom villa move in Al Furjan take?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on how much you own and how far you are going. We give you an expected finish time with the quote, after the survey."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-furjan#question-4",
          "name": "Where does the truck park at the apartment buildings?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "At the building's loading point or the nearest legal space. We arrive early because the spaces fill up in the morning."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-furjan#question-5",
          "name": "How much do movers in Al Furjan charge?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Apartments start from AED 550 for a studio and AED 800 for one bedroom. Villas are priced after a free survey, with one fixed written price."
          }
        }
      ]
    }
  ]
};

export default function MoversAndPackersInAlFurjanPage() {
  return (
    <>
<JsonLd data={schema} />
<Hero
title={<>Movers <span className="text-primary">in Al Furjan: Villas, Townhouses and Apartments</span></>}
media={<SiteImage file="movers-in-al-furjan-villa-move.webp" alt="Noble Movers and Packers crew loading a 3-ton truck outside an Al Furjan villa" ratio="3/2" sizes="(min-width: 1024px) 560px, 100vw" eager />}
actions={<>
<Button action="whatsapp" size="md">Get a Free Moving Quote</Button>
<Button action="call" size="md" variant="dark">Call Now</Button>
</>}
>
<p>Noble Movers and Packers moves villas, townhouses and apartments in Al Furjan, the Nakheel community between Discovery Gardens, Jebel Ali and Ibn Battuta. Al Furjan has two quite different kinds of move. On the villa side, the job is about size, garden furniture and the community permit. Around the metro stations it is about apartment buildings, lift slots and parking. We plan for the one you have and give you one fixed written price.</p>
<p>Operating in Dubai since 2018 with a Dubai Municipality licence, Noble brings more than 2,500 completed moves, a 4.9 rating across 700+ reviews, and cargo and transit insurance to every Al Furjan home.</p>
</Hero>
<TrustBarMarquee />
<SplitRow id="al-furjan-at-a-glance-for-movers" heading="Al Furjan at a glance for movers">
<TableBox label="Al Furjan at a glance for movers">
<table>
<thead><tr><th scope="col">What you need to know</th><th scope="col">Al Furjan</th></tr></thead>
<tbody>
<tr><th scope="row">Homes</th><td>Townhouses and villas, plus apartment buildings near Al Furjan and Discovery Gardens metro stations</td></tr>
<tr><th scope="row">Master developer</th><td>Nakheel</td></tr>
<tr><th scope="row">Permit</th><td>Nakheel move-in or move-out permit, applied for by the resident through the My Nakheel app or website, plus the building&apos;s own form for apartments</td></tr>
<tr><th scope="row">Lead time</th><td>Nakheel asks for applications at least 24 hours before the move (check the current rule when you apply)</td></tr>
<tr><th scope="row">What Noble sends</th><td>Trade licence copy, truck plate, crew names</td></tr>
<tr><th scope="row">Main roads</th><td>Sheikh Zayed Road, Sheikh Mohammed Bin Zayed Road (E311), Al Asayel Street</td></tr>
<tr><th scope="row">Our trucks</th><td>Closed 3-ton trucks</td></tr>
</tbody>
</table>
</TableBox>
</SplitRow>
<SplitRow id="which-kind-of-al-furjan-move-are-you-planning" tone="neutral" heading="Which kind of Al Furjan move are you planning?">
<ul role="list" className="grid grid-cols-1 gap-4">
<IconRow heading="Villa and townhouse moves" icon={House} tone="white">
<p>Al Furjan&apos;s villas and townhouses have three to five bedrooms, a maid&apos;s room and a garden. Most of the work is upstairs: beds and wardrobes that must come apart for the staircase, then rebuilding them in the right rooms. Garden sets, planters and children&apos;s play equipment are wrapped and loaded separately. Villas are quoted after a free survey, in person or by video.</p>
</IconRow>
<IconRow heading="Apartment moves near the metro" icon={Building2} tone="white">
<p>The apartment buildings around the metro stations work like any Dubai block. You book the service lift, the building issues a move form, and the truck uses the loading point. Parking near these buildings fills up in the morning, so we arrive early to take the loading spot.</p>
</IconRow>
</ul>
</SplitRow>
<SplitRow id="how-the-nakheel-move-permit-works" heading="How the Nakheel move permit works" intro={<>
<p>Al Furjan is a Nakheel community. The resident applies for the move permit through the My Nakheel app or Nakheel&apos;s website. Noble does not apply for you, but the application asks for your moving company&apos;s details, and we send them in time for your application.</p>
</>}>
<ul role="list" className="grid grid-cols-1 gap-4">
<IconRow heading="What you arrange" icon={Users} tone="neutral">
<ul>
<li>The move-in or move-out permit, at least 24 hours before the move.</li>
<li>Emirates ID, passport and visa copy for expatriates, and Ejari for tenants or the title deed for owners.</li>
<li>For move-ins, the community, building or villa number, and the recent DEWA bill the application asks for.</li>
<li>For apartments, the building&apos;s own move form and lift booking.</li>
</ul>
</IconRow>
<IconRow heading="What Noble sends" icon={Users} tone="neutral">
<ul>
<li>Our trade licence copy, which Nakheel asks to see.</li>
<li>Truck plate and crew names.</li>
<li>An arrival time that matches your permit.</li>
</ul>
<p>Read our <Link href="/blog/building-noc-and-moving-permit-guide" className="link">building NOC and moving permit guide</Link> for the general Dubai process.</p>
</IconRow>
</ul>
<CtaBar><strong>Send us your Al Furjan address, home size and move date.</strong> Call <a href="tel:+971524848007" className="link">+971 52 484 8007</a>, <a href="https://wa.me/971524848007?text=Hi%20Noble%20Movers%2C%20I%20need%20a%20moving%20quote." className="link">WhatsApp us</a> or email <a href="mailto:noblemoversandpackers@gmail.com" className="link">noblemoversandpackers@gmail.com</a>. We answer 24 hours a day.</CtaBar>
</SplitRow>
<Band id="same-day-and-urgent-moves-in-al-furjan-what-is-r" tone="neutral" heading="Same-day and urgent moves in Al Furjan: what is realistic" intro={<>
<p>We take same-day and urgent moves in Al Furjan, subject to availability and permits. If you need urgent movers in Al Furjan, the permit is usually the deciding factor. The permit is usually what decides it. If your Nakheel permit and, for an apartment, your lift slot can be approved in time, we can often send a crew the same day. If the permit is still pending, the move will not get through the gate or into the lift, however fast the crew is.</p>
<p>When you call for an urgent move, have your permit status, building name and floor ready. We will tell you straight away whether today, tomorrow or the next free slot is possible.</p>
</>} />
<PriceBand id="how-much-does-a-move-in-al-furjan-cost" heading="How much does a move in Al Furjan cost?"
table={<TableBox label="How much does a move in Al Furjan cost?" dark price>
<table>
<thead><tr><th scope="col">Home size</th><th scope="col" className="pr-0 text-right">Starting price</th></tr></thead>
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
<p>Prices include packing materials, crew, truck, dismantling and reassembly. Villas and townhouses are priced after a free survey, with one fixed written price.</p>
</IconRow>
<IconRow icon={ClipboardCheck} tone="dark">
<p>In Al Furjan the main cost drivers are the number of rooms and the garden furniture in villas, floor height and lift access in apartments, and the distance to your other home.</p>
</IconRow>
</>} />
<Band id="how-moving-day-runs-in-al-furjan" heading="How moving day runs in Al Furjan" intro={<>
<ol>
<li>We confirm your permit and slot, then send the crew details the evening before.</li>
<li>The crew arrives early to secure parking at the villa or the building&apos;s loading point.</li>
<li>Floors, stair rails, door frames and lift walls are protected.</li>
<li>Rooms are packed, labelled and loaded in order.</li>
<li>At the new home we rebuild, place and check every room with you.</li>
</ol>
</>} />
<Band id="summer-moves-in-al-furjan" tone="neutral" heading="Summer moves in Al Furjan" intro={<>
<p>From May to October we schedule Al Furjan moves for the early morning. Villa moves involve long carries from garden and upstairs rooms, so finishing before midday matters for the crew and for your furniture. The truck is kept closed between loads, and heat-sensitive items such as electronics, medicines, candles and plants are loaded last and taken inside first.</p>
</>} />
<Band id="services-we-provide-in-al-furjan" heading="Services we provide in Al Furjan">
<CardGrid cols={2}>
<Card heading="Villa movers in Al Furjan" tone="neutral" icon={House}>
<p>Full villa moves with packing, dismantling and setup. See our <Link href="/villa-movers-in-dubai" className="link">villa movers in Dubai</Link> page.</p>
</Card>
<Card heading="Apartment movers in Al Furjan" tone="neutral" icon={Building2}>
<p>Fixed-price moves for studios to three-bedroom flats near the metro.</p>
</Card>
<Card heading="House shifting" tone="neutral" icon={House}>
<p>Moves within Al Furjan, to Discovery Gardens, Jumeirah Park or anywhere else in Dubai and the UAE.</p>
</Card>
<Card heading="Setup extras" tone="neutral" icon={Wrench}>
<p>Curtain hanging, TV mounting and AC disconnection and reconnection, booked with the move.</p>
</Card>
</CardGrid>
</Band>
<Band id="why-choose-noble-movers-in-al-furjan" tone="neutral" heading="Why Choose Noble Movers in Al Furjan?" intro={<>
<p>Al Furjan mixes Nakheel townhouses and villas with apartment buildings near the metro stations, and both need a Nakheel move permit. This is how Noble keeps an Al Furjan move simple.</p>
</>}>
<CardGrid cols={3}>
<Card heading="Set Up for Nakheel Permits" tone="white" icon={FileCheck}>
<p>You apply through the My Nakheel app or website, at least 24 hours ahead under the current rule. We send our licence copy, truck plate and crew names in time for that window.</p>
</Card>
<Card heading="Villas, Townhouses and Apartments" tone="white" icon={House}>
<p>Townhouse moves mean staircases and dismantled beds. Apartments near Al Furjan and Discovery Gardens stations add a building form and a lift slot. Each gets its own plan.</p>
</Card>
<Card heading="Easy Reach Between Two Highways" tone="white" icon={Route}>
<p>Al Furjan sits between Sheikh Zayed Road and the E311, so our 3-ton trucks reach it quickly from Dubai Marina, <Link href="/movers-and-packers-in-jlt" className="link">JLT</Link> or Jebel Ali. Short moves inside the community are welcome too.</p>
</Card>
<Card heading="One Written Price" tone="white" icon={ReceiptText}>
<p>Apartments follow fixed starting prices, and villas receive one figure after a free survey. Packing materials, crew, truck, dismantling and reassembly are all inside it.</p>
</Card>
<Card heading="Handyman Extras on Request" tone="white" icon={Wrench}>
<p>Curtain fitting, TV mounting and AC disconnection can be added to the booking, so the new home is usable on the first night.</p>
</Card>
<Card heading="Trusted Since 2018" tone="white" icon={Star}>
<p>2,500+ moves, a 4.9 rating from over 700 reviews, a Dubai Municipality licence and cargo and transit insurance on every job. Questions get an answer 24 hours a day.</p>
</Card>
</CardGrid>
<p className="mt-8 text-base leading-relaxed">Whether you are relocating a Nakheel townhouse or a metro-side flat, see our dedicated <Link href="/villa-movers-in-dubai" className="link">villa movers in Dubai</Link> and <Link href="/apartment-movers-in-dubai" className="link">apartment movers in Dubai</Link> pages for full service details.</p>
</Band>
<ReviewsSection heading="What Al Furjan customers say about Noble Movers and Packers" />
<FaqAccordion heading="Frequently asked questions about movers and packers in Al Furjan"
footer={<>
<h3 className="text-lg sm:text-xl">Nearby areas</h3>
<div className="mt-4 flex flex-wrap gap-3">
<Button action="link" href="/movers-and-packers-in-jumeirah-park" variant="outline" size="md">Movers in Jumeirah Park</Button>
<Button action="link" href="/movers-and-packers-in-dubai-production-city" variant="outline" size="md">Movers in Dubai Production City</Button>
<Button action="link" href="/movers-and-packers-in-dubai-marina" variant="outline" size="md">Movers in Dubai Marina</Button>
<Button action="link" href="/movers-and-packers-in-jvc" variant="outline" size="md">Movers in JVC</Button>
<Button action="link" href="/areas-we-serve" variant="outline" size="md">All areas we serve</Button>
</div>
</>}
>
<FaqItem question="Can you move me today if my Nakheel permit is still pending?" open>
<p>Not into a gated villa area or a building that needs the permit. Once the permit is approved, we can often move the same day, subject to availability and permits.</p>
</FaqItem>
<FaqItem question="How do I get the Nakheel move permit for Al Furjan?">
<p>Apply through the My Nakheel app or Nakheel&apos;s website at least 24 hours ahead. Attach your ID, Ejari or title deed and our trade licence, which we send you.</p>
</FaqItem>
<FaqItem question="How long does a 4 bedroom villa move in Al Furjan take?">
<p>It depends on how much you own and how far you are going. We give you an expected finish time with the quote, after the survey.</p>
</FaqItem>
<FaqItem question="Where does the truck park at the apartment buildings?">
<p>At the building&apos;s loading point or the nearest legal space. We arrive early because the spaces fill up in the morning.</p>
</FaqItem>
<FaqItem question="How much do movers in Al Furjan charge?">
<p>Apartments start from AED 550 for a studio and AED 800 for one bedroom. Villas are priced after a free survey, with one fixed written price.</p>
</FaqItem>
</FaqAccordion>
<section className="px-4 pb-14 sm:px-6 lg:pb-24"><div className="mx-auto max-w-7xl md:px-10">
<SiteImage file="al-furjan-apartment-move-banner.webp" alt="Noble Movers and Packers crew moving furniture from an apartment building near Al Furjan metro" ratio="8/3" sizes="(min-width: 1280px) 1160px, 100vw" />
</div></section>
<QuoteV2
heading="Get a fixed quote for your Al Furjan move."
description={<>Call <a href="tel:+971524848007" className="link">+971 52 484 8007</a>, <a href="https://wa.me/971524848007?text=Hi%20Noble%20Movers%2C%20I%20need%20a%20moving%20quote." className="link">WhatsApp us</a> or email <a href="mailto:noblemoversandpackers@gmail.com" className="link">noblemoversandpackers@gmail.com</a>. We answer 24 hours a day.</>}
actions={<Button action="whatsapp" size="md">WhatsApp Us</Button>}
/>
    </>
  );
}
