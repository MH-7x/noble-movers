import { CircleCheck, Fence, FileCheck, House, ReceiptText, ShieldCheck, Star, Trees, Users } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SiteImage } from "@/components/ui/site-image";
import { TrustBarMarquee } from "@/components/trust/trust-bar-marquee";
import { QuoteV2 } from "@/components/quote/quote-v2";
import { FaqAccordion, FaqItem } from "@/components/faq/faq-accordion";
import { Hero, Band, SplitRow, CardGrid, Card, CtaBar, TableBox, IconRow, Prose } from "@/components/page/blocks";
import { ReviewsSection } from "@/components/reviews/reviews-section";
import { JsonLd } from "@/components/ui/json-ld";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Movers and Packers in Tilal Al Ghaf | Villas & Townhouses",
  description: "Movers and packers in Tilal Al Ghaf for new villas and townhouses. Floor protection, BELONG permit papers, fixed price. Call +971 52 484 8007.",
  canonical: "https://noblemoversandpackersdubai.ae/movers-and-packers-in-tilal-al-ghaf",
  image: "https://noblemoversandpackersdubai.ae/images/movers-and-packers-in-tilal-al-ghaf-new-villa.webp",
  imageAlt: "Noble Movers and Packers crew laying floor protection in a new Tilal Al Ghaf villa",
  type: "article",
});

/** Page JSON-LD, from section 3 of dub-content/39-movers-and-packers-in-tilal-al-ghaf.md. */
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-tilal-al-ghaf#webpage",
      "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-tilal-al-ghaf",
      "name": "Movers and Packers in Tilal Al Ghaf | Villas & Townhouses",
      "description": "Movers and packers in Tilal Al Ghaf for new villas and townhouses. Floor protection, BELONG permit papers, fixed price. Call +971 52 484 8007.",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/#website"
      },
      "publisher": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "inLanguage": "en-AE",
      "primaryImageOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-tilal-al-ghaf#primaryimage"
      },
      "breadcrumb": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-tilal-al-ghaf#breadcrumb"
      },
      "about": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-tilal-al-ghaf#service"
      },
      "mainEntity": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-tilal-al-ghaf#service"
      }
    },
    {
      "@type": "ImageObject",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-tilal-al-ghaf#primaryimage",
      "url": "https://noblemoversandpackersdubai.ae/images/movers-and-packers-in-tilal-al-ghaf-new-villa.webp",
      "contentUrl": "https://noblemoversandpackersdubai.ae/images/movers-and-packers-in-tilal-al-ghaf-new-villa.webp",
      "caption": "Noble Movers and Packers crew laying floor protection in a new Tilal Al Ghaf villa"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-tilal-al-ghaf#breadcrumb",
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
          "name": "Movers and Packers in Tilal Al Ghaf",
          "item": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-tilal-al-ghaf"
        }
      ]
    },
    {
      "@type": "Service",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-tilal-al-ghaf#service",
      "name": "Movers and Packers in Tilal Al Ghaf",
      "serviceType": "Moving and Packing Services",
      "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-tilal-al-ghaf",
      "provider": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Tilal Al Ghaf",
        "containedInPlace": {
          "@type": "City",
          "name": "Dubai",
          "containedInPlace": {
            "@type": "Country",
            "name": "United Arab Emirates"
          }
        }
      },
      "description": "Movers and packers in Tilal Al Ghaf for new villas and townhouses. Floor protection, BELONG permit papers, fixed price. Call +971 52 484 8007.",
      "mainEntityOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-tilal-al-ghaf#webpage"
      },
      "image": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-tilal-al-ghaf#primaryimage"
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
        "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-tilal-al-ghaf",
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
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-tilal-al-ghaf#faq",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-tilal-al-ghaf#webpage"
      },
      "mainEntity": [
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-tilal-al-ghaf#question-1",
          "name": "How do I request a move in Tilal Al Ghaf?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Through Majid Al Futtaim's resident channels, usually the BELONG by MAF app, or by contacting the community team. Attach our trade licence and truck details, which we send when you book."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-tilal-al-ghaf#question-2",
          "name": "How do you protect the floors in a new villa?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We lay runners on every walking route, cover stair rails and door frames, and carry furniture rather than sliding it."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-tilal-al-ghaf#question-3",
          "name": "Can you move us in on handover day?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, if the move request is approved for that date. Many people book a day or two after handover to finish the inspection first."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-tilal-al-ghaf#question-4",
          "name": "Do you cover DAMAC Lagoons as well?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, we move homes there too, but it is a separate community with its own rules. This page only covers Tilal Al Ghaf."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-tilal-al-ghaf#question-5",
          "name": "How much does a villa move cost in Tilal Al Ghaf?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on the size and volume, so we quote after a free survey. You receive one fixed written price."
          }
        }
      ]
    }
  ]
};

export default function MoversAndPackersInTilalAlGhafPage() {
  return (
    <>
<JsonLd data={schema} />
<Hero
title={<>Movers and Packers <span className="text-primary">in Tilal Al Ghaf</span></>}
media={<SiteImage file="movers-and-packers-in-tilal-al-ghaf-new-villa.webp" alt="Noble Movers and Packers crew laying floor protection in a new Tilal Al Ghaf villa" ratio="3/2" sizes="(min-width: 1024px) 560px, 100vw" eager />}
actions={<>
<Button action="whatsapp" size="md">Get a Free Moving Quote</Button>
<Button action="call" size="md" variant="dark">Call Now</Button>
</>}
>
<p>Noble Movers and Packers moves villas and townhouses in Tilal Al Ghaf, Majid Al Futtaim&apos;s lagoon community on Hessa Street, near Al Qudra Road. Many homes here are new, so most of our work is first moves into freshly handed-over houses: protecting new floors and glass, working around contractors and getting through the gate on the right day. You get one fixed written price after a free survey.</p>
<p>Backed by a Dubai Municipality licence and cargo and transit insurance on every job, Noble has completed over 2,500 moves since 2018 and holds a 4.9 rating from 700+ reviews—bringing proven care to newly handed-over Tilal Al Ghaf homes.</p>
</Hero>
<TrustBarMarquee />
<SplitRow id="tilal-al-ghaf-at-a-glance-for-movers" heading="Tilal Al Ghaf at a glance for movers">
<TableBox label="Tilal Al Ghaf at a glance for movers">
<table>
<thead><tr><th scope="col">What you need to know</th><th scope="col">Tilal Al Ghaf</th></tr></thead>
<tbody>
<tr><th scope="row">Homes</th><td>Townhouses and villas in clusters such as Harmony, Elan, Aura and Alaya, plus larger mansions</td></tr>
<tr><th scope="row">Developer and manager</th><td>Majid Al Futtaim</td></tr>
<tr><th scope="row">Move requests</th><td>Made by the resident through MAF&apos;s resident app, BELONG by MAF, or the community team</td></tr>
<tr><th scope="row">What Noble sends</th><td>Trade licence copy, truck plate, crew names</td></tr>
<tr><th scope="row">Main roads</th><td>Hessa Street, Al Qudra Road, Sheikh Mohammed Bin Zayed Road (E311)</td></tr>
<tr><th scope="row">Our trucks</th><td>Closed 3-ton trucks</td></tr>
<tr><th scope="row">Most common job</th><td>First move-in after handover</td></tr>
</tbody>
</table>
</TableBox>
</SplitRow>
<Band id="moving-into-a-newly-handed-over-home" tone="neutral" heading="Moving into a newly handed-over home" intro={<>
<p>New homes bring their own problems. Floors are unmarked, glass balustrades and doors are easy to scratch, and there may still be a painter or an AC technician on site. We handle these moves differently from a standard house shift.</p>
</>}>
<CardGrid cols={3}>
<Card heading="Protecting new finishes" tone="white" icon={CircleCheck}>
<p>Before anything comes in, we lay floor runners from the front door to each room, cover stair rails and wrap door frames. Large pieces are carried in, not dragged, and set down on pads.</p>
</Card>
<Card heading="Working around snags and contractors" tone="white" icon={House}>
<p>If your snag list is still open, tell us which rooms are affected. We place furniture away from walls and fittings that will be reworked, and leave access clear for anyone coming back to finish a job.</p>
</Card>
<Card heading="Setting the house up in one visit" tone="white" icon={House}>
<p>We can assemble new furniture, hang curtains, mount TVs and reconnect appliances and AC units during the same booking, so you do not have to arrange separate trades in your first week.</p>
</Card>
</CardGrid>
</Band>
<SplitRow id="which-tilal-al-ghaf-cluster-are-you-moving-in" heading="Which Tilal Al Ghaf cluster are you moving in?">
<TableBox label="Which Tilal Al Ghaf cluster are you moving in?" wide>
<table>
<thead><tr><th scope="col">Cluster</th><th scope="col">Typical homes</th><th scope="col">What it means for the move</th></tr></thead>
<tbody>
<tr><th scope="row">Harmony</th><td>Villas around the lagoon</td><td>Long garden-side carries; larger outdoor sets</td></tr>
<tr><th scope="row">Elan</th><td>Townhouses</td><td>Staircase work; dismantling for beds and wardrobes</td></tr>
<tr><th scope="row">Aura</th><td>Townhouses</td><td>Similar to Elan: staircase work and dismantling</td></tr>
<tr><th scope="row">Alaya and Elysian Mansions</th><td>Large standalone homes</td><td>Survey always needed; several truck loads</td></tr>
</tbody>
</table>
</TableBox>
<Prose>
<p>Send us the cluster and plot number, and we confirm truck access and parking before the day.</p>
</Prose>
</SplitRow>
<SplitRow id="how-do-move-requests-work-in-tilal-al-ghaf" tone="neutral" heading="How do move requests work in Tilal Al Ghaf?" intro={<>
<p>Tilal Al Ghaf is gated. Security lets a moving truck in only when the resident&apos;s move request is approved for that date. You make the request; Noble does not apply for you.</p>
</>}>
<ul role="list" className="grid grid-cols-1 gap-4">
<IconRow heading="What you arrange" icon={Users} tone="white">
<ul>
<li>The move-in or move-out request through BELONG by MAF or the community team.</li>
<li>The documents the community asks for, normally Emirates ID and the tenancy contract or title deed.</li>
</ul>
</IconRow>
<IconRow heading="What Noble sends" icon={Users} tone="white">
<ul>
<li>Our trade licence copy.</li>
<li>Truck plate and crew names.</li>
<li>A confirmed arrival time that matches your approved slot.</li>
</ul>
</IconRow>
</ul>
<CtaBar><strong>Send us your Tilal Al Ghaf cluster, plot and move date.</strong> Call <a href="tel:+971524848007" className="link">+971 52 484 8007</a>, <a href="https://wa.me/971524848007?text=Hi%20Noble%20Movers%2C%20I%20need%20a%20moving%20quote." className="link">WhatsApp us</a> or email <a href="mailto:noblemoversandpackers@gmail.com" className="link">noblemoversandpackers@gmail.com</a>. We answer 24 hours a day.</CtaBar>
</SplitRow>
<Band id="what-does-a-move-in-tilal-al-ghaf-cost" heading="What does a move in Tilal Al Ghaf cost?" intro={<>
<p>Every Tilal Al Ghaf townhouse and villa is quoted in writing after a free on-site or video survey, with one fixed figure and no hidden extras. That covers packing materials, crew, 3-ton trucks, dismantling and reassembly. For apartments elsewhere in Dubai, our prices start from AED 550 for a studio, AED 800 for one bedroom, AED 1,350 for two bedrooms and AED 1,550 for three bedrooms.</p>
<p>The price here is shaped by the size of the home, the number of truck loads, how far your old home is from Hessa Street, and how much setup work you add, such as curtains, TV mounting or flat-pack assembly.</p>
</>} />
<Band id="how-moving-day-runs-in-tilal-al-ghaf" tone="neutral" heading="How moving day runs in Tilal Al Ghaf" intro={<>
<ol>
<li>We confirm your approval and send crew details the evening before.</li>
<li>The crew checks in at the gate and parks at your plot.</li>
<li>Protection goes down before the first item enters the house.</li>
<li>Furniture is placed room by room using your floor plan, and new items are assembled.</li>
<li>We remove packing waste and walk through the home with you.</li>
</ol>
</>} />
<Band id="summer-moves-in-tilal-al-ghaf" heading="Summer moves in Tilal Al Ghaf" intro={<>
<p>From May to October we start early, so carrying finishes before the hottest part of the day. The truck stays closed between loads. Electronics, medicines, candles and plants are loaded last and unloaded first. If your old home is on the other side of the city, we plan the route to avoid the midday drive with a full truck.</p>
</>} />
<Band id="services-we-provide-in-tilal-al-ghaf" tone="neutral" heading="Services we provide in Tilal Al Ghaf">
<CardGrid cols={2}>
<Card heading="Villa movers in Tilal Al Ghaf" tone="white" icon={House}>
<p>Full packing, transport and setup for large homes. See our <Link href="/villa-movers-in-dubai" className="link">villa movers in Dubai</Link> page for the full scope.</p>
</Card>
<Card heading="Townhouse movers in Tilal Al Ghaf" tone="white" icon={House}>
<p>Staircase dismantling and careful carrying for Elan and Aura townhouses.</p>
</Card>
<Card heading="House shifting within Tilal Al Ghaf" tone="white" icon={House}>
<p>Short moves between clusters, with both permits matched to the same day.</p>
</Card>
<Card heading="Garden and outdoor items" tone="white" icon={Fence}>
<p>Lagoon-side homes often have large outdoor sets and planters. We wrap and load these separately.</p>
</Card>
</CardGrid>
</Band>
<Band id="why-choose-noble-movers-in-tilal-al-ghaf" tone="white" heading="Why Choose Noble Movers in Tilal Al Ghaf?" intro={<>
<p>Most moves we handle in Tilal Al Ghaf are first move-ins to a newly handed-over home around the lagoon. Here is how Noble approaches a Majid Al Futtaim community and a house nobody has lived in yet.</p>
</>}>
<CardGrid cols={3}>
<Card heading="New Homes Protected First" tone="neutral" icon={ShieldCheck}>
<p>Before anything comes off the truck, floors, stair rails and door frames in the new house are covered. Fresh finishes stay the way you received them at handover.</p>
</Card>
<Card heading="Ready for Your BELONG Request" tone="neutral" icon={FileCheck}>
<p>You submit the move request through MAF&apos;s BELONG app or the community team. Our licence copy arrives when you book, and the truck plate and crew names follow in time.</p>
</Card>
<Card heading="From Elan Townhouses to Alaya Mansions" tone="neutral" icon={House}>
<p>Elan and Aura townhouses need staircase work and dismantling. Harmony villas mean long garden-side carries. Alaya and Elysian mansions are always surveyed and planned over several truck loads.</p>
</Card>
<Card heading="Lagoon-Side Garden Furniture" tone="neutral" icon={Trees}>
<p>Outdoor dining sets, loungers, planters and play equipment are wrapped and loaded apart from indoor furniture, so they arrive clean and in one piece.</p>
</Card>
<Card heading="Fixed Quote, Agreed in Writing" tone="neutral" icon={ReceiptText}>
<p>After a free survey you receive one fixed price covering packing, crew, closed 3-ton trucks, dismantling and reassembly. No extra charges appear for anything we saw on the survey.</p>
</Card>
<Card heading="A Record You Can Check" tone="neutral" icon={Star}>
<p>Since 2018 Noble has completed more than 2,500 moves and earned a 4.9 rating from 700+ reviews. We are licensed by Dubai Municipality, every move carries cargo and transit insurance, and support runs 24/7.</p>
</Card>
</CardGrid>
<p className="mt-8 text-base leading-relaxed">Moving to or from another community along the Hessa Street corridor? See our <Link href="/movers-and-packers-in-dubailand" className="link">movers and packers in Dubailand</Link> and <Link href="/villa-movers-in-dubai" className="link">villa movers in Dubai</Link> pages.</p>
</Band>
<ReviewsSection heading="What Tilal Al Ghaf customers say about Noble Movers and Packers" />
<FaqAccordion heading="Frequently asked questions about movers in Tilal Al Ghaf"
footer={<>
<h3 className="text-lg sm:text-xl">Nearby areas</h3>
<div className="mt-4 flex flex-wrap gap-3">
<Button action="link" href="/movers-and-packers-in-dubailand" variant="outline" size="md">Movers in Dubailand</Button>
<Button action="link" href="/movers-and-packers-in-al-barari" variant="outline" size="md">Movers in Al Barari</Button>
<Button action="link" href="/movers-and-packers-in-dubai-sports-city" variant="outline" size="md">Movers in Dubai Sports City</Button>
<Button action="link" href="/movers-and-packers-in-arabian-ranches" variant="outline" size="md">Movers in Arabian Ranches</Button>
<Button action="link" href="/areas-we-serve" variant="outline" size="md">All areas we serve</Button>
</div>
</>}
>
<FaqItem question="How do I request a move in Tilal Al Ghaf?" open>
<p>Through Majid Al Futtaim&apos;s resident channels, usually the BELONG by MAF app, or by contacting the community team. Attach our trade licence and truck details, which we send when you book.</p>
</FaqItem>
<FaqItem question="How do you protect the floors in a new villa?">
<p>We lay runners on every walking route, cover stair rails and door frames, and carry furniture rather than sliding it.</p>
</FaqItem>
<FaqItem question="Can you move us in on handover day?">
<p>Yes, if the move request is approved for that date. Many people book a day or two after handover to finish the inspection first.</p>
</FaqItem>
<FaqItem question="Do you cover DAMAC Lagoons as well?">
<p>Yes, we move homes there too, but it is a separate community with its own rules. This page only covers Tilal Al Ghaf.</p>
</FaqItem>
<FaqItem question="How much does a villa move cost in Tilal Al Ghaf?">
<p>It depends on the size and volume, so we quote after a free survey. You receive one fixed written price.</p>
</FaqItem>
</FaqAccordion>
<section className="px-4 pb-14 sm:px-6 lg:pb-24"><div className="mx-auto max-w-7xl md:px-10">
<SiteImage file="tilal-al-ghaf-townhouse-move-banner.webp" alt="Noble Movers and Packers truck outside a townhouse in Tilal Al Ghaf" ratio="8/3" sizes="(min-width: 1280px) 1160px, 100vw" />
</div></section>
<QuoteV2
heading="Get a fixed quote for your Tilal Al Ghaf move."
description={<>Call <a href="tel:+971524848007" className="link">+971 52 484 8007</a>, <a href="https://wa.me/971524848007?text=Hi%20Noble%20Movers%2C%20I%20need%20a%20moving%20quote." className="link">WhatsApp us</a> or email <a href="mailto:noblemoversandpackers@gmail.com" className="link">noblemoversandpackers@gmail.com</a>. We answer 24 hours a day.</>}
actions={<Button action="whatsapp" size="md">WhatsApp Us</Button>}
/>
    </>
  );
}
