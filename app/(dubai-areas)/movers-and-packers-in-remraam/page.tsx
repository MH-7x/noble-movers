import { ArrowUpDown, BadgeCheck, Building2, CircleCheck, ClipboardCheck, FileCheck, House, MapPin, ReceiptText, Route, Truck, Wrench } from "lucide-react";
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
  title: "Movers and Packers in Remraam | Apartments from AED 550",
  description: "Movers in Remraam for apartments in Al Ramth and Al Thamam. We plan around permits, lift slots and shared parking. From AED 550. Call +971 52 484 8007.",
  canonical: "https://noblemoversandpackersdubai.ae/movers-and-packers-in-remraam",
  image: "https://noblemoversandpackersdubai.ae/images/movers-in-remraam-apartment.webp",
  imageAlt: "Noble Movers and Packers crew carrying boxes across a courtyard in Remraam",
  type: "article",
});

/** Page JSON-LD, from section 3 of dub-content/58-movers-and-packers-in-remraam.md. */
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-remraam#webpage",
      "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-remraam",
      "name": "Movers and Packers in Remraam | Apartments from AED 550",
      "description": "Movers in Remraam for apartments in Al Ramth and Al Thamam. We plan around permits, lift slots and shared parking. From AED 550. Call +971 52 484 8007.",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/#website"
      },
      "publisher": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "inLanguage": "en-AE",
      "primaryImageOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-remraam#primaryimage"
      },
      "breadcrumb": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-remraam#breadcrumb"
      },
      "about": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-remraam#service"
      },
      "mainEntity": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-remraam#service"
      }
    },
    {
      "@type": "ImageObject",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-remraam#primaryimage",
      "url": "https://noblemoversandpackersdubai.ae/images/movers-in-remraam-apartment.webp",
      "contentUrl": "https://noblemoversandpackersdubai.ae/images/movers-in-remraam-apartment.webp",
      "caption": "Noble Movers and Packers crew carrying boxes across a courtyard in Remraam"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-remraam#breadcrumb",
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
          "name": "Movers and Packers in Remraam",
          "item": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-remraam"
        }
      ]
    },
    {
      "@type": "Service",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-remraam#service",
      "name": "Movers and Packers in Remraam",
      "serviceType": "Moving and Packing Services",
      "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-remraam",
      "provider": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Remraam, Dubailand",
        "containedInPlace": {
          "@type": "City",
          "name": "Dubai",
          "containedInPlace": {
            "@type": "Country",
            "name": "United Arab Emirates"
          }
        }
      },
      "description": "Movers in Remraam for apartments in Al Ramth and Al Thamam. We plan around permits, lift slots and shared parking. From AED 550. Call +971 52 484 8007.",
      "mainEntityOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-remraam#webpage"
      },
      "image": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-remraam#primaryimage"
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
        "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-remraam",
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
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-remraam#faq",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-remraam#webpage"
      },
      "mainEntity": [
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-remraam#question-1",
          "name": "Does every Remraam building need a move permit?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Most do. Ask your building or community management a few days before the move, and confirm the time slot. We send our trade licence and crew details for the application."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-remraam#question-2",
          "name": "How far is the carry from the truck to my apartment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on your building and where the nearest permitted parking is. Many Remraam entrances face a courtyard, so we plan for a longer carry and add crew where needed."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-remraam#question-3",
          "name": "How much does a 1 bedroom move in Remraam cost?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "From AED 800, including packing materials, crew, truck, dismantling and reassembly."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-remraam#question-4",
          "name": "How long does a 2 bedroom move take in Remraam?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on how much is packed, the carry distance and the destination. We give you an expected finish time with the quote."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-remraam#question-5",
          "name": "Is Remram the same as Remraam?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Both spellings refer to the same community in Dubailand."
          }
        }
      ]
    }
  ]
};

export default function MoversAndPackersInRemraamPage() {
  return (
    <>
<JsonLd data={schema} />
<Hero
title={<>Movers <span className="text-primary">in Remraam</span></>}
media={<SiteImage file="movers-in-remraam-apartment.webp" alt="Noble Movers and Packers crew carrying boxes across a courtyard in Remraam" ratio="3/2" sizes="(min-width: 1024px) 560px, 100vw" eager />}
actions={<>
<Button action="whatsapp" size="md">Get a Free Moving Quote</Button>
<Button action="call" size="md" variant="dark">Call Now</Button>
</>}
>
<p>Noble Movers and Packers moves apartments in Remraam, the low-rise residential community on Al Qudra Road in Dubailand, sometimes spelled Remram. Remraam is made up of two clusters, Al Ramth and Al Thamam, with buildings set around courtyards, pools and shared parking. That layout means the truck often cannot park right at your entrance, so carrying distance and lift slots shape the day. Our prices are fixed and published below.</p>
<p>Our Dubai Municipality-licensed teams have completed 2,500+ moves since 2018, maintain a 4.9 rating across more than 700 reviews, and include cargo and transit insurance on every Remraam apartment move.</p>
</Hero>
<TrustBarMarquee />
<Band id="al-ramth-and-al-thamam-permits-lift-slots-and-sh" heading="Al Ramth and Al Thamam: permits, lift slots and shared parking" intro={<>
<p>Remraam&apos;s two low-rise neighbourhoods—Al Ramth and Al Thamam—are laid out around shaded podiums, green courtyards and pedestrian walkways rather than kerbside tower lobbies. Because closed 3-ton trucks must stay in designated outer bays, the carry distance from the truck through the courtyard to your ground-floor lobby is the main factor that decides crew size and timing, especially for larger two- and three-bedroom family layouts.</p>
<p>Residents arrange community move-in or move-out permits through Dubai Properties&apos; community management before moving day, while we supply our trade licence, truck plate and crew names for the paperwork. Whether you are shifting a studio, one-bedroom, two-bedroom or three-bedroom flat, arriving early secures the closest permitted loading bay before shared resident parking fills up and keeps your move comfortably inside the approved hours.</p>
</>}>
<CardGrid cols={3}>
<Card heading="Move permits" tone="neutral" icon={FileCheck}>
<p>Each Remraam building works with building and community management for move-ins and move-outs. You apply for the permit as tenant or owner, usually a few days before the move, and confirm the allowed time slot. Noble does not apply for you. We send our trade licence copy as soon as you book, and the truck plate and crew names in time for your application.</p>
</Card>
<Card heading="Lift slots" tone="neutral" icon={Building2}>
<p>Remraam buildings are low-rise, but they still have a limited number of lifts. Ask your building whether you need to book the lift and whether floor and wall protection is required. We bring lift pads and corridor protection either way.</p>
</Card>
<Card heading="Shared parking and courtyards" tone="neutral" icon={Truck}>
<p>Parking in Remraam is shared, and many entrances face inward onto a courtyard. The truck parks at the nearest permitted spot, and the crew carries through the courtyard to your lobby. When several residents move on the same day, usually at month-end, spaces near the buildings fill up early. We arrive early, and if the carry is long we add a crew member rather than slowing down.</p>
</Card>
</CardGrid>
</Band>
<SplitRow id="remraam-at-a-glance-for-movers" tone="neutral" heading="Remraam at a glance for movers">
<TableBox label="Remraam at a glance for movers">
<table>
<thead><tr><th scope="col">What you need to know</th><th scope="col">Remraam</th></tr></thead>
<tbody>
<tr><th scope="row">Homes</th><td>Studios to 3 bedroom apartments in low-rise buildings</td></tr>
<tr><th scope="row">Clusters</th><td>Al Ramth and Al Thamam</td></tr>
<tr><th scope="row">Permits</th><td>Move-in or move-out permit through building or community management</td></tr>
<tr><th scope="row">Main road</th><td>Al Qudra Road (D63), with Mohammed Bin Zayed Road (E311) as the link to the rest of Dubai</td></tr>
<tr><th scope="row">Neighbours</th><td>Mudon, Arabian Ranches, the rest of Dubailand; DAMAC Hills 2 further out on Al Qudra Road</td></tr>
<tr><th scope="row">Our trucks</th><td>Closed 3-ton trucks</td></tr>
</tbody>
</table>
</TableBox>
</SplitRow>
<PriceBand id="how-much-does-a-move-in-remraam-cost" heading="How much does a move in Remraam cost?"
table={<TableBox label="How much does a move in Remraam cost?" dark price>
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
<p>Every price includes packing materials, crew, truck, dismantling and reassembly. In Remraam the final figure depends on how far the crew has to carry from the truck to your door, your floor and lift access, the amount of furniture and the distance to your new home. We write the price down before the move.</p>
</IconRow>
<IconRow icon={ClipboardCheck} tone="dark">
<p>If you are comparing cheap movers in Remraam, check that boxes, wrapping and reassembly are in the price, and that the company has a trade licence your building will accept.</p>
</IconRow>
</>}
cta={<CtaBar><strong>Send us your Remraam building, floor and move date.</strong> Call <a href="tel:+971524848007" className="link">+971 52 484 8007</a>, <a href="https://wa.me/971524848007?text=Hi%20Noble%20Movers%2C%20I%20need%20a%20moving%20quote." className="link">WhatsApp us</a> or email <a href="mailto:noblemoversandpackers@gmail.com" className="link">noblemoversandpackers@gmail.com</a>. We answer 24 hours a day.</CtaBar>} />
<Band id="the-run-out-to-al-qudra-road" heading="The run out to Al Qudra Road" intro={<>
<p>Remraam sits on Al Qudra Road, well away from central Dubai. Moves from Dubai Marina, Al Barsha or Business Bay include a long drive each way. We plan the loading so your home fits in as few truck loads as possible, which keeps the number of trips down.</p>
</>} />
<Band id="services-we-provide-in-remraam" tone="neutral" heading="Services we provide in Remraam">
<CardGrid cols={2}>
<Card heading="Apartment movers in Remraam" tone="white" icon={Building2}>
<p>Room-by-room packing, wrapped furniture, dismantling and reassembly. See <Link href="/apartment-movers-in-dubai" className="link">apartment movers in Dubai</Link> for the full process.</p>
</Card>
<Card heading="House shifting from Remraam" tone="white" icon={House}>
<p>Many Remraam residents move on to a villa in Dubailand or Arabian Ranches, or closer to the city. We move households anywhere in Dubai and the UAE.</p>
</Card>
<Card heading="Furniture moves" tone="white" icon={Wrench}>
<p>A few pieces or a single room, with dismantling and reassembly. See <Link href="/furniture-movers-in-dubai" className="link">furniture movers in Dubai</Link>.</p>
</Card>
<Card heading="Setup extras" tone="white" icon={Wrench}>
<p>Curtain hanging, TV mounting and AC disconnection and reconnection.</p>
</Card>
</CardGrid>
</Band>
<Band id="how-moving-day-runs-in-remraam" heading="How moving day runs in Remraam" intro={<>
<ol>
<li>We confirm your permit and time slot and send crew details.</li>
<li>The truck parks at the nearest permitted spot, and the crew sets up a route through the courtyard.</li>
<li>Lift and corridor protection goes on.</li>
<li>Boxes go first, then furniture.</li>
<li>At the new home, beds are rebuilt first and everything is placed and checked with you.</li>
</ol>
<p>Our guide on <Link href="/blog/how-to-prepare-for-an-apartment-move" className="link">how to prepare for an apartment move</Link> covers the week before.</p>
</>} />
<Band id="summer-moves-in-remraam" tone="neutral" heading="Summer moves in Remraam" intro={<>
<p>From May to October the courtyard carry is the most exposed part of a Remraam move. We start early so most of the carrying happens before the sun is high, keep the truck closed between loads and carry electronics, medicines, candles and cosmetics last on and first off.</p>
</>} />
<Band id="why-choose-noble-movers-in-remraam" tone="white" heading="Why Choose Noble Movers in Remraam?" intro={<>
<p>Remraam is a low-rise apartment community on Al Qudra Road, split into the Al Ramth and Al Thamam clusters. Noble plans each move around your cluster&apos;s permit, lift slot and parking.</p>
</>}>
<CardGrid cols={3}>
<Card heading="Al Ramth and Al Thamam Know-How" tone="neutral" icon={MapPin}>
<p>The two clusters have different building layouts and loading points. We confirm yours on the first call, so the truck stops in the right place.</p>
</Card>
<Card heading="Permit Details on Time" tone="neutral" icon={FileCheck}>
<p>You apply for the move-in or move-out permit with building or community management. Our trade licence copy comes when you book, and the truck plate and crew names in time.</p>
</Card>
<Card heading="Low-Rise Lift and Stair Moves" tone="neutral" icon={ArrowUpDown}>
<p>Furniture is dismantled to fit the lift or stairwell, wrapped against knocks and rebuilt in the new apartment.</p>
</Card>
<Card heading="Planned for the Al Qudra Road Run" tone="neutral" icon={Route}>
<p>Remraam is out towards Mudon and Arabian Ranches. We plan departure times around traffic and summer heat, so the day runs to schedule.</p>
</Card>
<Card heading="Fixed Apartment Prices" tone="neutral" icon={ReceiptText}>
<p>Studios to three bedrooms follow our fixed starting prices, with packing materials, crew, a closed 3-ton truck, dismantling and reassembly included.</p>
</Card>
<Card heading="Licensed, Insured, Rated 4.9" tone="neutral" icon={BadgeCheck}>
<p>Licensed by Dubai Municipality, insured for cargo and transit on every move, and trusted with 2,500+ moves since 2018. Support answers 24 hours a day.</p>
</Card>
</CardGrid>
<p className="mt-8 text-base leading-relaxed">Looking at wider community coverage or transparent apartment rates? See our <Link href="/movers-and-packers-in-dubailand" className="link">movers and packers in Dubailand</Link>, <Link href="/apartment-movers-in-dubai" className="link">apartment movers in Dubai</Link> and <Link href="/affordable-movers-in-dubai" className="link">affordable movers in Dubai</Link> pages.</p>
</Band>
<ReviewsSection heading="What Remraam customers say about Noble Movers and Packers" />
<FaqAccordion heading="Frequently asked questions about movers and packers in Remraam"
footer={<>
<h3 className="text-lg sm:text-xl">Nearby areas</h3>
<div className="mt-4 flex flex-wrap gap-3">
<Button action="link" href="/movers-and-packers-in-dubailand" variant="outline" size="md">Movers in Dubailand</Button>
<Button action="link" href="/movers-and-packers-in-damac-hills-2" variant="outline" size="md">Movers in DAMAC Hills 2</Button>
<Button action="link" href="/movers-and-packers-in-arabian-ranches" variant="outline" size="md">Movers in Arabian Ranches</Button>
<Button action="link" href="/movers-and-packers-in-jvc" variant="outline" size="md">Movers in JVC</Button>
<Button action="link" href="/areas-we-serve" variant="outline" size="md">All areas we serve</Button>
</div>
</>}
>
<FaqItem question="Does every Remraam building need a move permit?" open>
<p>Most do. Ask your building or community management a few days before the move, and confirm the time slot. We send our trade licence and crew details for the application.</p>
</FaqItem>
<FaqItem question="How far is the carry from the truck to my apartment?">
<p>It depends on your building and where the nearest permitted parking is. Many Remraam entrances face a courtyard, so we plan for a longer carry and add crew where needed.</p>
</FaqItem>
<FaqItem question="How much does a 1 bedroom move in Remraam cost?">
<p>From AED 800, including packing materials, crew, truck, dismantling and reassembly.</p>
</FaqItem>
<FaqItem question="How long does a 2 bedroom move take in Remraam?">
<p>It depends on how much is packed, the carry distance and the destination. We give you an expected finish time with the quote.</p>
</FaqItem>
<FaqItem question="Is Remram the same as Remraam?">
<p>Yes. Both spellings refer to the same community in Dubailand.</p>
</FaqItem>
</FaqAccordion>
<section className="px-4 pb-14 sm:px-6 lg:pb-24"><div className="mx-auto max-w-7xl md:px-10">
<SiteImage file="remraam-courtyard-carry-move.webp" alt="Noble Movers and Packers crew carrying a wrapped sofa through a Remraam courtyard to the truck" ratio="8/3" sizes="(min-width: 1280px) 1160px, 100vw" />
</div></section>
<QuoteV2
heading="Get a fixed quote for your Remraam move."
description={<>Call <a href="tel:+971524848007" className="link">+971 52 484 8007</a>, <a href="https://wa.me/971524848007?text=Hi%20Noble%20Movers%2C%20I%20need%20a%20moving%20quote." className="link">WhatsApp us</a> or email <a href="mailto:noblemoversandpackers@gmail.com" className="link">noblemoversandpackers@gmail.com</a>. We answer 24 hours a day.</>}
actions={<Button action="whatsapp" size="md">WhatsApp Us</Button>}
/>
    </>
  );
}
