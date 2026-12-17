import { Briefcase, Building2, CalendarClock, CircleCheck, Fence, House, ReceiptText, ShieldCheck } from "lucide-react";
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
  title: "Movers and Packers in Dubai Sports City | Victory Heights",
  description: "Movers in Dubai Sports City for tower apartments, Victory Heights villas and offices. Lift and gate papers ready, fixed price. Call +971 52 484 8007.",
  canonical: "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-sports-city",
  image: "https://noblemoversandpackersdubai.ae/images/movers-in-dubai-sports-city-tower.webp",
  imageAlt: "Noble Movers and Packers crew loading a 3-ton truck outside a Dubai Sports City apartment tower",
  type: "article",
});

/** Page JSON-LD, from section 3 of dub-content/56-movers-and-packers-in-dubai-sports-city.md. */
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-sports-city#webpage",
      "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-sports-city",
      "name": "Movers and Packers in Dubai Sports City | Victory Heights",
      "description": "Movers in Dubai Sports City for tower apartments, Victory Heights villas and offices. Lift and gate papers ready, fixed price. Call +971 52 484 8007.",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/#website"
      },
      "publisher": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "inLanguage": "en-AE",
      "primaryImageOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-sports-city#primaryimage"
      },
      "breadcrumb": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-sports-city#breadcrumb"
      },
      "about": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-sports-city#service"
      },
      "mainEntity": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-sports-city#service"
      }
    },
    {
      "@type": "ImageObject",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-sports-city#primaryimage",
      "url": "https://noblemoversandpackersdubai.ae/images/movers-in-dubai-sports-city-tower.webp",
      "contentUrl": "https://noblemoversandpackersdubai.ae/images/movers-in-dubai-sports-city-tower.webp",
      "caption": "Noble Movers and Packers crew loading a 3-ton truck outside a Dubai Sports City apartment tower"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-sports-city#breadcrumb",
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
          "name": "Movers and Packers in Dubai Sports City",
          "item": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-sports-city"
        }
      ]
    },
    {
      "@type": "Service",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-sports-city#service",
      "name": "Movers and Packers in Dubai Sports City",
      "serviceType": "Moving and Packing Services",
      "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-sports-city",
      "provider": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Dubai Sports City",
        "containedInPlace": {
          "@type": "City",
          "name": "Dubai",
          "containedInPlace": {
            "@type": "Country",
            "name": "United Arab Emirates"
          }
        }
      },
      "description": "Movers in Dubai Sports City for tower apartments, Victory Heights villas and offices. Lift and gate papers ready, fixed price. Call +971 52 484 8007.",
      "mainEntityOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-sports-city#webpage"
      },
      "image": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-sports-city#primaryimage"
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
        "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-sports-city",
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
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-sports-city#faq",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-sports-city#webpage"
      },
      "mainEntity": [
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-sports-city#question-1",
          "name": "What does Victory Heights need before a move?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "An approved move from the community management, with your ID and tenancy or ownership documents, plus our trade licence and truck details. Confirm the current list when you apply."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-sports-city#question-2",
          "name": "How do lift bookings work in Sports City towers?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You book the service lift and submit the move form with your building management. We match our crew to your slot."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-sports-city#question-3",
          "name": "Can you move a small office in Sports City?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We move offices in the evening or at weekends, with computers packed and labelled to desk numbers."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-sports-city#question-4",
          "name": "How much does a 2 bedroom move in Sports City cost?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "From AED 1,350, including packing materials, crew, truck, dismantling and reassembly."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-sports-city#question-5",
          "name": "Can you move us to Motor City or Jumeirah Golf Estates?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Both are next door. Each has its own permit or gate process at the new address."
          }
        }
      ]
    }
  ]
};

export default function MoversAndPackersInDubaiSportsCityPage() {
  return (
    <>
<JsonLd data={schema} />
<Hero
title={<>Movers <span className="text-primary">in Dubai Sports City</span></>}
media={<SiteImage file="movers-in-dubai-sports-city-tower.webp" alt="Noble Movers and Packers crew loading a 3-ton truck outside a Dubai Sports City apartment tower" ratio="3/2" sizes="(min-width: 1024px) 560px, 100vw" eager />}
actions={<>
<Button action="whatsapp" size="md">Get a Free Moving Quote</Button>
<Button action="call" size="md" variant="dark">Call Now</Button>
</>}
>
<p>Noble Movers and Packers moves apartments, villas and small offices in Dubai Sports City, the district on Sheikh Mohammed Bin Zayed Road (E311) between Motor City and Jumeirah Golf Estates. Most people here live in apartment towers, and those moves depend on lift slots and building permits. The gated villas of Victory Heights work differently, with community approval at the gate. We plan for the one you have and give you a fixed written price.</p>
<p>Since 2018, our Dubai Municipality-licensed crew has completed more than 2,500 moves with a 4.9 rating from 700+ reviews, and cargo and transit insurance is built into every Sports City and Victory Heights booking.</p>
</Hero>
<TrustBarMarquee />
<SplitRow id="dubai-sports-city-at-a-glance-for-movers" heading="Dubai Sports City at a glance for movers">
<TableBox label="Dubai Sports City at a glance for movers">
<table>
<thead><tr><th scope="col">What you need to know</th><th scope="col">Dubai Sports City</th></tr></thead>
<tbody>
<tr><th scope="row">Homes</th><td>Mostly apartment towers, such as Elite Sports Residence and Canal Residence; villas in the gated Victory Heights community</td></tr>
<tr><th scope="row">Offices</th><td>Small offices and commercial units in mixed-use buildings</td></tr>
<tr><th scope="row">Permits</th><td>Building move form or NOC for towers; community approval for Victory Heights</td></tr>
<tr><th scope="row">Main roads</th><td>Sheikh Mohammed Bin Zayed Road (E311), Umm Suqeim Street</td></tr>
<tr><th scope="row">Neighbours</th><td>Motor City, Jumeirah Golf Estates, Dubai Production City, Arjan</td></tr>
<tr><th scope="row">Our trucks</th><td>Closed 3-ton trucks</td></tr>
</tbody>
</table>
</TableBox>
</SplitRow>
<SplitRow id="tower-moves-or-victory-heights-villas" tone="neutral" heading="Tower moves or Victory Heights villas?">
<ul role="list" className="grid grid-cols-1 gap-4">
<IconRow heading="Apartment movers in Sports City" icon={Building2} tone="white">
<p>Sports City towers each have their own management, move form and lift rules. Service lifts are shared with the whole building, so the slot you book decides the pace of the day. You apply with your building; Noble does not apply for you. We send our trade licence copy as soon as you book, and the truck plate and crew names in time for your form.</p>
<p>On moving day the crew pads the lift, protects the corridor and loads boxes first, then furniture. Our guide on <Link href="/blog/how-to-prepare-for-an-apartment-move" className="link">how to prepare for an apartment move</Link> covers the week before.</p>
</IconRow>
<IconRow heading="Villa movers in Victory Heights" icon={House} tone="white">
<p>Victory Heights is a gated villa community within Sports City. Security admits moving trucks only for approved moves, and the community asks residents for documents before approving. Confirm the current list with the community management when you apply. Ejari or the title deed and Emirates ID are the usual starting point, along with your mover&apos;s trade licence, which we send.</p>
<p>Victory Heights villas are family homes with gardens, so the move includes outdoor furniture, planters and play equipment as well as the house. Villas are priced after a free survey.</p>
</IconRow>
</ul>
<CtaBar><strong>Send us your tower or Victory Heights villa, plus your move date.</strong> Call <a href="tel:+971524848007" className="link">+971 52 484 8007</a>, <a href="https://wa.me/971524848007?text=Hi%20Noble%20Movers%2C%20I%20need%20a%20moving%20quote." className="link">WhatsApp us</a> or email <a href="mailto:noblemoversandpackers@gmail.com" className="link">noblemoversandpackers@gmail.com</a>. We answer 24 hours a day.</CtaBar>
</SplitRow>
<Band id="office-movers-in-sports-city" heading="Office movers in Sports City" intro={<>
<p>We move small offices and commercial units in Sports City outside working hours, in the evening or at weekends where the building allows. Computers and monitors are packed in padded cartons, cables are labelled to desk numbers, and furniture is rebuilt to your new layout. See our <Link href="/office-movers-in-dubai" className="link">office movers in Dubai</Link> page for the full process.</p>
</>} />
<PriceBand id="how-much-does-a-move-in-dubai-sports-city-cost" heading="How much does a move in Dubai Sports City cost?"
table={<TableBox label="How much does a move in Dubai Sports City cost?" dark price>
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
<p>Prices include packing materials, crew, truck, dismantling and reassembly. Victory Heights villas and offices are priced after a free survey, with one fixed written price. In Sports City towers, the price is shaped by floor height, the lift situation and how much furniture you have.</p>
</IconRow>
</>} />
<Band id="when-to-book-in-sports-city" tone="neutral" heading="When to book in Sports City" intro={<>
<p>Month-end is busy, because many leases in the towers turn over then. Book as soon as your lift slot is confirmed. Same-day moves are possible, subject to availability and permits.</p>
</>} />
<Band id="summer-moves-in-dubai-sports-city" heading="Summer moves in Dubai Sports City" intro={<>
<p>From May to October we book the earliest lift slots where buildings allow them, because a truck waiting in the sun for a shared lift heats up fast. The truck stays closed between runs. Electronics, medicines, candles and cosmetics go on last and come off first.</p>
</>} />
<Band id="services-we-provide-in-dubai-sports-city" tone="neutral" heading="Services we provide in Dubai Sports City" intro={<>
<ul>
<li>Apartment moves at fixed prices, see <Link href="/apartment-movers-in-dubai" className="link">apartment movers in Dubai</Link>.</li>
<li>Villa moves in Victory Heights, see <Link href="/villa-movers-in-dubai" className="link">villa movers in Dubai</Link>.</li>
<li>Office moves after hours and at weekends.</li>
<li>Curtain hanging, TV mounting and AC disconnection and reconnection.</li>
</ul>
</>} />
<Band id="why-choose-noble-movers-in-dubai-sports-city" tone="white" heading="Why Choose Noble Movers in Dubai Sports City?" intro={<>
<p>Dubai Sports City is mostly apartment towers such as Elite Sports Residence and Canal Residence, with villas in gated Victory Heights and small offices in mixed-use buildings. Noble moves all three.</p>
</>}>
<CardGrid cols={3}>
<Card heading="Tower Moves With Lift Slots" tone="neutral" icon={Building2}>
<p>Towers need a move form or NOC and a service lift booking. Our licence copy reaches you when you book, and the truck plate and crew names follow in time.</p>
</Card>
<Card heading="Victory Heights Villas" tone="neutral" icon={Fence}>
<p>Villas in Victory Heights need community approval before the truck can enter. We plan the dismantling, garden items and truck loads after a survey.</p>
</Card>
<Card heading="Small Office Moves" tone="neutral" icon={Briefcase}>
<p>Offices and commercial units are moved after hours or at weekends where the building allows, with IT equipment packed and labelled.</p>
</Card>
<Card heading="Book Early Around Month-End" tone="neutral" icon={CalendarClock}>
<p>Lift slots fill fast when leases turn over. Booking early gives you the best choice of dates; same-day moves are possible, subject to availability and permits.</p>
</Card>
<Card heading="Fixed, All-Inclusive Pricing" tone="neutral" icon={ReceiptText}>
<p>Apartments follow fixed starting prices, and villas and offices get one written figure after a free survey. Materials, crew and truck are included.</p>
</Card>
<Card heading="Licensed and Insured Since 2018" tone="neutral" icon={ShieldCheck}>
<p>2,500+ moves, a 4.9 rating from over 700 reviews, a Dubai Municipality licence and cargo and transit insurance on every job. Support is open 24 hours.</p>
</Card>
</CardGrid>
</Band>
<ReviewsSection heading="What Dubai Sports City customers say about Noble Movers and Packers" />
<FaqAccordion heading="Frequently asked questions about movers and packers in Dubai Sports City"
footer={<>
<h3 className="text-lg sm:text-xl">Nearby areas</h3>
<div className="mt-4 flex flex-wrap gap-3">
<Button action="link" href="/movers-and-packers-in-motor-city" variant="outline" size="md">Movers in Motor City</Button>
<Button action="link" href="/movers-and-packers-in-jumeirah-golf-estates" variant="outline" size="md">Movers in Jumeirah Golf Estates</Button>
<Button action="link" href="/movers-and-packers-in-dubai-production-city" variant="outline" size="md">Movers in Dubai Production City</Button>
<Button action="link" href="/movers-and-packers-in-jvc" variant="outline" size="md">Movers in JVC</Button>
<Button action="link" href="/areas-we-serve" variant="outline" size="md">All areas we serve</Button>
</div>
</>}
>
<FaqItem question="What does Victory Heights need before a move?" open>
<p>An approved move from the community management, with your ID and tenancy or ownership documents, plus our trade licence and truck details. Confirm the current list when you apply.</p>
</FaqItem>
<FaqItem question="How do lift bookings work in Sports City towers?">
<p>You book the service lift and submit the move form with your building management. We match our crew to your slot.</p>
</FaqItem>
<FaqItem question="Can you move a small office in Sports City?">
<p>Yes. We move offices in the evening or at weekends, with computers packed and labelled to desk numbers.</p>
</FaqItem>
<FaqItem question="How much does a 2 bedroom move in Sports City cost?">
<p>From AED 1,350, including packing materials, crew, truck, dismantling and reassembly.</p>
</FaqItem>
<FaqItem question="Can you move us to Motor City or Jumeirah Golf Estates?">
<p>Yes. Both are next door. Each has its own permit or gate process at the new address.</p>
</FaqItem>
</FaqAccordion>
<section className="px-4 pb-14 sm:px-6 lg:pb-24"><div className="mx-auto max-w-7xl md:px-10">
<SiteImage file="victory-heights-villa-move-banner.webp" alt="Noble Movers and Packers crew carrying garden furniture at a Victory Heights villa" ratio="8/3" sizes="(min-width: 1280px) 1160px, 100vw" />
</div></section>
<QuoteV2
heading="Get a fixed quote for your Dubai Sports City move."
description={<>Call <a href="tel:+971524848007" className="link">+971 52 484 8007</a>, <a href="https://wa.me/971524848007?text=Hi%20Noble%20Movers%2C%20I%20need%20a%20moving%20quote." className="link">WhatsApp us</a> or email <a href="mailto:noblemoversandpackers@gmail.com" className="link">noblemoversandpackers@gmail.com</a>. We answer 24 hours a day.</>}
actions={<Button action="whatsapp" size="md">WhatsApp Us</Button>}
/>
    </>
  );
}
