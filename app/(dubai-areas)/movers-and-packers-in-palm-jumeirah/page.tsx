import { Building2, CircleCheck, FileCheck, Frame, ReceiptText, Route, TreePalm, Users } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SiteImage } from "@/components/ui/site-image";
import { TrustBarMarquee } from "@/components/trust/trust-bar-marquee";
import { QuoteV2 } from "@/components/quote/quote-v2";
import { FaqAccordion, FaqItem } from "@/components/faq/faq-accordion";
import { Hero, Band, SplitRow, CtaBar, TableBox, IconRow, PriceBand, Prose, CardGrid, Card } from "@/components/page/blocks";
import { ReviewsSection } from "@/components/reviews/reviews-section";
import { JsonLd } from "@/components/ui/json-ld";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Movers and Packers in Palm Jumeirah | Villas & Apartments",
  description: "Movers and packers in Palm Jumeirah for frond villas and Shoreline apartments. Permit papers ready, art crating, fixed price. Call +971 52 484 8007.",
  canonical: "https://noblemoversandpackersdubai.ae/movers-and-packers-in-palm-jumeirah",
  image: "https://noblemoversandpackersdubai.ae/images/movers-and-packers-in-palm-jumeirah.webp",
  imageAlt: "Noble Movers and Packers truck outside a frond villa on Palm Jumeirah",
  type: "article",
});

/** Page JSON-LD, from section 3 of dub-content/50-movers-and-packers-in-palm-jumeirah.md. */
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-palm-jumeirah#webpage",
      "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-palm-jumeirah",
      "name": "Movers and Packers in Palm Jumeirah | Villas & Apartments",
      "description": "Movers and packers in Palm Jumeirah for frond villas and Shoreline apartments. Permit papers ready, art crating, fixed price. Call +971 52 484 8007.",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/#website"
      },
      "publisher": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "inLanguage": "en-AE",
      "primaryImageOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-palm-jumeirah#primaryimage"
      },
      "breadcrumb": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-palm-jumeirah#breadcrumb"
      },
      "about": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-palm-jumeirah#service"
      },
      "mainEntity": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-palm-jumeirah#service"
      }
    },
    {
      "@type": "ImageObject",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-palm-jumeirah#primaryimage",
      "url": "https://noblemoversandpackersdubai.ae/images/movers-and-packers-in-palm-jumeirah.webp",
      "contentUrl": "https://noblemoversandpackersdubai.ae/images/movers-and-packers-in-palm-jumeirah.webp",
      "caption": "Noble Movers and Packers truck outside a frond villa on Palm Jumeirah"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-palm-jumeirah#breadcrumb",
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
          "name": "Movers and Packers in Palm Jumeirah",
          "item": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-palm-jumeirah"
        }
      ]
    },
    {
      "@type": "Service",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-palm-jumeirah#service",
      "name": "Movers and Packers in Palm Jumeirah",
      "serviceType": "Moving and Packing Services",
      "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-palm-jumeirah",
      "provider": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Palm Jumeirah",
        "containedInPlace": {
          "@type": "City",
          "name": "Dubai",
          "containedInPlace": {
            "@type": "Country",
            "name": "United Arab Emirates"
          }
        }
      },
      "description": "Movers and packers in Palm Jumeirah for frond villas and Shoreline apartments. Permit papers ready, art crating, fixed price. Call +971 52 484 8007.",
      "mainEntityOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-palm-jumeirah#webpage"
      },
      "image": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-palm-jumeirah#primaryimage"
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
        "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-palm-jumeirah",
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
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-palm-jumeirah#faq",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-palm-jumeirah#webpage"
      },
      "mainEntity": [
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-palm-jumeirah#question-1",
          "name": "Who issues the move permit on Palm Jumeirah?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The Palm's master community management, currently Dubai Holding Community Management, along with your building for apartments. You apply, and we send our trade licence and crew details for the form."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-palm-jumeirah#question-2",
          "name": "Can your truck get down my frond?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We use 3-ton trucks, which fit the frond roads. The truck parks at your villa entrance, and the crew carries through the plot."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-palm-jumeirah#question-3",
          "name": "How far ahead should I book a Shoreline service lift?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ask your building as soon as your date is fixed. Month-end is usually the busiest time for lift slots."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-palm-jumeirah#question-4",
          "name": "How long does a frond villa move take?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Most frond villas need a packing day and a moving day. We confirm the plan after the survey."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-palm-jumeirah#question-5",
          "name": "Do you crate art and move chandeliers?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We build crates for art and mirrors. Chandeliers need an electrician to take them down first; we then pack and move them."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-palm-jumeirah#question-6",
          "name": "Do you move pianos on Palm Jumeirah?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Noble does not move pianos. Book a specialist piano mover for the piano, and tell us their date so our crew moves the rest of the home around it."
          }
        }
      ]
    }
  ]
};

export default function MoversAndPackersInPalmJumeirahPage() {
  return (
    <>
<JsonLd data={schema} />
<Hero
title={<>Movers and Packers <span className="text-primary">in Palm Jumeirah</span></>}
media={<SiteImage file="movers-and-packers-in-palm-jumeirah.webp" alt="Noble Movers and Packers truck outside a frond villa on Palm Jumeirah" ratio="3/2" sizes="(min-width: 1024px) 560px, 100vw" eager />}
actions={<>
<Button action="whatsapp" size="md">Get a Free Moving Quote</Button>
<Button action="call" size="md" variant="dark">Call Now</Button>
<Button action="link" href="/movers-and-packers-in-palm-jumeirah#quote" size="md" variant="neutral">Get a Quote by Form</Button>
</>}
>
<p>Noble Movers and Packers moves villas and apartments on Palm Jumeirah: frond villas, Shoreline and trunk apartments, and the homes on the Crescent. The Palm has one main road on and off, a community-managed permit system and homes full of high-value furniture, so every move here is planned around access first. You get one fixed written price after a free survey.</p>
<p>Trusted across 2,500+ moves since 2018 with a 4.9 rating from over 700 reviews, Noble operates under a Dubai Municipality licence and includes cargo and transit insurance on every Palm Jumeirah relocation.</p>
</Hero>
<TrustBarMarquee />
<SplitRow id="frond-trunk-crescent-or-shoreline-four-different" heading="Frond, trunk, Crescent or Shoreline: four different moves">
<TableBox label="Frond, trunk, Crescent or Shoreline: four different moves" wide>
<table>
<thead><tr><th scope="col">Part of the Palm</th><th scope="col">Homes</th><th scope="col">What changes for the move</th></tr></thead>
<tbody>
<tr><th scope="row">Fronds</th><td>Garden and signature villas</td><td>No lift, but narrow frond roads and short driveways. Our 3-ton trucks suit the frond roads. Long carries through gardens and pool areas</td></tr>
<tr><th scope="row">Shoreline Apartments</th><td>Mid-rise apartment buildings on the trunk</td><td>Building move form, service lift booking and shared loading areas</td></tr>
<tr><th scope="row">Trunk towers and residences</th><td>High-rise apartments</td><td>Service lift slots, loading bays, often concierge sign-in for the crew</td></tr>
<tr><th scope="row">Crescent</th><td>Hotel residences and apartments</td><td>Building rules and loading points set by each property</td></tr>
</tbody>
</table>
</TableBox>
<Prose>
<p>Tell us which part of the Palm you are moving in, the building or frond and villa number, and we plan access before the quote.</p>
</Prose>
</SplitRow>
<SplitRow id="palm-jumeirah-at-a-glance-for-movers" tone="neutral" heading="Palm Jumeirah at a glance for movers">
<TableBox label="Palm Jumeirah at a glance for movers">
<table>
<thead><tr><th scope="col">What you need to know</th><th scope="col">Palm Jumeirah</th></tr></thead>
<tbody>
<tr><th scope="row">Master community manager</th><td>Dubai Holding Community Management</td></tr>
<tr><th scope="row">Move permit</th><td>Applied for by the resident through the community management, plus the building&apos;s own form for apartments</td></tr>
<tr><th scope="row">What Noble sends</th><td>Trade licence copy, truck plate, crew names</td></tr>
<tr><th scope="row">Access</th><td>The trunk road from Sheikh Zayed Road and Al Sufouh, with heavy traffic at peak times</td></tr>
<tr><th scope="row">Our trucks</th><td>Closed 3-ton trucks</td></tr>
</tbody>
</table>
</TableBox>
</SplitRow>
<SplitRow id="how-move-permits-work-on-the-palm" heading="How move permits work on the Palm" intro={<>
<p>Palm Jumeirah is a managed master community, and its permit process has changed over the years as management moved between companies. Check the current steps with the community management when you start, because the old Nakheel instructions found online may be out of date.</p>
</>}>
<ul role="list" className="grid grid-cols-1 gap-4">
<IconRow heading="What you arrange" icon={Users} tone="neutral">
<ul>
<li>The move-in or move-out permit, submitted by you as owner or tenant.</li>
<li>Emirates ID, passport and visa copy for expatriates, and Ejari or the title deed.</li>
<li>For apartments, the building&apos;s move form, service lift booking and any deposit.</li>
</ul>
</IconRow>
<IconRow heading="What Noble sends" icon={Users} tone="neutral">
<ul>
<li>Our trade licence copy as soon as you book, and the truck plate and crew names in time for your application.</li>
<li>An arrival time matched to the slot on your permit.</li>
</ul>
<p>Noble does not apply for permits on your behalf. Our <Link href="/blog/building-noc-and-moving-permit-guide" className="link">building NOC and moving permit guide</Link> explains the general Dubai process.</p>
</IconRow>
</ul>
<CtaBar><strong>Send us your frond and villa number, or your building and floor, with your move date.</strong> Call <a href="tel:+971524848007" className="link">+971 52 484 8007</a>, <a href="https://wa.me/971524848007?text=Hi%20Noble%20Movers%2C%20I%20need%20a%20moving%20quote." className="link">WhatsApp us</a> or email <a href="mailto:noblemoversandpackers@gmail.com" className="link">noblemoversandpackers@gmail.com</a>. We answer 24 hours a day.</CtaBar>
</SplitRow>
<Band id="frond-villa-movers-on-palm-jumeirah" tone="neutral" heading="Frond villa movers on Palm Jumeirah" intro={<>
<p>Frond villas are long, with the front door on the road side and the garden and pool on the beach side. Most of the carrying happens inside the plot.</p>
<ul>
<li>We protect marble and stone floors along every route before carrying starts.</li>
<li>Beds, wardrobes and dressing rooms are dismantled and labelled.</li>
<li>Outdoor sofas, loungers and planters are wrapped separately, and sand is cleaned off before loading.</li>
<li>Larger villas usually need a packing day before the moving day, and more than one truck load.</li>
</ul>
</>} />
<Band id="apartment-movers-on-palm-jumeirah" heading="Apartment movers on Palm Jumeirah" intro={<>
<p>Shoreline Apartments and the trunk towers run on building rules. The service lift and the loading bay decide the pace. Our crew pads the lift, protects the corridor and keeps the loading bay clear for other residents. Apartment moves follow our fixed prices.</p>
</>} />
<Band id="luxury-movers-for-high-value-homes-on-the-palm" tone="neutral" heading="Luxury movers for high-value homes on the Palm" intro={<>
<p>Palm homes often hold art, antiques, large mirrors, chandeliers and designer furniture.</p>
<ul>
<li>Art, mirrors and sculptures go in custom crates or rigid cartons.</li>
<li>Chandeliers are packed in padded cartons once an electrician has taken them down.</li>
<li>Designer furniture is wrapped in thick pads and stretch film, and handled by the same crew members from packing to placement.</li>
<li>Electronics and home cinema equipment are packed in padded cartons with cables bagged and labelled.</li>
</ul>
</>} />
<PriceBand id="how-much-does-a-move-on-palm-jumeirah-cost" heading="How much does a move on Palm Jumeirah cost?"
table={<TableBox label="How much does a move on Palm Jumeirah cost?" dark price>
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
<p>Apartment prices include packing materials, crew, truck, dismantling and reassembly. Frond villas and larger Palm residences are quoted in writing after a free on-site or video survey, with one fixed figure and no surprise add-ons. On the Palm, the price depends on the size of the villa, the number of crates, the carry through the plot, the number of truck loads and setup extras such as curtain hanging, TV mounting and AC disconnection.</p>
</IconRow>
</>} />
<Band id="how-moving-day-runs-on-the-palm" heading="How moving day runs on the Palm" intro={<>
<ol>
<li>We confirm the permit and send the crew and truck details.</li>
<li>The truck leaves early to beat trunk traffic.</li>
<li>Floors, doors and lifts are protected.</li>
<li>Crated and fragile items are loaded last, with their own space on the truck.</li>
<li>At the new home everything is unpacked, rebuilt and placed, and we walk through with you.</li>
</ol>
</>} />
<Band id="summer-moves-on-palm-jumeirah" tone="neutral" heading="Summer moves on Palm Jumeirah" intro={<>
<p>From May to October the Palm combines heat with sea humidity. We start early, keep wooden furniture, upholstery and electronics wrapped until they are indoors, and keep the truck closed between loads. Medicines, candles, cosmetics and plants are loaded last and carried in first.</p>
</>} />
<Band id="why-choose-noble-movers-in-palm-jumeirah" tone="white" heading="Why Choose Noble Movers in Palm Jumeirah?" intro={<>
<p>A move on Palm Jumeirah depends on where you live: a frond villa, a Shoreline apartment, a trunk tower or a Crescent residence. Noble plans each one around its access and its rules.</p>
</>}>
<CardGrid cols={3}>
<Card heading="Frond Villa Access" tone="neutral" icon={TreePalm}>
<p>Frond roads are narrow and driveways short, which suits our closed 3-ton trucks. The long carry through gardens and pool areas is planned before the day.</p>
</Card>
<Card heading="Tower and Shoreline Lift Slots" tone="neutral" icon={Building2}>
<p>Trunk towers and Shoreline buildings need a move form, a service lift booking and often a concierge sign-in for the crew. We bring what each building asks for.</p>
</Card>
<Card heading="Documents for Community Approval" tone="neutral" icon={FileCheck}>
<p>You apply through Dubai Holding Community Management and your building. Our trade licence copy reaches you when you book, then the truck plate and crew names.</p>
</Card>
<Card heading="Timed Around Trunk Traffic" tone="neutral" icon={Route}>
<p>The trunk road gets heavy at peak times. Arrival and loading are scheduled to miss the worst of it.</p>
</Card>
<Card heading="High-Value Homes Packed Properly" tone="neutral" icon={Frame}>
<p>Art, mirrors and designer furniture are crated or double-wrapped, loaded last and unloaded first.</p>
</Card>
<Card heading="Fixed Price, Licensed and Insured" tone="neutral" icon={ReceiptText}>
<p>One written price after a survey, a Dubai Municipality licence, cargo and transit insurance, and a 4.9 rating from 700+ reviews over 2,500+ moves since 2018.</p>
</Card>
</CardGrid>
<p className="mt-8 text-base leading-relaxed">Moving between the Palm and the mainland? Browse our <Link href="/movers-and-packers-in-jumeirah" className="link">movers and packers in Jumeirah</Link>, <Link href="/villa-movers-in-dubai" className="link">villa movers in Dubai</Link> and <Link href="/apartment-movers-in-dubai" className="link">apartment movers in Dubai</Link> pages.</p>
</Band>
<ReviewsSection heading="What Palm Jumeirah customers say about Noble Movers and Packers" />
<FaqAccordion heading="Frequently asked questions about movers in Palm Jumeirah"
footer={<>
<h3 className="text-lg sm:text-xl">Nearby areas</h3>
<div className="mt-4 flex flex-wrap gap-3">
<Button action="link" href="/movers-and-packers-in-al-sufouh" variant="outline" size="md">Movers in Al Sufouh</Button>
<Button action="link" href="/movers-and-packers-in-dubai-marina" variant="outline" size="md">Movers in Dubai Marina</Button>
<Button action="link" href="/movers-and-packers-in-jumeirah" variant="outline" size="md">Movers in Jumeirah</Button>
<Button action="link" href="/movers-and-packers-in-al-barsha" variant="outline" size="md">Movers in Al Barsha</Button>
<Button action="link" href="/areas-we-serve" variant="outline" size="md">All areas we serve</Button>
</div>
</>}
>
<FaqItem question="Who issues the move permit on Palm Jumeirah?" open>
<p>The Palm&apos;s master community management, currently Dubai Holding Community Management, along with your building for apartments. You apply, and we send our trade licence and crew details for the form.</p>
</FaqItem>
<FaqItem question="Can your truck get down my frond?">
<p>Yes. We use 3-ton trucks, which fit the frond roads. The truck parks at your villa entrance, and the crew carries through the plot.</p>
</FaqItem>
<FaqItem question="How far ahead should I book a Shoreline service lift?">
<p>Ask your building as soon as your date is fixed. Month-end is usually the busiest time for lift slots.</p>
</FaqItem>
<FaqItem question="How long does a frond villa move take?">
<p>Most frond villas need a packing day and a moving day. We confirm the plan after the survey.</p>
</FaqItem>
<FaqItem question="Do you crate art and move chandeliers?">
<p>We build crates for art and mirrors. Chandeliers need an electrician to take them down first; we then pack and move them.</p>
</FaqItem>
<FaqItem question="Do you move pianos on Palm Jumeirah?">
<p>No. Noble does not move pianos. Book a specialist piano mover for the piano, and tell us their date so our crew moves the rest of the home around it.</p>
</FaqItem>
</FaqAccordion>
<section className="px-4 pb-14 sm:px-6 lg:pb-24"><div className="mx-auto max-w-7xl md:px-10">
<SiteImage file="palm-jumeirah-frond-villa-move.webp" alt="Noble Movers and Packers crew protecting marble floors in a Palm Jumeirah frond villa" ratio="8/3" sizes="(min-width: 1280px) 1160px, 100vw" />
</div></section>
<QuoteV2
heading="Get a fixed quote for your Palm Jumeirah move."
description={<>Call <a href="tel:+971524848007" className="link">+971 52 484 8007</a>, <a href="https://wa.me/971524848007?text=Hi%20Noble%20Movers%2C%20I%20need%20a%20moving%20quote." className="link">WhatsApp us</a> or email <a href="mailto:noblemoversandpackers@gmail.com" className="link">noblemoversandpackers@gmail.com</a>. We answer 24 hours a day.</>}
actions={<Button action="whatsapp" size="md">WhatsApp Us</Button>}
/>
    </>
  );
}
