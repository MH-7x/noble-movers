import { Briefcase, Building2, CircleCheck, House, ReceiptText, Route, Star, Trees } from "lucide-react";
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
  title: "Movers and Packers in Motor City | Uptown & Green Community",
  description: "Movers in Motor City for Uptown apartments, Green Community villas and offices. Permit papers ready, fixed price from AED 550. Call +971 52 484 8007.",
  canonical: "https://noblemoversandpackersdubai.ae/movers-and-packers-in-motor-city",
  image: "https://noblemoversandpackersdubai.ae/images/movers-in-motor-city-uptown.webp",
  imageAlt: "Noble Movers and Packers crew loading boxes outside a low-rise building in Uptown Motor City",
  type: "article",
});

/** Page JSON-LD, from section 3 of dub-content/57-movers-and-packers-in-motor-city.md. */
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-motor-city#webpage",
      "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-motor-city",
      "name": "Movers and Packers in Motor City | Uptown & Green Community",
      "description": "Movers in Motor City for Uptown apartments, Green Community villas and offices. Permit papers ready, fixed price from AED 550. Call +971 52 484 8007.",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/#website"
      },
      "publisher": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "inLanguage": "en-AE",
      "primaryImageOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-motor-city#primaryimage"
      },
      "breadcrumb": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-motor-city#breadcrumb"
      },
      "about": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-motor-city#service"
      },
      "mainEntity": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-motor-city#service"
      }
    },
    {
      "@type": "ImageObject",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-motor-city#primaryimage",
      "url": "https://noblemoversandpackersdubai.ae/images/movers-in-motor-city-uptown.webp",
      "contentUrl": "https://noblemoversandpackersdubai.ae/images/movers-in-motor-city-uptown.webp",
      "caption": "Noble Movers and Packers crew loading boxes outside a low-rise building in Uptown Motor City"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-motor-city#breadcrumb",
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
          "name": "Movers and Packers in Motor City",
          "item": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-motor-city"
        }
      ]
    },
    {
      "@type": "Service",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-motor-city#service",
      "name": "Movers and Packers in Motor City",
      "serviceType": "Moving and Packing Services",
      "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-motor-city",
      "provider": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Motor City, Dubai",
        "containedInPlace": {
          "@type": "City",
          "name": "Dubai",
          "containedInPlace": {
            "@type": "Country",
            "name": "United Arab Emirates"
          }
        }
      },
      "description": "Movers in Motor City for Uptown apartments, Green Community villas and offices. Permit papers ready, fixed price from AED 550. Call +971 52 484 8007.",
      "mainEntityOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-motor-city#webpage"
      },
      "image": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-motor-city#primaryimage"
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
        "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-motor-city",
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
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-motor-city#faq",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-motor-city#webpage"
      },
      "mainEntity": [
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-motor-city#question-1",
          "name": "Do Uptown Motor City buildings need a move permit?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Each building has its own move form and lift booking. You apply, and we send our trade licence and crew details."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-motor-city#question-2",
          "name": "Where does the truck park in the Green Community?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usually on the street outside your villa. If the space is blocked, we add crew for a longer carry."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-motor-city#question-3",
          "name": "Can you move an office in Motor City?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We move offices in the evening or at weekends, with IT equipment packed and labelled."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-motor-city#question-4",
          "name": "How much does a 1 bedroom move in Motor City cost?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "From AED 800, including packing materials, crew, truck, dismantling and reassembly."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-motor-city#question-5",
          "name": "Can you move us to Arabian Ranches or Dubai Sports City?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Both are next door. The new address will have its own permit or approval process."
          }
        }
      ]
    }
  ]
};

export default function MoversAndPackersInMotorCityPage() {
  return (
    <>
<JsonLd data={schema} />
<Hero
title={<>Movers <span className="text-primary">in Motor City, Dubai</span></>}
media={<SiteImage file="movers-in-motor-city-uptown.webp" alt="Noble Movers and Packers crew loading boxes outside a low-rise building in Uptown Motor City" ratio="3/2" sizes="(min-width: 1024px) 560px, 100vw" eager />}
actions={<>
<Button action="whatsapp" size="md">Get a Free Moving Quote</Button>
<Button action="call" size="md" variant="dark">Call Now</Button>
</>}
>
<p>Noble Movers and Packers moves apartments, villas and offices in Motor City, the community off Sheikh Mohammed Bin Zayed Road (E311) beside Dubai Sports City and Arabian Ranches. Motor City has two very different kinds of home: low-rise apartment buildings in Uptown Motor City, and family villas and townhouses in the Green Community. Each needs its own permit and its own plan. You get one fixed written price.</p>
<p>Every Motor City relocation is carried out under our Dubai Municipality licence with cargo and transit insurance included—backed by 2,500+ moves completed since 2018 and a 4.9 rating from over 700 reviews.</p>
</Hero>
<TrustBarMarquee />
<SplitRow id="motor-city-at-a-glance-for-movers" heading="Motor City at a glance for movers">
<TableBox label="Motor City at a glance for movers">
<table>
<thead><tr><th scope="col">What you need to know</th><th scope="col">Motor City</th></tr></thead>
<tbody>
<tr><th scope="row">Apartments</th><td>Low and mid-rise buildings in Uptown Motor City, such as Dickens Circus and Sherlock House</td></tr>
<tr><th scope="row">Villas</th><td>Villas and townhouses in the Green Community Motor City</td></tr>
<tr><th scope="row">Offices</th><td>Business and commercial units around the area</td></tr>
<tr><th scope="row">Permits</th><td>Building move form for apartments; community approval for villas</td></tr>
<tr><th scope="row">Main roads</th><td>Sheikh Mohammed Bin Zayed Road (E311), Hessa Street, Umm Suqeim Street</td></tr>
<tr><th scope="row">Neighbours</th><td>Dubai Sports City, Arabian Ranches, Dubai Production City, Jumeirah Golf Estates</td></tr>
<tr><th scope="row">Our trucks</th><td>Closed 3-ton trucks</td></tr>
</tbody>
</table>
</TableBox>
</SplitRow>
<SplitRow id="uptown-apartments-or-green-community-villas" tone="neutral" heading="Uptown apartments or Green Community villas?">
<ul role="list" className="grid grid-cols-1 gap-4">
<IconRow heading="Apartment movers in Uptown Motor City" icon={Building2} tone="white">
<p>Uptown buildings are lower than the towers in Sports City, and many are built around courtyards. That changes the move. Lift waits can be shorter, but the walk from the truck to the lift lobby can be long, and parking near the entrance is shared with residents. You apply for the move form and lift booking with your building management. Noble does not apply for you; we send our trade licence copy as soon as you book, and the truck plate and crew names in time for your application. Our <Link href="/blog/building-noc-and-moving-permit-guide" className="link">building NOC and moving permit guide</Link> explains the general process.</p>
</IconRow>
<IconRow heading="Villa moves in the Green Community" icon={House} tone="white">
<p>The Green Community villas and townhouses sit on quiet streets with gardens. The move needs community approval, so check the requirements with the community management when you apply. The street outside the villa is usually where the truck parks, so it helps to keep that space clear on the morning of the move. Villas are priced after a free survey, and garden furniture, planters and play equipment are part of the plan.</p>
</IconRow>
</ul>
<CtaBar><strong>Send us your Uptown building or Green Community villa and move date.</strong> Call <a href="tel:+971524848007" className="link">+971 52 484 8007</a>, <a href="https://wa.me/971524848007?text=Hi%20Noble%20Movers%2C%20I%20need%20a%20moving%20quote." className="link">WhatsApp us</a> or email <a href="mailto:noblemoversandpackers@gmail.com" className="link">noblemoversandpackers@gmail.com</a>. We answer 24 hours a day.</CtaBar>
</SplitRow>
<Band id="office-moves-in-motor-city" heading="Office moves in Motor City" intro={<>
<p>We move offices and commercial units in Motor City in the evening, overnight or at weekends, so your business loses as little time as possible. Computers and monitors are packed in padded cartons, cables are labelled to desk numbers, and desks and shelving are rebuilt to your new layout. See our <Link href="/office-movers-in-dubai" className="link">office movers in Dubai</Link> page.</p>
</>} />
<PriceBand id="how-much-does-a-move-in-motor-city-cost" heading="How much does a move in Motor City cost?"
table={<TableBox label="How much does a move in Motor City cost?" dark price>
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
<p>Prices include packing materials, crew, truck, dismantling and reassembly. Green Community villas and Motor City offices are quoted in writing after a free on-site or video survey, with no surprise fees on moving day. In Uptown Motor City the walk from the truck to the lift can add time, and in the Green Community the size of the villa and garden matters most.</p>
</IconRow>
</>} />
<Band id="how-moving-day-runs-in-motor-city" tone="neutral" heading="How moving day runs in Motor City" intro={<>
<ol>
<li>We confirm your building or community approval and send crew details.</li>
<li>The truck parks at the building&apos;s loading point or outside the villa.</li>
<li>Floors, doors and lifts are protected.</li>
<li>Rooms are loaded in order, boxes first and furniture after.</li>
<li>At the new home, everything is rebuilt and placed, and we walk through with you.</li>
</ol>
</>} />
<Band id="summer-moves-in-motor-city" heading="Summer moves in Motor City" intro={<>
<p>From May to October we start Motor City moves early. Courtyard buildings mean longer carries in the open, so finishing before midday matters. The truck stays closed between loads, and electronics, medicines, candles and plants are loaded last and carried in first.</p>
</>} />
<Band id="services-we-provide-in-motor-city" tone="neutral" heading="Services we provide in Motor City" intro={<>
<ul>
<li>Apartment moves at fixed prices, see <Link href="/apartment-movers-in-dubai" className="link">apartment movers in Dubai</Link>.</li>
<li>Villa and townhouse moves in the Green Community, see <Link href="/villa-movers-in-dubai" className="link">villa movers in Dubai</Link>.</li>
<li>Office moves after hours and at weekends.</li>
<li>Curtain hanging, TV mounting and AC disconnection and reconnection.</li>
</ul>
</>} />
<Band id="why-choose-noble-movers-in-motor-city" tone="white" heading="Why Choose Noble Movers in Motor City?" intro={<>
<p>Motor City has two sides: low and mid-rise apartments in Uptown Motor City, and villas and townhouses in the Green Community. Noble plans each move around which side you are on.</p>
</>}>
<CardGrid cols={3}>
<Card heading="Uptown Apartment Moves" tone="neutral" icon={Building2}>
<p>Buildings such as Dickens Circus and Sherlock House need a move form and a lift booking. You apply, and we send our licence copy, truck plate and crew names in time.</p>
</Card>
<Card heading="Green Community Villas" tone="neutral" icon={Trees}>
<p>Villas and townhouses in the Green Community need community approval and careful garden work. Outdoor furniture and planters are wrapped and loaded separately.</p>
</Card>
<Card heading="Office Moves in Motor City" tone="neutral" icon={Briefcase}>
<p>Business units are moved after hours or at weekends where the building allows, with computers and files packed to a labelled plan.</p>
</Card>
<Card heading="Quick Hops to Nearby Areas" tone="neutral" icon={Route}>
<p>Sports City, Arabian Ranches and Jumeirah Golf Estates are close by Hessa Street and the E311, so short local moves are quick to plan.</p>
</Card>
<Card heading="Fixed Price, Agreed in Writing" tone="neutral" icon={ReceiptText}>
<p>Apartments follow fixed starting prices; villas get one figure after a free survey. Packing, dismantling and reassembly are included.</p>
</Card>
<Card heading="Trusted by 700+ Reviewers" tone="neutral" icon={Star}>
<p>A 4.9 rating from more than 700 reviews, 2,500+ moves since 2018, a Dubai Municipality licence, cargo and transit insurance and 24/7 support.</p>
</Card>
</CardGrid>
<p className="mt-8 text-base leading-relaxed">Planning a move across Dubai from Uptown or the Green Community? See our citywide <Link href="/apartment-movers-in-dubai" className="link">apartment movers in Dubai</Link> and <Link href="/villa-movers-in-dubai" className="link">villa movers in Dubai</Link> pages for full service details.</p>
</Band>
<ReviewsSection heading="What Motor City customers say about Noble Movers and Packers" />
<FaqAccordion heading="Frequently asked questions about movers and packers in Motor City"
footer={<>
<h3 className="text-lg sm:text-xl">Nearby areas</h3>
<div className="mt-4 flex flex-wrap gap-3">
<Button action="link" href="/movers-and-packers-in-dubai-sports-city" variant="outline" size="md">Movers in Dubai Sports City</Button>
<Button action="link" href="/movers-and-packers-in-arabian-ranches" variant="outline" size="md">Movers in Arabian Ranches</Button>
<Button action="link" href="/movers-and-packers-in-dubai-production-city" variant="outline" size="md">Movers in Dubai Production City</Button>
<Button action="link" href="/movers-and-packers-in-jumeirah-golf-estates" variant="outline" size="md">Movers in Jumeirah Golf Estates</Button>
<Button action="link" href="/areas-we-serve" variant="outline" size="md">All areas we serve</Button>
</div>
</>}
>
<FaqItem question="Do Uptown Motor City buildings need a move permit?" open>
<p>Yes. Each building has its own move form and lift booking. You apply, and we send our trade licence and crew details.</p>
</FaqItem>
<FaqItem question="Where does the truck park in the Green Community?">
<p>Usually on the street outside your villa. If the space is blocked, we add crew for a longer carry.</p>
</FaqItem>
<FaqItem question="Can you move an office in Motor City?">
<p>Yes. We move offices in the evening or at weekends, with IT equipment packed and labelled.</p>
</FaqItem>
<FaqItem question="How much does a 1 bedroom move in Motor City cost?">
<p>From AED 800, including packing materials, crew, truck, dismantling and reassembly.</p>
</FaqItem>
<FaqItem question="Can you move us to Arabian Ranches or Dubai Sports City?">
<p>Yes. Both are next door. The new address will have its own permit or approval process.</p>
</FaqItem>
</FaqAccordion>
<section className="px-4 pb-14 sm:px-6 lg:pb-24"><div className="mx-auto max-w-7xl md:px-10">
<SiteImage file="green-community-motor-city-villa-move.webp" alt="Noble Movers and Packers truck outside a Green Community villa in Motor City" ratio="8/3" sizes="(min-width: 1280px) 1160px, 100vw" />
</div></section>
<QuoteV2
heading="Get a fixed quote for your Motor City move."
description={<>Call <a href="tel:+971524848007" className="link">+971 52 484 8007</a>, <a href="https://wa.me/971524848007?text=Hi%20Noble%20Movers%2C%20I%20need%20a%20moving%20quote." className="link">WhatsApp us</a> or email <a href="mailto:noblemoversandpackers@gmail.com" className="link">noblemoversandpackers@gmail.com</a>. We answer 24 hours a day.</>}
actions={<Button action="whatsapp" size="md">WhatsApp Us</Button>}
/>
    </>
  );
}
