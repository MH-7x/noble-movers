import { Briefcase, Building2, CircleCheck, Clock, Laptop, ReceiptText, ShieldCheck } from "lucide-react";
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
  title: "Movers and Packers in Dubai Production City (IMPZ)",
  description: "Movers in Dubai Production City (IMPZ) for apartments and offices. After-hours office moves, IT packing, fixed price. Call +971 52 484 8007.",
  canonical: "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-production-city",
  image: "https://noblemoversandpackersdubai.ae/images/movers-in-dubai-production-city-impz.webp",
  imageAlt: "Noble Movers and Packers truck outside a residential tower in Dubai Production City, IMPZ",
  type: "article",
});

/** Page JSON-LD, from section 3 of dub-content/43-movers-and-packers-in-dubai-production-city.md. */
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-production-city#webpage",
      "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-production-city",
      "name": "Movers and Packers in Dubai Production City (IMPZ)",
      "description": "Movers in Dubai Production City (IMPZ) for apartments and offices. After-hours office moves, IT packing, fixed price. Call +971 52 484 8007.",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/#website"
      },
      "publisher": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "inLanguage": "en-AE",
      "primaryImageOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-production-city#primaryimage"
      },
      "breadcrumb": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-production-city#breadcrumb"
      },
      "about": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-production-city#service"
      },
      "mainEntity": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-production-city#service"
      }
    },
    {
      "@type": "ImageObject",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-production-city#primaryimage",
      "url": "https://noblemoversandpackersdubai.ae/images/movers-in-dubai-production-city-impz.webp",
      "contentUrl": "https://noblemoversandpackersdubai.ae/images/movers-in-dubai-production-city-impz.webp",
      "caption": "Noble Movers and Packers truck outside a residential tower in Dubai Production City, IMPZ"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-production-city#breadcrumb",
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
          "name": "Movers and Packers in Dubai Production City",
          "item": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-production-city"
        }
      ]
    },
    {
      "@type": "Service",
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-production-city#service",
      "name": "Movers and Packers in Dubai Production City",
      "serviceType": "Moving and Packing Services",
      "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-production-city",
      "provider": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Dubai Production City (IMPZ)",
        "containedInPlace": {
          "@type": "City",
          "name": "Dubai",
          "containedInPlace": {
            "@type": "Country",
            "name": "United Arab Emirates"
          }
        }
      },
      "description": "Movers in Dubai Production City (IMPZ) for apartments and offices. After-hours office moves, IT packing, fixed price. Call +971 52 484 8007.",
      "mainEntityOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-production-city#webpage"
      },
      "image": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-production-city#primaryimage"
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
        "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-production-city",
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
      "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-production-city#faq",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-production-city#webpage"
      },
      "mainEntity": [
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-production-city#question-1",
          "name": "Can you move our office outside working hours?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We move offices in the evening, overnight and at weekends, where your building allows it."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-production-city#question-2",
          "name": "How do you pack computers and studio equipment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Each computer, monitor and device is wrapped and packed in a padded carton or crate. Cables are bagged and labelled to the same desk number, so setup at the new office is quick."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-production-city#question-3",
          "name": "Do IMPZ apartment towers need a move permit?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, most do. Apply with your building management and book the service lift. We send our trade licence and crew details for the form."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-production-city#question-4",
          "name": "Is IMPZ the same as Dubai Production City?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. International Media Production Zone (IMPZ) was the original name. Dubai Production City is the current one."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-production-city#question-5",
          "name": "Can you do a same-day move in IMPZ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Often, subject to availability and permits: your building has to approve the move for today and we need a free crew. Call with your tower and floor to check."
          }
        }
      ]
    }
  ]
};

export default function MoversAndPackersInDubaiProductionCityPage() {
  return (
    <>
<JsonLd data={schema} />
<Hero
title={<>Movers <span className="text-primary">in Dubai Production City (IMPZ)</span></>}
media={<SiteImage file="movers-in-dubai-production-city-impz.webp" alt="Noble Movers and Packers truck outside a residential tower in Dubai Production City, IMPZ" ratio="3/2" sizes="(min-width: 1024px) 560px, 100vw" eager />}
actions={<>
<Button action="whatsapp" size="md">Get a Free Moving Quote</Button>
<Button action="call" size="md" variant="dark">Call Now</Button>
</>}
>
<p>Noble Movers and Packers moves apartments and offices in Dubai Production City, the area most people still call IMPZ (International Media Production Zone), between Sports City, Motor City and Al Barsha South. It mixes residential towers with offices and studios for media and production businesses. A family moving into a flat and a company relocating its studio need very different plans, so we start by asking which one you are.</p>
<p>Trusted for over 2,500 moves since 2018 with a 4.9 rating from 700+ reviews, Noble is licensed by Dubai Municipality and includes cargo and transit insurance on every residential and commercial move in IMPZ.</p>
</Hero>
<TrustBarMarquee />
<SplitRow id="dubai-production-city-at-a-glance-for-movers" heading="Dubai Production City at a glance for movers">
<TableBox label="Dubai Production City at a glance for movers">
<table>
<thead><tr><th scope="col">What you need to know</th><th scope="col">Dubai Production City (IMPZ)</th></tr></thead>
<tbody>
<tr><th scope="row">Homes</th><td>Studios to 3 bedroom apartments in mid and high-rise towers, such as Centrium Towers and Lakeside</td></tr>
<tr><th scope="row">Business premises</th><td>Offices, studios and production spaces</td></tr>
<tr><th scope="row">Permits</th><td>Each building&apos;s move form or NOC, applied for by the tenant or owner</td></tr>
<tr><th scope="row">Main roads</th><td>Sheikh Mohammed Bin Zayed Road (E311), Umm Suqeim Street, Hessa Street</td></tr>
<tr><th scope="row">Neighbours</th><td>Dubai Sports City, Motor City, Al Barsha South, Arjan</td></tr>
<tr><th scope="row">Our trucks</th><td>Closed 3-ton trucks</td></tr>
</tbody>
</table>
</TableBox>
</SplitRow>
<SplitRow id="home-move-or-office-move-in-impz" tone="neutral" heading="Home move or office move in IMPZ?">
<ul role="list" className="grid grid-cols-1 gap-4">
<IconRow heading="Apartment movers in IMPZ towers" icon={Building2} tone="white">
<p>Residential towers here follow the usual Dubai pattern: book the service lift, submit the building&apos;s move form, use the loading bay. Our crews pack each room in labelled boxes, wrap furniture, dismantle beds and wardrobes and rebuild them at the new address. The price for a flat is fixed before the move. For house shifting from IMPZ to a villa or to another emirate, the same fixed-price rule applies after a survey.</p>
</IconRow>
<IconRow heading="Office movers in Dubai Production City" icon={Briefcase} tone="white">
<p>Office moves in IMPZ often involve more than desks. Editing suites, monitors, cameras, lighting kits and racks of drives need packing that keeps cables and settings in order. We plan office moves for after working hours or weekends, so your team stops work on a Friday evening and starts again at the new address with desks, chairs and screens in place.</p>
<p>For an office move we:</p>
<ul>
<li>visit or video-survey the space and list every workstation and piece of equipment,</li>
<li>label each item and its cables to a desk number on the new floor plan,</li>
<li>pack computers, monitors and studio equipment in padded cartons and crates,</li>
<li>dismantle and rebuild desks, meeting tables and shelving,</li>
<li>work with your building management on loading times and lift use.</li>
</ul>
<p>Our <Link href="/office-movers-in-dubai" className="link">office movers in Dubai</Link> page explains the full process.</p>
<p>Moving a free-zone company to a new address can also involve licence and lease changes with the authority. Those are for you or your business adviser to confirm with the free zone. We handle the physical move.</p>
</IconRow>
</ul>
</SplitRow>
<Band id="permits-and-lift-bookings-in-production-city" heading="Permits and lift bookings in Production City" intro={<>
<p>Both residential and office buildings in IMPZ manage their own access. You, as tenant or owner, apply for the move-in or move-out permit with your building management. Noble does not apply for you, but we send our trade licence copy as soon as you book, and the truck plate and crew names in time for your application.</p>
<p>Most buildings will ask for Emirates ID and Ejari or a title deed for homes, and a company trade licence and tenancy contract for offices. Some ask for a refundable deposit. The general process is in our <Link href="/blog/building-noc-and-moving-permit-guide" className="link">building NOC and moving permit guide</Link>.</p>
</>}>
<div className="mt-10">
<CtaBar><strong>Tell us whether it is a home or an office, plus the building and date.</strong> Call <a href="tel:+971524848007" className="link">+971 52 484 8007</a>, <a href="https://wa.me/971524848007?text=Hi%20Noble%20Movers%2C%20I%20need%20a%20moving%20quote." className="link">WhatsApp us</a> or email <a href="mailto:noblemoversandpackers@gmail.com" className="link">noblemoversandpackers@gmail.com</a>. We answer 24 hours a day.</CtaBar>
</div>
</Band>
<PriceBand id="how-much-do-movers-in-dubai-production-city-char" heading="How much do movers in Dubai Production City charge?"
table={<TableBox label="How much do movers in Dubai Production City charge?" dark price>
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
<p>These include packing materials, crew, truck, dismantling and reassembly. Offices are priced after a free survey, in person or by video, with one fixed written price. Office prices depend on the number of workstations, the amount of equipment to crate, the floors involved, and whether the move runs at night or over a weekend.</p>
</IconRow>
</>} />
<Band id="same-day-moves-in-impz" tone="neutral" heading="Same-day moves in IMPZ" intro={<>
<p>Same-day apartment moves in IMPZ are possible, subject to availability and permits. If your building can issue the permit and give you a lift slot today, call us with the tower name, floor and number of rooms, and we will tell you what we can do.</p>
</>} />
<Band id="how-moving-day-runs-in-impz" heading="How moving day runs in IMPZ" intro={<>
<ol>
<li>We confirm your building approvals and send crew details.</li>
<li>The crew protects the lift, corridor and floors.</li>
<li>For homes, rooms are loaded in order. For offices, items are loaded by department and desk number.</li>
<li>At the new address, furniture is rebuilt and placed to your plan.</li>
<li>We take away packing waste and check every room or workstation with you.</li>
</ol>
</>} />
<Band id="summer-moves-in-dubai-production-city" tone="neutral" heading="Summer moves in Dubai Production City" intro={<>
<p>From May to October we start residential moves early, before the heat builds around the loading bays. For offices, night and weekend moves avoid the hottest hours. The truck stays closed between lift runs. Computers, monitors, cameras and other electronics are packed in padded cartons and loaded last so they spend the least time in a warm truck.</p>
</>} />
<Band id="why-choose-noble-movers-in-dubai-production-city" tone="white" heading="Why Choose Noble Movers in Dubai Production City?" intro={<>
<p>Dubai Production City, still called IMPZ by many, puts apartment towers such as Centrium and Lakeside next to offices and production studios. Noble moves both homes and businesses here.</p>
</>}>
<CardGrid cols={3}>
<Card heading="Office Moves Around Your Working Week" tone="neutral" icon={Briefcase}>
<p>We move offices and studios in the evening or at the weekend where the building allows, so your team loses as little working time as possible.</p>
</Card>
<Card heading="IT and Equipment Packed to a Plan" tone="neutral" icon={Laptop}>
<p>Computers, monitors and production equipment are packed, labelled to a floor plan and set back in place at the new premises.</p>
</Card>
<Card heading="Tower Moves With Lift Bookings" tone="neutral" icon={Building2}>
<p>Centrium Towers, Lakeside and the other towers need a move form and a service lift slot. Our licence copy comes when you book, with truck and crew details in time for your form.</p>
</Card>
<Card heading="Price Fixed in Writing" tone="neutral" icon={ReceiptText}>
<p>Apartments follow fixed starting prices. Offices get one written figure after a free survey, in person or by video, with packing and reassembly included.</p>
</Card>
<Card heading="Licensed and Insured" tone="neutral" icon={ShieldCheck}>
<p>Noble is licensed by Dubai Municipality and includes cargo and transit insurance on every move. Since 2018 we have completed more than 2,500 moves, rated 4.9 from 700+ reviews.</p>
</Card>
<Card heading="Same-Day When It Can Be Done" tone="neutral" icon={Clock}>
<p>Urgent moves in IMPZ are possible, subject to availability and permits. Call at any hour and we will tell you plainly what can be arranged.</p>
</Card>
</CardGrid>
<p className="mt-8 text-base leading-relaxed">Compare what is included for homes and workspaces on our <Link href="/apartment-movers-in-dubai" className="link">apartment movers in Dubai</Link> and <Link href="/office-movers-in-dubai" className="link">office movers in Dubai</Link> pages.</p>
</Band>
<ReviewsSection heading="What Dubai Production City customers say about Noble Movers and Packers" />
<FaqAccordion heading="Frequently asked questions about movers and packers in Dubai Production City"
footer={<>
<h3 className="text-lg sm:text-xl">Nearby areas</h3>
<div className="mt-4 flex flex-wrap gap-3">
<Button action="link" href="/movers-and-packers-in-dubai-sports-city" variant="outline" size="md">Movers in Dubai Sports City</Button>
<Button action="link" href="/movers-and-packers-in-motor-city" variant="outline" size="md">Movers in Motor City</Button>
<Button action="link" href="/movers-and-packers-in-arjan" variant="outline" size="md">Movers in Arjan</Button>
<Button action="link" href="/movers-and-packers-in-al-barsha" variant="outline" size="md">Movers in Al Barsha</Button>
<Button action="link" href="/areas-we-serve" variant="outline" size="md">All areas we serve</Button>
</div>
</>}
>
<FaqItem question="Can you move our office outside working hours?" open>
<p>Yes. We move offices in the evening, overnight and at weekends, where your building allows it.</p>
</FaqItem>
<FaqItem question="How do you pack computers and studio equipment?">
<p>Each computer, monitor and device is wrapped and packed in a padded carton or crate. Cables are bagged and labelled to the same desk number, so setup at the new office is quick.</p>
</FaqItem>
<FaqItem question="Do IMPZ apartment towers need a move permit?">
<p>Yes, most do. Apply with your building management and book the service lift. We send our trade licence and crew details for the form.</p>
</FaqItem>
<FaqItem question="Is IMPZ the same as Dubai Production City?">
<p>Yes. International Media Production Zone (IMPZ) was the original name. Dubai Production City is the current one.</p>
</FaqItem>
<FaqItem question="Can you do a same-day move in IMPZ?">
<p>Often, subject to availability and permits: your building has to approve the move for today and we need a free crew. Call with your tower and floor to check.</p>
</FaqItem>
</FaqAccordion>
<section className="px-4 pb-14 sm:px-6 lg:pb-24"><div className="mx-auto max-w-7xl md:px-10">
<SiteImage file="impz-office-move-it-packing.webp" alt="Noble Movers and Packers crew packing computers and monitors during an office move in Dubai Production City" ratio="8/3" sizes="(min-width: 1280px) 1160px, 100vw" />
</div></section>
<QuoteV2
heading="Get a fixed quote for your Dubai Production City move."
description={<>Call <a href="tel:+971524848007" className="link">+971 52 484 8007</a>, <a href="https://wa.me/971524848007?text=Hi%20Noble%20Movers%2C%20I%20need%20a%20moving%20quote." className="link">WhatsApp us</a> or email <a href="mailto:noblemoversandpackers@gmail.com" className="link">noblemoversandpackers@gmail.com</a>. We answer 24 hours a day.</>}
actions={<Button action="whatsapp" size="md">WhatsApp Us</Button>}
/>
    </>
  );
}
