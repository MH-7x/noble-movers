import { BadgeCheck, Fence, FileCheck, House, ReceiptText, Trees, Users, Wrench } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SiteImage } from "@/components/ui/site-image";
import { TrustBarMarquee } from "@/components/trust/trust-bar-marquee";
import { QuoteV2 } from "@/components/quote/quote-v2";
import { FaqAccordion, FaqItem } from "@/components/faq/faq-accordion";
import { Hero, Band, SplitRow, CardGrid, Card, CtaBar, TableBox, IconRow } from "@/components/page/blocks";
import { ReviewsSection } from "@/components/reviews/reviews-section";
import { JsonLd } from "@/components/ui/json-ld";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Movers and Packers in Jumeirah Park | Villas & Gardens",
  description: "Movers in Jumeirah Park for Legacy, Regional and Heritage villas. Nakheel permit papers ready, garden items, fixed price. Call +971 52 484 8007.",
  canonical: "https://noblemoversandpackersdubai.ae/movers-and-packers-in-jumeirah-park",
  image: "https://noblemoversandpackersdubai.ae/images/movers-in-jumeirah-park-villa.webp",
  imageAlt: "Noble Movers and Packers truck outside a Jumeirah Park villa",
  type: "article",
});

/** Page JSON-LD, from section 3 of dub-content/54-movers-and-packers-in-jumeirah-park.md. */
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-jumeirah-park#webpage",
      "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-jumeirah-park",
      "name": "Movers and Packers in Jumeirah Park | Villas & Gardens",
      "description": "Movers in Jumeirah Park for Legacy, Regional and Heritage villas. Nakheel permit papers ready, garden items, fixed price. Call +971 52 484 8007.",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/#website"
      },
      "publisher": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "inLanguage": "en-AE",
      "primaryImageOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-jumeirah-park#primaryimage"
      },
      "breadcrumb": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-jumeirah-park#breadcrumb"
      },
      "about": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-jumeirah-park#service"
      },
      "mainEntity": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-jumeirah-park#service"
      }
    },
    {
      "@type": "ImageObject",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-jumeirah-park#primaryimage",
      "url": "https://noblemoversandpackersdubai.ae/images/movers-in-jumeirah-park-villa.webp",
      "contentUrl": "https://noblemoversandpackersdubai.ae/images/movers-in-jumeirah-park-villa.webp",
      "caption": "Noble Movers and Packers truck outside a Jumeirah Park villa"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-jumeirah-park#breadcrumb",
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
          "name": "Movers and Packers in Jumeirah Park",
          "item": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-jumeirah-park"
        }
      ]
    },
    {
      "@type": "Service",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-jumeirah-park#service",
      "name": "Movers and Packers in Jumeirah Park",
      "serviceType": "Moving and Packing Services",
      "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-jumeirah-park",
      "provider": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Jumeirah Park",
        "containedInPlace": {
          "@type": "City",
          "name": "Dubai",
          "containedInPlace": {
            "@type": "Country",
            "name": "United Arab Emirates"
          }
        }
      },
      "description": "Movers in Jumeirah Park for Legacy, Regional and Heritage villas. Nakheel permit papers ready, garden items, fixed price. Call +971 52 484 8007.",
      "mainEntityOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-jumeirah-park#webpage"
      },
      "image": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-jumeirah-park#primaryimage"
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
        "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-jumeirah-park",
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
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-jumeirah-park#faq",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-jumeirah-park#webpage"
      },
      "mainEntity": [
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-jumeirah-park#question-1",
          "name": "How long does the Nakheel permit take for Jumeirah Park?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nakheel asks you to apply at least 24 hours before the move. Apply as soon as your date is fixed, so there is time to fix any missing document."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-jumeirah-park#question-2",
          "name": "Can you move trampolines and garden furniture?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We dismantle trampolines and swing sets, wrap outdoor furniture and move planters."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-jumeirah-park#question-3",
          "name": "How many days does a Jumeirah Park villa move take?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Many villas move in one day. Larger homes or ones with a lot of fragile items may need a packing day first. We confirm after the survey."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-jumeirah-park#question-4",
          "name": "Do you move townhouses in Jumeirah Park?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Jumeirah Park is almost entirely standalone villas. If your home is a smaller unit, the survey and price work the same way."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-jumeirah-park#question-5",
          "name": "Can you move us to JLT or Al Furjan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Both are close by. JLT towers and Al Furjan buildings need their own move forms and lift bookings."
          }
        }
      ]
    }
  ]
};

export default function MoversAndPackersInJumeirahParkPage() {
  return (
    <>
<JsonLd data={schema} />
<Hero
title={<>Movers <span className="text-primary">in Jumeirah Park</span></>}
media={<SiteImage file="movers-in-jumeirah-park-villa.webp" alt="Noble Movers and Packers truck outside a Jumeirah Park villa" ratio="3/2" sizes="(min-width: 1024px) 560px, 100vw" eager />}
actions={<>
<Button action="whatsapp" size="md">Get a Free Moving Quote</Button>
<Button action="call" size="md" variant="dark">Call Now</Button>
</>}
>
<p>Noble Movers and Packers moves villas in Jumeirah Park, the Nakheel villa community between Sheikh Zayed Road, Jumeirah Islands and Al Furjan. Jumeirah Park is almost all standalone villas with gardens, in three main styles: Legacy, Regional and Heritage. A move here depends on two things: getting the Nakheel move permit approved, and handling a large amount of garden and outdoor furniture. We survey every villa and give you one fixed written price.</p>
<p>Families across Jumeirah Park rely on our Dubai Municipality-licensed crews—backed by more than 2,500 completed moves since 2018, a 4.9 rating from over 700 customer reviews, and cargo and transit insurance included as standard.</p>
</Hero>
<TrustBarMarquee />
<SplitRow id="jumeirah-park-at-a-glance-for-movers" heading="Jumeirah Park at a glance for movers">
<TableBox label="Jumeirah Park at a glance for movers">
<table>
<thead><tr><th scope="col">What you need to know</th><th scope="col">Jumeirah Park</th></tr></thead>
<tbody>
<tr><th scope="row">Homes</th><td>Standalone 3 to 5 bedroom villas in Legacy, Regional and Heritage styles</td></tr>
<tr><th scope="row">Master developer</th><td>Nakheel</td></tr>
<tr><th scope="row">Permit</th><td>Nakheel move-in or move-out permit, applied for by the resident through the My Nakheel app or website</td></tr>
<tr><th scope="row">Lead time</th><td>Apply at least 24 hours before the move</td></tr>
<tr><th scope="row">What Noble sends</th><td>Trade licence copy, truck plate, crew names</td></tr>
<tr><th scope="row">Neighbours</th><td>Jumeirah Islands, Al Furjan, Discovery Gardens, <Link href="/movers-and-packers-in-jlt" className="link">JLT</Link></td></tr>
<tr><th scope="row">Our trucks</th><td>Closed 3-ton trucks</td></tr>
</tbody>
</table>
</TableBox>
</SplitRow>
<Band id="legacy-regional-and-heritage-villas-what-changes" tone="neutral" heading="Legacy, Regional and Heritage villas: what changes for the move" intro={<>
<p>Each villa style has its own floor plan, from the position of the staircase to the size of the living areas and the way the garden wraps around the house. That changes how many crew members we need, which pieces must be dismantled and how long the carry is from the street to each room. We check the layout during the survey, so the crew arrives knowing the house.</p>
<p>Tell us your villa style and street when you enquire. If you are not sure of the style, the plot number is enough.</p>
</>} />
<Band id="gardens-and-outdoor-furniture" heading="Gardens and outdoor furniture" intro={<>
<p>Jumeirah Park villas come with large gardens, and families use them. Outdoor sofas and dining sets, loungers, large planters, barbecues, trampolines and swing sets are all part of a typical move here. We dismantle play equipment and label the parts, wrap outdoor furniture separately from indoor pieces, and move planters full or empty depending on their size.</p>
</>} />
<SplitRow id="how-the-nakheel-move-permit-works-in-jumeirah-pa" tone="neutral" heading="How the Nakheel move permit works in Jumeirah Park" intro={<>
<p>You apply for the permit; Noble does not apply on your behalf. The application asks for your moving company&apos;s details, and we send them in time for your application.</p>
</>}>
<ul role="list" className="grid grid-cols-1 gap-4">
<IconRow heading="What you arrange" icon={Users} tone="white">
<ul>
<li>The move-in or move-out permit through the My Nakheel app or Nakheel&apos;s website, at least 24 hours ahead.</li>
<li>Emirates ID, passport and visa copy for expatriates, and Ejari for tenants or the title deed for owners.</li>
<li>For move-ins, the villa details and the recent DEWA bill the application asks for.</li>
</ul>
</IconRow>
<IconRow heading="What Noble sends" icon={Users} tone="white">
<ul>
<li>Our trade licence copy.</li>
<li>The truck plate and crew names.</li>
<li>An arrival time matched to your permit.</li>
</ul>
<p>See our <Link href="/blog/building-noc-and-moving-permit-guide" className="link">building NOC and moving permit guide</Link> for the general Dubai process.</p>
</IconRow>
</ul>
<CtaBar><strong>Send us your Jumeirah Park street, villa number and move date.</strong> Call <a href="tel:+971524848007" className="link">+971 52 484 8007</a>, <a href="https://wa.me/971524848007?text=Hi%20Noble%20Movers%2C%20I%20need%20a%20moving%20quote." className="link">WhatsApp us</a> or email <a href="mailto:noblemoversandpackers@gmail.com" className="link">noblemoversandpackers@gmail.com</a>. We answer 24 hours a day.</CtaBar>
</SplitRow>
<Band id="how-much-does-a-move-in-jumeirah-park-cost" heading="How much does a move in Jumeirah Park cost?" intro={<>
<p>Every Jumeirah Park villa is quoted after a complimentary in-person or video survey, giving you a single written price with no hidden extras. That figure covers packing materials, crew, 3-ton trucks, dismantling and reassembly. Curtain hanging, TV mounting, AC disconnection and art crating are listed separately in the same quote.</p>
<p>The main factors in Jumeirah Park are the villa style and size, the amount of garden furniture and play equipment, the number of truck loads and the distance to your new home. For apartments elsewhere in Dubai, our prices start from AED 550 for a studio, AED 800 for one bedroom, AED 1,350 for two and AED 1,550 for three.</p>
</>} />
<Band id="how-moving-day-runs-in-jumeirah-park" tone="neutral" heading="How moving day runs in Jumeirah Park" intro={<>
<ol>
<li>We confirm your permit is approved and send crew details.</li>
<li>The crew checks in and parks at your villa.</li>
<li>Floors, stair rails and door frames are protected.</li>
<li>Garden items are packed and loaded first, then the house, room by room.</li>
<li>At the new home, everything is rebuilt, placed and checked with you.</li>
</ol>
</>} />
<Band id="summer-moves-in-jumeirah-park" heading="Summer moves in Jumeirah Park" intro={<>
<p>From May to October we start early and pack the garden first, while it is still cool. The truck stays closed between loads. Electronics, medicines, candles and plants are loaded last and carried in first.</p>
</>} />
<Band id="services-we-provide-in-jumeirah-park" tone="neutral" heading="Services we provide in Jumeirah Park">
<CardGrid cols={2}>
<Card heading="Villa movers in Jumeirah Park" tone="white" icon={House}>
<p>Full villa moves with packing, dismantling and setup. See <Link href="/villa-movers-in-dubai" className="link">villa movers in Dubai</Link>.</p>
</Card>
<Card heading="House shifting" tone="white" icon={House}>
<p>Moves within Jumeirah Park, to Jumeirah Islands, Al Furjan, Dubai Hills or anywhere in the UAE.</p>
</Card>
<Card heading="Garden and play equipment" tone="white" icon={Fence}>
<p>Outdoor furniture, planters, trampolines and swing sets, dismantled and rebuilt.</p>
</Card>
<Card heading="Setup extras" tone="white" icon={Wrench}>
<p>Curtain hanging, TV mounting and AC disconnection and reconnection.</p>
</Card>
</CardGrid>
</Band>
<Band id="why-choose-noble-movers-in-jumeirah-park" tone="white" heading="Why Choose Noble Movers in Jumeirah Park?" intro={<>
<p>Jumeirah Park is a Nakheel community of standalone 3 to 5 bedroom villas in Legacy, Regional and Heritage styles, almost all with private gardens. Here is how Noble handles a move here.</p>
</>}>
<CardGrid cols={3}>
<Card heading="Legacy, Regional or Heritage" tone="neutral" icon={House}>
<p>Each villa style has its own layout and staircase. We survey your home so the crew size and dismantling plan fit it.</p>
</Card>
<Card heading="Nakheel Permit Details on Time" tone="neutral" icon={FileCheck}>
<p>You apply through My Nakheel at least 24 hours before the move. We supply our trade licence copy, truck plate and crew names in time for your application.</p>
</Card>
<Card heading="Garden and Outdoor Furniture" tone="neutral" icon={Trees}>
<p>Loungers, outdoor dining sets, planters and play equipment are wrapped and loaded separately, so the garden arrives ready to set up.</p>
</Card>
<Card heading="Handyman Extras for the New Villa" tone="neutral" icon={Wrench}>
<p>Curtain fitting, TV mounting and AC disconnection can be added to your booking, so the house feels finished sooner.</p>
</Card>
<Card heading="Fixed Written Price" tone="neutral" icon={ReceiptText}>
<p>Every villa is priced after a free survey, in person or by video. The figure includes packing, crew, 3-ton trucks, dismantling and reassembly.</p>
</Card>
<Card heading="Licensed, Insured, Proven" tone="neutral" icon={BadgeCheck}>
<p>Licensed by Dubai Municipality, with cargo and transit insurance on every move, 2,500+ moves since 2018 and a 4.9 rating from 700+ reviews. Support runs 24/7.</p>
</Card>
</CardGrid>
<p className="mt-8 text-base leading-relaxed">Comparing options across the wider coastal belt or planning a larger relocation? Explore our <Link href="/movers-and-packers-in-jumeirah" className="link">movers and packers in Jumeirah</Link> page or review our full <Link href="/villa-movers-in-dubai" className="link">villa movers in Dubai</Link> service.</p>
</Band>
<ReviewsSection heading="What Jumeirah Park customers say about Noble Movers and Packers" />
<FaqAccordion heading="Frequently asked questions about movers and packers in Jumeirah Park"
footer={<>
<h3 className="text-lg sm:text-xl">Nearby areas</h3>
<div className="mt-4 flex flex-wrap gap-3">
<Button action="link" href="/movers-and-packers-in-al-furjan" variant="outline" size="md">Movers in Al Furjan</Button>
<Button action="link" href="/movers-and-packers-in-dubai-marina" variant="outline" size="md">Movers in Dubai Marina</Button>
<Button action="link" href="/movers-and-packers-in-jumeirah-golf-estates" variant="outline" size="md">Movers in Jumeirah Golf Estates</Button>
<Button action="link" href="/movers-and-packers-in-dubai-hills-estate" variant="outline" size="md">Movers in Dubai Hills Estate</Button>
<Button action="link" href="/areas-we-serve" variant="outline" size="md">All areas we serve</Button>
</div>
</>}
>
<FaqItem question="How long does the Nakheel permit take for Jumeirah Park?" open>
<p>Nakheel asks you to apply at least 24 hours before the move. Apply as soon as your date is fixed, so there is time to fix any missing document.</p>
</FaqItem>
<FaqItem question="Can you move trampolines and garden furniture?">
<p>Yes. We dismantle trampolines and swing sets, wrap outdoor furniture and move planters.</p>
</FaqItem>
<FaqItem question="How many days does a Jumeirah Park villa move take?">
<p>Many villas move in one day. Larger homes or ones with a lot of fragile items may need a packing day first. We confirm after the survey.</p>
</FaqItem>
<FaqItem question="Do you move townhouses in Jumeirah Park?">
<p>Jumeirah Park is almost entirely standalone villas. If your home is a smaller unit, the survey and price work the same way.</p>
</FaqItem>
<FaqItem question="Can you move us to JLT or Al Furjan?">
<p>Yes. Both are close by. JLT towers and Al Furjan buildings need their own move forms and lift bookings.</p>
</FaqItem>
</FaqAccordion>
<section className="px-4 pb-14 sm:px-6 lg:pb-24"><div className="mx-auto max-w-7xl md:px-10">
<SiteImage file="jumeirah-park-garden-furniture-move.webp" alt="Noble Movers and Packers crew dismantling a trampoline in a Jumeirah Park garden" ratio="8/3" sizes="(min-width: 1280px) 1160px, 100vw" />
</div></section>
<QuoteV2
heading="Get a fixed quote for your Jumeirah Park move."
description={<>Call <a href="tel:+971524848007" className="link">+971 52 484 8007</a>, <a href="https://wa.me/971524848007?text=Hi%20Noble%20Movers%2C%20I%20need%20a%20moving%20quote." className="link">WhatsApp us</a> or email <a href="mailto:noblemoversandpackers@gmail.com" className="link">noblemoversandpackers@gmail.com</a>. We answer 24 hours a day.</>}
actions={<Button action="whatsapp" size="md">WhatsApp Us</Button>}
/>
    </>
  );
}
