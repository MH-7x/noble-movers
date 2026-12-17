import { BadgeCheck, Building2, CircleCheck, Clock, House, ReceiptText, Star } from "lucide-react";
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
  title: "Movers and Packers in Al Warqa | House Shifting from AED 550",
  description: "Movers in Al Warqa for house shifting, villas and apartments. Fixed prices from AED 550, same-day moves subject to availability and permits. Call now.",
  canonical: "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-warqa",
  image: "https://noblemoversandpackersdubai.ae/images/movers-in-al-warqa-house-shifting.webp",
  imageAlt: "Noble Movers and Packers crew loading furniture into a 3-ton truck in Al Warqa",
  type: "article",
});

/** Page JSON-LD, from section 3 of dub-content/53-movers-and-packers-in-al-warqa.md. */
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-warqa#webpage",
      "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-warqa",
      "name": "Movers and Packers in Al Warqa | House Shifting from AED 550",
      "description": "Movers in Al Warqa for house shifting, villas and apartments. Fixed prices from AED 550, same-day moves subject to availability and permits. Call now.",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/#website"
      },
      "publisher": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "inLanguage": "en-AE",
      "primaryImageOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-warqa#primaryimage"
      },
      "breadcrumb": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-warqa#breadcrumb"
      },
      "about": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-warqa#service"
      },
      "mainEntity": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-warqa#service"
      }
    },
    {
      "@type": "ImageObject",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-warqa#primaryimage",
      "url": "https://noblemoversandpackersdubai.ae/images/movers-in-al-warqa-house-shifting.webp",
      "contentUrl": "https://noblemoversandpackersdubai.ae/images/movers-in-al-warqa-house-shifting.webp",
      "caption": "Noble Movers and Packers crew loading furniture into a 3-ton truck in Al Warqa"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-warqa#breadcrumb",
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
          "name": "Movers and Packers in Al Warqa",
          "item": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-warqa"
        }
      ]
    },
    {
      "@type": "Service",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-warqa#service",
      "name": "Movers and Packers in Al Warqa",
      "serviceType": "Moving and Packing Services",
      "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-warqa",
      "provider": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Al Warqa",
        "containedInPlace": {
          "@type": "City",
          "name": "Dubai",
          "containedInPlace": {
            "@type": "Country",
            "name": "United Arab Emirates"
          }
        }
      },
      "description": "Movers in Al Warqa for house shifting, villas and apartments. Fixed prices from AED 550, same-day moves subject to availability and permits. Call now.",
      "mainEntityOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-warqa#webpage"
      },
      "image": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-warqa#primaryimage"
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
        "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-warqa",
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
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-warqa#faq",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-warqa#webpage"
      },
      "mainEntity": [
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-warqa#question-1",
          "name": "What is the cheapest way to move a 1 bedroom in Al Warqa?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Our 1-bedroom move starts from AED 800 and already includes packing materials, crew, truck, dismantling and reassembly. Packing some boxes yourself before the day can shorten the job."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-warqa#question-2",
          "name": "Can you move me today in Al Warqa?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Often, subject to availability and permits. For an apartment, your building has to approve the move. Call us to check."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-warqa#question-3",
          "name": "Why do villas need a survey?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Two villas with the same bedroom count can hold very different amounts of furniture. The survey lets us give you one fixed price that will not change on the day."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-warqa#question-4",
          "name": "Which parts of Al Warqa do you cover?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "All of Al Warqa, including Al Warqa 1, 2, 3 and 4."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-warqa#question-5",
          "name": "Can you move us from Al Warqa to Sharjah?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We move households from Dubai to Sharjah and the other emirates. See our movers in Sharjah page."
          }
        }
      ]
    }
  ]
};

export default function MoversAndPackersInAlWarqaPage() {
  return (
    <>
<JsonLd data={schema} />
<Hero
title={<>Movers <span className="text-primary">in Al Warqa</span></>}
media={<SiteImage file="movers-in-al-warqa-house-shifting.webp" alt="Noble Movers and Packers crew loading furniture into a 3-ton truck in Al Warqa" ratio="3/2" sizes="(min-width: 1024px) 560px, 100vw" eager />}
actions={<>
<Button action="whatsapp" size="md">Get a Free Moving Quote</Button>
<Button action="call" size="md" variant="dark">Call Now</Button>
</>}
>
<p>Noble Movers and Packers handles house shifting, villa moves and apartment moves in Al Warqa, the residential area south of Mirdif, bounded by Sheikh Mohammed Bin Zayed Road (E311) and Ras Al Khor Road (E44), sometimes written Al Warqaa. Al Warqa is mostly villas, with apartment buildings in its newer parts, and most people who search for movers here want a clear price first. Our apartment prices are fixed and published below, and villas get one fixed written price after a free survey.</p>
<p>Backed by a Dubai Municipality licence and cargo and transit insurance on every job, Noble has completed over 2,500 moves since 2018 and holds a 4.9 rating from more than 700 customer reviews.</p>
</Hero>
<TrustBarMarquee />
<PriceBand id="house-shifting-in-al-warqa-fixed-prices" heading="House shifting in Al Warqa: fixed prices"
table={<TableBox label="House shifting in Al Warqa: fixed prices" dark price>
<table>
<thead><tr><th scope="col">Home size</th><th scope="col" className="pr-0 text-right">Starting price</th></tr></thead>
<tbody>
<tr><th scope="row">Studio</th><td className="pr-0 text-right font-heading font-bold sm:whitespace-nowrap">from AED 550</td></tr>
<tr><th scope="row">1 bedroom</th><td className="pr-0 text-right font-heading font-bold sm:whitespace-nowrap">from AED 800</td></tr>
<tr><th scope="row">2 bedroom</th><td className="pr-0 text-right font-heading font-bold sm:whitespace-nowrap">from AED 1,350</td></tr>
<tr><th scope="row">3 bedroom</th><td className="pr-0 text-right font-heading font-bold sm:whitespace-nowrap">from AED 1,550</td></tr>
<tr><th scope="row">Villa</th><td className="pr-0 text-right font-heading font-bold sm:whitespace-nowrap">Fixed written price after a free survey</td></tr>
</tbody>
</table>
</TableBox>}
side={<>
<IconRow icon={CircleCheck} tone="dark">
<p>Every price includes packing materials, crew, truck, dismantling and reassembly. If you are looking for cheap movers in Al Warqa, compare what each quote includes. A lower number that leaves out boxes, wrapping or reassembly usually ends up higher once those are added on the day. We write our price down before the move, and it does not change for anything we saw on the survey.</p>
</IconRow>
</>}
cta={<CtaBar><strong>Send us your Al Warqa address, home size and move date.</strong> Call <a href="tel:+971524848007" className="link">+971 52 484 8007</a>, <a href="https://wa.me/971524848007?text=Hi%20Noble%20Movers%2C%20I%20need%20a%20moving%20quote." className="link">WhatsApp us</a> or email <a href="mailto:noblemoversandpackers@gmail.com" className="link">noblemoversandpackers@gmail.com</a>. We answer 24 hours a day.</CtaBar>} />
<SplitRow id="al-warqa-at-a-glance-for-movers" heading="Al Warqa at a glance for movers">
<TableBox label="Al Warqa at a glance for movers">
<table>
<thead><tr><th scope="col">What you need to know</th><th scope="col">Al Warqa</th></tr></thead>
<tbody>
<tr><th scope="row">Districts</th><td>Al Warqa 1, 2, 3 and 4</td></tr>
<tr><th scope="row">Homes</th><td>Mostly standalone and semi-detached villas, with apartment buildings in the newer parts</td></tr>
<tr><th scope="row">Permits</th><td>Usually none for villas on open streets; building move forms for apartments</td></tr>
<tr><th scope="row">Main roads</th><td>Sheikh Mohammed Bin Zayed Road (E311), Ras Al Khor Road (E44)</td></tr>
<tr><th scope="row">Neighbours</th><td>Mirdif, Nad Al Hamar, Al Warsan, International City</td></tr>
<tr><th scope="row">Our trucks</th><td>Closed 3-ton trucks</td></tr>
</tbody>
</table>
</TableBox>
</SplitRow>
<SplitRow id="homes-in-al-warqa-and-what-each-move-involves" tone="neutral" heading="Homes in Al Warqa and what each move involves">
<ul role="list" className="grid grid-cols-1 gap-4">
<IconRow heading="Villa movers in Al Warqa" icon={House} tone="white">
<p>Al Warqa villas are family homes with several bedrooms, a majlis, maids&apos; quarters and a garden. Volume is the main factor, so we survey before quoting. Heavy majlis furniture and large wardrobes are dismantled where possible and padded. Garden sets, planters and play equipment are wrapped and loaded separately.</p>
</IconRow>
<IconRow heading="Apartment movers in Al Warqa" icon={Building2} tone="white">
<p>Apartment buildings in Al Warqa need a move form and a service lift booking from the building management. You apply; we send our trade licence copy as soon as you book, and the truck plate and crew names in time for your application. Our guide on <Link href="/blog/how-to-prepare-for-an-apartment-move" className="link">how to prepare for an apartment move</Link> covers the week before.</p>
</IconRow>
</ul>
</SplitRow>
<Band id="same-day-moves-in-al-warqa" heading="Same-day moves in Al Warqa" intro={<>
<p>We take same-day moves in Al Warqa, subject to availability and permits. For apartments, that means your building&apos;s approval. Villa moves on open streets need no community permit, so a small villa or a few rooms can sometimes move the same day. Call +971 52 484 8007 with your address and home size, and we will tell you what we can do.</p>
</>} />
<Band id="how-moving-day-runs-in-al-warqa" tone="neutral" heading="How moving day runs in Al Warqa" intro={<>
<ol>
<li>We confirm the date and send crew details.</li>
<li>The truck parks outside your villa or at the building&apos;s loading point.</li>
<li>Floors, door frames and lifts are protected.</li>
<li>Rooms are packed, labelled and loaded in order.</li>
<li>At the new home everything is rebuilt and placed, and packing waste is taken away.</li>
</ol>
</>} />
<Band id="summer-moves-in-al-warqa" heading="Summer moves in Al Warqa" intro={<>
<p>From May to October we start early so the heavy lifting is done before midday. The truck is kept closed between loads. Electronics, medicines, perfumes, candles and plants are loaded last and carried in first, so they spend as little time as possible in the heat.</p>
</>} />
<Band id="services-we-provide-in-al-warqa" tone="neutral" heading="Services we provide in Al Warqa" intro={<>
<ul>
<li>House shifting and villa moving, see <Link href="/house-movers-in-dubai" className="link">house movers in Dubai</Link>.</li>
<li>Apartment moves at fixed prices.</li>
<li>Furniture moving and reassembly, see <Link href="/furniture-movers-in-dubai" className="link">furniture movers in Dubai</Link>.</li>
<li>Budget-friendly moves, see <Link href="/affordable-movers-in-dubai" className="link">affordable movers in Dubai</Link>.</li>
<li>Curtain hanging, TV mounting and AC disconnection and reconnection.</li>
<li>Moves to Sharjah and the other emirates, see <Link href="/movers-in-sharjah" className="link">movers in Sharjah</Link>.</li>
</ul>
</>} />
<Band id="why-choose-noble-movers-in-al-warqa" tone="white" heading="Why Choose Noble Movers in Al Warqa?" intro={<>
<p>Al Warqa is mostly family villas south of Mirdif, with apartment buildings in its newer parts, and most people here want a clear price before anything else. Noble gives one, in writing.</p>
</>}>
<CardGrid cols={3}>
<Card heading="Clear Prices Up Front" tone="neutral" icon={ReceiptText}>
<p>Apartments follow fixed starting prices that include materials, crew, truck, dismantling and reassembly. Villas get one fixed written figure after a free survey.</p>
</Card>
<Card heading="Villas With Majlis and Maids' Quarters" tone="neutral" icon={House}>
<p>Al Warqa villas often have a majlis, maids&apos; quarters and a garden. Heavy furniture is dismantled where possible and padded, and garden items are loaded separately.</p>
</Card>
<Card heading="Apartments in Newer Al Warqa" tone="neutral" icon={Building2}>
<p>Apartment buildings need a move form and a service lift booking. You apply; we send our licence copy when you book, and the truck plate and crew names in time.</p>
</Card>
<Card heading="Same-Day Moves, Honestly Assessed" tone="neutral" icon={Clock}>
<p>Same-day moves are possible, subject to availability and permits. Villas on open streets need no community permit, so a small move can sometimes go the same day.</p>
</Card>
<Card heading="No Low Quote That Grows Later" tone="neutral" icon={BadgeCheck}>
<p>A cheap price that leaves out boxes, wrapping or reassembly usually ends up higher on the day. Ours includes them, and it does not change for anything we saw.</p>
</Card>
<Card heading="2,500 Moves, 4.9 Rating" tone="neutral" icon={Star}>
<p>Operating since 2018, licensed by Dubai Municipality and insured for cargo and transit on every move, with a 4.9 rating from 700+ reviews and support 24/7.</p>
</Card>
</CardGrid>
</Band>
<ReviewsSection heading="What Al Warqa customers say about Noble Movers and Packers" />
<FaqAccordion heading="Frequently asked questions about movers and packers in Al Warqa"
footer={<>
<h3 className="text-lg sm:text-xl">Nearby areas</h3>
<div className="mt-4 flex flex-wrap gap-3">
<Button action="link" href="/movers-and-packers-in-mirdif" variant="outline" size="md">Movers in Mirdif</Button>
<Button action="link" href="/movers-and-packers-in-nad-al-hamar" variant="outline" size="md">Movers in Nad Al Hamar</Button>
<Button action="link" href="/movers-and-packers-in-dubai-silicon-oasis" variant="outline" size="md">Movers in Dubai Silicon Oasis</Button>
<Button action="link" href="/movers-and-packers-in-deira" variant="outline" size="md">Movers in Deira</Button>
<Button action="link" href="/areas-we-serve" variant="outline" size="md">All areas we serve</Button>
</div>
</>}
>
<FaqItem question="What is the cheapest way to move a 1 bedroom in Al Warqa?" open>
<p>Our 1-bedroom move starts from AED 800 and already includes packing materials, crew, truck, dismantling and reassembly. Packing some boxes yourself before the day can shorten the job.</p>
</FaqItem>
<FaqItem question="Can you move me today in Al Warqa?">
<p>Often, subject to availability and permits. For an apartment, your building has to approve the move. Call us to check.</p>
</FaqItem>
<FaqItem question="Why do villas need a survey?">
<p>Two villas with the same bedroom count can hold very different amounts of furniture. The survey lets us give you one fixed price that will not change on the day.</p>
</FaqItem>
<FaqItem question="Which parts of Al Warqa do you cover?">
<p>All of Al Warqa, including Al Warqa 1, 2, 3 and 4.</p>
</FaqItem>
<FaqItem question="Can you move us from Al Warqa to Sharjah?">
<p>Yes. We move households from Dubai to Sharjah and the other emirates. See our <Link href="/movers-in-sharjah" className="link">movers in Sharjah</Link> page.</p>
</FaqItem>
</FaqAccordion>
<section className="px-4 pb-14 sm:px-6 lg:pb-24"><div className="mx-auto max-w-7xl md:px-10">
<SiteImage file="al-warqa-villa-move-banner.webp" alt="Noble Movers and Packers crew carrying wrapped furniture out of an Al Warqa villa" ratio="8/3" sizes="(min-width: 1280px) 1160px, 100vw" />
</div></section>
<QuoteV2
heading="Get a fixed quote for your Al Warqa move."
description={<>Call <a href="tel:+971524848007" className="link">+971 52 484 8007</a>, <a href="https://wa.me/971524848007?text=Hi%20Noble%20Movers%2C%20I%20need%20a%20moving%20quote." className="link">WhatsApp us</a> or email <a href="mailto:noblemoversandpackers@gmail.com" className="link">noblemoversandpackers@gmail.com</a>. We answer 24 hours a day.</>}
actions={<Button action="whatsapp" size="md">WhatsApp Us</Button>}
/>
    </>
  );
}
