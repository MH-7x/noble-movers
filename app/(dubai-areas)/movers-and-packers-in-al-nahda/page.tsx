import { ArrowUpDown, BadgeCheck, CircleCheck, Clock, FileCheck, MapPin, PackageOpen, ReceiptText, Truck, Wrench } from "lucide-react";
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
  title: "Movers and Packers in Al Nahda Dubai | From AED 550",
  description: "Movers and packers in Al Nahda 1 and 2, Dubai. Apartment moves from AED 550 with packing, truck and a fixed written price. Call +971 52 484 8007.",
  canonical: "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-nahda",
  image: "https://noblemoversandpackersdubai.ae/images/movers-and-packers-in-al-nahda-dubai.webp",
  imageAlt: "Noble Movers and Packers crew carrying labelled boxes out of an apartment building in Al Nahda, Dubai",
  type: "article",
});

/** Page JSON-LD, from section 3 of 60-movers-and-packers-in-al-nahda.md. */
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-nahda#webpage",
      "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-nahda",
      "name": "Movers and Packers in Al Nahda Dubai | From AED 550",
      "description": "Movers and packers in Al Nahda 1 and 2, Dubai. Apartment moves from AED 550 with packing, truck and a fixed written price. Call +971 52 484 8007.",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/#website"
      },
      "publisher": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "inLanguage": "en-AE",
      "primaryImageOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-nahda#primaryimage"
      },
      "breadcrumb": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-nahda#breadcrumb"
      },
      "about": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-nahda#service"
      },
      "mainEntity": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-nahda#service"
      }
    },
    {
      "@type": "ImageObject",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-nahda#primaryimage",
      "url": "https://noblemoversandpackersdubai.ae/images/movers-and-packers-in-al-nahda-dubai.webp",
      "contentUrl": "https://noblemoversandpackersdubai.ae/images/movers-and-packers-in-al-nahda-dubai.webp",
      "caption": "Noble Movers and Packers crew carrying labelled boxes out of an apartment building in Al Nahda, Dubai"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-nahda#breadcrumb",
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
          "name": "Movers and Packers in Al Nahda, Dubai",
          "item": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-nahda"
        }
      ]
    },
    {
      "@type": "Service",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-nahda#service",
      "name": "Movers and Packers in Al Nahda, Dubai",
      "serviceType": "Moving and Packing Services",
      "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-nahda",
      "provider": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Al Nahda, Dubai",
        "containedInPlace": {
          "@type": "City",
          "name": "Dubai",
          "containedInPlace": {
            "@type": "Country",
            "name": "United Arab Emirates"
          }
        }
      },
      "description": "Movers and packers in Al Nahda 1 and 2, Dubai. Apartment moves from AED 550 with packing, truck and a fixed written price. Call +971 52 484 8007.",
      "mainEntityOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-nahda#webpage"
      },
      "image": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-nahda#primaryimage"
      },
      "offers": {
        "@type": "Offer",
        "priceCurrency": "AED",
        "price": "550",
        "priceSpecification": {
          "@type": "PriceSpecification",
          "minPrice": 550,
          "priceCurrency": "AED"
        },
        "description": "Studio apartment move from AED 550; 1-bedroom from AED 800; 2-bedroom from AED 1,350; 3-bedroom from AED 1,550. Villas and offices priced after a free survey.",
        "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-nahda",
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
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-nahda#faq",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-nahda#webpage"
      },
      "mainEntity": [
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-nahda#question-1",
          "name": "How much do movers in Al Nahda, Dubai charge?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A studio starts from AED 550, a 1 bedroom from AED 800, a 2 bedroom from AED 1,350 and a 3 bedroom from AED 1,550. Packing materials, crew, truck, dismantling and reassembly are included."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-nahda#question-2",
          "name": "Is this page for Al Nahda in Dubai or Sharjah?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It is for Al Nahda 1 and Al Nahda 2 in Dubai. If your building is on the Sharjah side, tell us when you call, because the route and building rules are different."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-nahda#question-3",
          "name": "Can you move me from Al Nahda, Dubai to Sharjah?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We move homes between emirates. Send both addresses, and we price the route and the access at each end in one written quote."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-nahda#question-4",
          "name": "Do I need a move-out permit in Al Nahda?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Many buildings ask for one, so check with your management office before you fix a date. You make the request, and we send our trade licence, truck plate and crew names for it."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-nahda#question-5",
          "name": "What if my building has no service lift?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Tell us the floor and the lift size. We dismantle large furniture to fit, protect the passenger lift, and work during the hours your building allows. If something has to go by the stairs, we include that in the quote."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-nahda#question-6",
          "name": "Can I get a same-day move in Al Nahda?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It is possible for smaller apartments, subject to availability and permits. Ask your building first whether it can approve the move that day."
          }
        }
      ]
    }
  ]
};

export default function MoversAndPackersInAlNahdaPage() {
  return (
    <>
<JsonLd data={schema} />
<Hero
title={<>Movers and Packers <span className="text-primary">in Al Nahda, Dubai</span></>}
media={<SiteImage file="movers-and-packers-in-al-nahda-dubai.webp" alt="Noble Movers and Packers crew carrying labelled boxes out of an apartment building in Al Nahda, Dubai" ratio="3/2" sizes="(min-width: 1024px) 560px, 100vw" eager />}
actions={<>
<Button action="whatsapp" size="md">WhatsApp Us for a Quote</Button>
<Button action="call" size="md" variant="dark">Call Now</Button>
<Button action="link" href="/movers-and-packers-in-al-nahda#quote" size="md" variant="neutral">Get a Quote by Form</Button>
</>}
>
<p>Noble Movers and Packers moves homes in Al Nahda 1 and Al Nahda 2, Dubai, with studio moves from AED 550. You get one fixed price in writing that includes packing materials, crew, truck, furniture dismantling and reassembly. Tell us your building, floor and moving date for a quote.</p>
<p>We have worked in Dubai since 2018 and completed more than 2,500 moves, with a 4.9 rating from over 700 reviews. Noble is licensed by Dubai Municipality, and cargo and transit insurance comes with every move.</p>
</Hero>
<TrustBarMarquee />
<SplitRow id="are-you-in-al-nahda-1-or-al-nahda-2" heading="Are you in Al Nahda 1 or Al Nahda 2?" intro={<>
<p>Both are in Dubai, next to Al Qusais and close to the Sharjah border. There is also an Al Nahda on the Sharjah side, so please say &quot;Al Nahda, Dubai&quot; and give the building name when you contact us. That way the crew goes to the right address.</p>
</>}>
<TableBox label="Al Nahda 1 and Al Nahda 2 compared" wide>
<table>
<thead><tr><th scope="col"><span className="sr-only">Detail</span></th><th scope="col">Al Nahda 1, Dubai</th><th scope="col">Al Nahda 2, Dubai</th></tr></thead>
<tbody>
<tr><th scope="row">Homes</th><td>Apartments from studios to 4 bedrooms, mostly in low and mid-rise buildings</td><td>Apartments from studios to 3 bedrooms, mostly in mid and high-rise buildings</td></tr>
<tr><th scope="row">Where it is</th><td>Beside Al Qusais and Al Twar, near Al Ittihad Road</td><td>Between Al Nahda 1 and the Al Qusais industrial areas</td></tr>
<tr><th scope="row">Nearby landmarks</th><td>Al Mulla Plaza</td><td>Al Nahda Pond Park, NMC Hospital</td></tr>
<tr><th scope="row">Nearest metro</th><td>Stadium station, Green Line</td><td>Al Nahda and Stadium stations, Green Line</td></tr>
<tr><th scope="row">Ask your building first</th><td>Where the truck can stop and whether furniture fits in the lift</td><td>Service lift slot and loading area</td></tr>
</tbody>
</table>
</TableBox>
</SplitRow>
<Band id="parking-and-loading-in-al-nahda" tone="neutral" heading="Parking and loading in Al Nahda" intro={<>
<p>Parking decides how far everything has to be carried. Many buildings have basement or podium parking for residents, which is usually too low for a moving truck. Visitors use the public bays on the street, and a free one near the door is not guaranteed.</p>
<p>Before moving day, ask the watchman or management office three things:</p>
<ul>
<li>Is there a loading area or a side entrance for movers?</li>
<li>Can a space near the entrance be kept free for the truck?</li>
<li>Are there hours when trucks may not stop there?</li>
</ul>
<p>We use closed 3-ton trucks. If the nearest legal stopping place is down the street, tell us when you ask for the quote. We bring trolleys and plan enough crew for the longer carry.</p>
</>} />
<Band id="lifts-and-building-approval" heading="Lifts and building approval" intro={<>
<p>A newer tower may have a service lift that you have to book. An older building may have only passenger lifts, and management may ask movers to work outside busy times. Large wardrobes and sofas are measured against the lift, then dismantled where needed.</p>
<p>Many buildings also want a move-out or move-in form. You apply as the tenant or owner, usually with your Emirates ID and your Ejari or title deed. Noble does not apply for you. We send our trade licence copy as soon as you book, then the truck plate and crew names in time for the form. The <Link href="/blog/building-noc-and-moving-permit-guide" className="link">building NOC and moving permit guide</Link> lists what buildings commonly ask for.</p>
</>} />
<PriceBand id="al-nahda-moving-prices-by-apartment-size" heading="Al Nahda moving prices by apartment size"
table={<TableBox label="Al Nahda moving prices by apartment size" dark price>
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
<IconRow icon={ReceiptText} tone="dark">
<p>These prices include packing materials, crew, truck, dismantling and reassembly. Four-bedroom apartments are priced after a free survey, in person or by video.</p>
</IconRow>
<IconRow icon={CircleCheck} tone="dark">
<p>The quote can go up with a lot of heavy furniture, a long carry from the street, stairs or a small lift. You can bring it down by packing clothes and books yourself and choosing a midweek or mid-month date. Whatever we agree is written down before the move.</p>
</IconRow>
</>}
cta={<CtaBar><strong>Want a price for your Al Nahda apartment?</strong> Call <a href="tel:+971524848007" className="link">+971 52 484 8007</a>, <a href="https://wa.me/971524848007?text=Hi%20Noble%20Movers%2C%20I%20need%20a%20moving%20quote." className="link">WhatsApp us</a> or email <a href="mailto:noblemoversandpackers@gmail.com" className="link">noblemoversandpackers@gmail.com</a>. We answer 24 hours a day.</CtaBar>} />
<SplitRow id="apartment-moves-in-al-nahda-from-packing-to-setu" heading="Apartment moves in Al Nahda, from packing to setup">
<ul role="list" className="grid grid-cols-1 gap-4">
<IconRow heading="Before the move" icon={Clock}>
<p>Send photos or a short video of each room, and point out anything heavy or fragile. We confirm the crew, the truck and the written price from that. Leases often end around the same dates, so book early if you need to move at the end of the month.</p>
</IconRow>
<IconRow heading="On the day" icon={PackageOpen}>
<ol>
<li>The crew protects the lift, the corridor and your floors.</li>
<li>Boxes are packed and labelled by room, and kitchen items are wrapped one by one.</li>
<li>Beds and wardrobes are dismantled, with the screws bagged and labelled.</li>
<li>The truck is loaded with heavy items at the bottom and fragile boxes last.</li>
<li>At the new home we rebuild the furniture and place everything room by room.</li>
</ol>
</IconRow>
<IconRow heading="Extras you can add" icon={Wrench}>
<p>We can hang curtains, mount a TV or disconnect an AC unit. Ask when you book, so the work and its cost are in your quote. See our <Link href="/apartment-movers-in-dubai" className="link">apartment movers in Dubai</Link> page for more on packing and setup.</p>
</IconRow>
</ul>
</SplitRow>
<Band id="moving-out-of-al-nahda-to-another-part-of-dubai" tone="neutral" heading="Moving out of Al Nahda to another part of Dubai" intro={<>
<p>People who leave Al Nahda often stay on this side of the city, in Deira, Mirdif, Al Warqa or Nad Al Hamar. A move into a villa community may need a gate pass as well as a building form, and the new address can have different truck hours. Give us both addresses at the start, because access at the second one affects the price as much as the first.</p>
<p>Al Ittihad Road carries commuter traffic between Dubai and Sharjah. We avoid the morning and evening peaks where your building&apos;s hours allow it. In summer, from May to October, we start early for the heat too, and load candles, medicines and electronics last so they come off first.</p>
</>} />
<Band id="why-choose-noble-movers-in-al-nahda" heading="Why Choose Noble Movers in Al Nahda?" intro={<>
<p>Al Nahda moves are mostly apartment moves, where parking, lift size and building hours shape the day. We ask about them before we price the job.</p>
</>}>
<CardGrid cols={3}>
<Card heading="Al Nahda 1 and 2 Covered" tone="neutral" icon={MapPin}>
<p>We move homes in both Dubai districts and confirm the building name first, so there is no mix-up with Al Nahda in Sharjah.</p>
</Card>
<Card heading="Parking Sorted Early" tone="neutral" icon={Truck}>
<p>You ask the building where the truck may stop. We bring the trolleys and crew that distance needs.</p>
</Card>
<Card heading="Furniture That Fits the Lift" tone="neutral" icon={ArrowUpDown}>
<p>Beds, wardrobes and large sofas are measured, dismantled where needed and rebuilt in the new home.</p>
</Card>
<Card heading="Papers for the Building" tone="neutral" icon={FileCheck}>
<p>Our trade licence copy comes when you book. The truck plate and crew names follow in time for your form.</p>
</Card>
<Card heading="Prices You Can See" tone="neutral" icon={ReceiptText}>
<p>Studios start from AED 550 and 1 bedrooms from AED 800. Your own price is fixed in writing before moving day.</p>
</Card>
<Card heading="Licensed and Insured" tone="neutral" icon={BadgeCheck}>
<p>We have a Dubai Municipality licence, 2,500+ completed moves and cargo and transit insurance on every one.</p>
</Card>
</CardGrid>
</Band>
<ReviewsSection heading="What Al Nahda customers say about Noble Movers and Packers" />
<FaqAccordion heading="Frequently asked questions about movers in Al Nahda, Dubai"
footer={<>
<h3 className="text-lg sm:text-xl">Nearby areas</h3>
<div className="mt-4 flex flex-wrap gap-3">
<Button action="link" href="/movers-and-packers-in-deira" variant="outline" size="md">Movers in Deira</Button>
<Button action="link" href="/movers-and-packers-in-mirdif" variant="outline" size="md">Movers in Mirdif</Button>
<Button action="link" href="/movers-and-packers-in-al-warqa" variant="outline" size="md">Movers in Al Warqa</Button>
<Button action="link" href="/movers-and-packers-in-nad-al-hamar" variant="outline" size="md">Movers in Nad Al Hamar</Button>
<Button action="link" href="/areas-we-serve" variant="outline" size="md">All areas we serve</Button>
</div>
</>}
>
<FaqItem question="How much do movers in Al Nahda, Dubai charge?" open>
<p>A studio starts from AED 550, a 1 bedroom from AED 800, a 2 bedroom from AED 1,350 and a 3 bedroom from AED 1,550. Packing materials, crew, truck, dismantling and reassembly are included.</p>
</FaqItem>
<FaqItem question="Is this page for Al Nahda in Dubai or Sharjah?">
<p>It is for Al Nahda 1 and Al Nahda 2 in Dubai. If your building is on the Sharjah side, tell us when you call, because the route and building rules are different.</p>
</FaqItem>
<FaqItem question="Can you move me from Al Nahda, Dubai to Sharjah?">
<p>Yes. We move homes between emirates. Send both addresses, and we price the route and the access at each end in one written quote.</p>
</FaqItem>
<FaqItem question="Do I need a move-out permit in Al Nahda?">
<p>Many buildings ask for one, so check with your management office before you fix a date. You make the request, and we send our trade licence, truck plate and crew names for it.</p>
</FaqItem>
<FaqItem question="What if my building has no service lift?">
<p>Tell us the floor and the lift size. We dismantle large furniture to fit, protect the passenger lift, and work during the hours your building allows. If something has to go by the stairs, we include that in the quote.</p>
</FaqItem>
<FaqItem question="Can I get a same-day move in Al Nahda?">
<p>It is possible for smaller apartments, subject to availability and permits. Ask your building first whether it can approve the move that day.</p>
</FaqItem>
</FaqAccordion>
<section className="px-4 pb-14 sm:px-6 lg:pb-24"><div className="mx-auto max-w-7xl md:px-10">
<SiteImage file="al-nahda-dubai-apartment-packing.webp" alt="Noble Movers and Packers crew wrapping a sofa in an Al Nahda apartment in Dubai" ratio="8/3" sizes="(min-width: 1280px) 1160px, 100vw" />
</div></section>
<QuoteV2
heading="Get a fixed quote for your Al Nahda, Dubai move."
description={<>Call <a href="tel:+971524848007" className="link">+971 52 484 8007</a>, <a href="https://wa.me/971524848007?text=Hi%20Noble%20Movers%2C%20I%20need%20a%20moving%20quote." className="link">WhatsApp us</a> or email <a href="mailto:noblemoversandpackers@gmail.com" className="link">noblemoversandpackers@gmail.com</a>. We answer 24 hours a day.</>}
actions={<Button action="whatsapp" size="md">WhatsApp Us</Button>}
/>
    </>
  );
}
