import { CircleCheck, ClipboardCheck, Clock, FileCheck, MapPin, ReceiptText, ShieldCheck, Users } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SiteImage } from "@/components/ui/site-image";
import { QuoteV2 } from "@/components/quote/quote-v2";
import { Hero, Band, SplitRow, CardGrid, Card, NumberedList, NumberedItem, TableBox, IconRow, PriceBand } from "@/components/page/blocks";
import { JsonLd } from "@/components/ui/json-ld";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Movers in Umm Al Quwain | Insured Moving Services",
  description: "Movers and packers in Umm Al Quwain for homes, villas, offices and furniture. Licensed and insured, with a free survey and one fixed written price.",
  canonical: "https://noblemoversandpackersdubai.ae/movers-in-umm-al-quwain",
  image: "https://noblemoversandpackersdubai.ae/images/noble-crew-with-covered-truck-noble-movers-and-packers.webp",
  imageAlt: "The Noble Movers and Packers crew beside a covered moving truck, ready to load",
  type: "article",
});

/** Page JSON-LD, from section 3 of noble/16-movers-in-umm-al-quwain.md. */
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://noblemoversandpackersdubai.ae/movers-in-umm-al-quwain#webpage",
      "url": "https://noblemoversandpackersdubai.ae/movers-in-umm-al-quwain",
      "name": "Movers in Umm Al Quwain | Insured Moving Services",
      "description": "Movers and packers in Umm Al Quwain for homes, villas, offices and furniture. Licensed and insured, with a free survey and one fixed written price.",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/#website"
      },
      "publisher": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "inLanguage": "en-AE",
      "primaryImageOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-in-umm-al-quwain#primaryimage"
      },
      "breadcrumb": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-in-umm-al-quwain#breadcrumb"
      },
      "about": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-in-umm-al-quwain#service"
      },
      "mainEntity": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-in-umm-al-quwain#service"
      }
    },
    {
      "@type": "ImageObject",
      "@id": "https://noblemoversandpackersdubai.ae/movers-in-umm-al-quwain#primaryimage",
      "url": "https://noblemoversandpackersdubai.ae/images/noble-crew-with-covered-truck-noble-movers-and-packers.webp",
      "contentUrl": "https://noblemoversandpackersdubai.ae/images/noble-crew-with-covered-truck-noble-movers-and-packers.webp",
      "caption": "The Noble Movers and Packers crew beside a covered moving truck, ready to load"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://noblemoversandpackersdubai.ae/movers-in-umm-al-quwain#breadcrumb",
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
          "name": "Movers in Umm Al Quwain",
          "item": "https://noblemoversandpackersdubai.ae/movers-in-umm-al-quwain"
        }
      ]
    },
    {
      "@type": "Service",
      "@id": "https://noblemoversandpackersdubai.ae/movers-in-umm-al-quwain#service",
      "name": "Movers in Umm Al Quwain",
      "serviceType": "Moving and Packing Services",
      "url": "https://noblemoversandpackersdubai.ae/movers-in-umm-al-quwain",
      "provider": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "areaServed": {
        "@type": "AdministrativeArea",
        "name": "Umm Al Quwain",
        "containedInPlace": {
          "@type": "Country",
          "name": "United Arab Emirates"
        }
      },
      "description": "Movers and packers in Umm Al Quwain for homes, villas, offices and furniture. Licensed and insured, with a free survey and one fixed written price.",
      "mainEntityOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-in-umm-al-quwain#webpage"
      },
      "image": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-in-umm-al-quwain#primaryimage"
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
        "url": "https://noblemoversandpackersdubai.ae/movers-in-umm-al-quwain",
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
      "@id": "https://noblemoversandpackersdubai.ae/movers-in-umm-al-quwain#faq",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/movers-in-umm-al-quwain#webpage"
      },
      "mainEntity": [
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-in-umm-al-quwain#question-1",
          "name": "Do you really cover Umm Al Quwain?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We are a Dubai-based moving company and Umm Al Quwain is one of our regular service areas, both for moves within the emirate and for moves between Umm Al Quwain and Dubai, Sharjah, Ajman or Ras Al Khaimah."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-in-umm-al-quwain#question-2",
          "name": "Can you move me from Umm Al Quwain to Dubai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "That is one of the moves we do most often. It runs on the same fixed quotation and the same cargo and transit insurance; the difference is scheduling, because there are two sets of building rules and a longer drive. We plan it as one continuous day rather than two half days."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-in-umm-al-quwain#question-3",
          "name": "How much does a move in Umm Al Quwain cost?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on the volume, the access at both properties and whether you need packing, handyman work or furniture reassembly. A full home move within Dubai starts from AED 550 for a studio and AED 800 for a 1-bedroom apartment; your own price is fixed in writing after a free survey."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-in-umm-al-quwain#question-4",
          "name": "Will my building need an approval?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Many villas and low-rise buildings in Umm Al Quwain have no formal process, but some managed buildings and compounds do. Ask your management office, and get the answer in writing you can show security on the day. We will supply our trade licence and insurance certificate for the file."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-in-umm-al-quwain#question-5",
          "name": "Is the survey free if I am outside Dubai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. A coordinator visits, records the inventory and the access, and confirms the scope before you book. If a visit is not practical for a small furniture-only job, we can do it from photographs and measurements instead."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/movers-in-umm-al-quwain#question-6",
          "name": "Which payment methods do you accept?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You can pay by cash, card or bank transfer. Your written quote shows the full amount, so what you pay on the day is what you agreed."
          }
        }
      ]
    }
  ]
};

export default function MoversInUmmAlQuwainPage() {
  return (
    <>
<JsonLd data={schema} />
<Hero
title={<>Movers in Umm Al Quwain for <span className="text-primary">Homes, Villas and Offices</span></>}
media={<SiteImage file="noble-crew-with-covered-truck-noble-movers-and-packers.webp" alt="The Noble Movers and Packers crew standing beside a covered moving truck in Dubai" ratio="4/3" sizes="(min-width: 1024px) 560px, 100vw" eager />}
media2={<SiteImage file="padded-furniture-secured-in-truck-noble-movers-and-packers.webp" alt="Padded furniture secured with straps inside a Noble Movers and Packers covered truck" ratio="4/3" sizes="(min-width: 1024px) 260px, 45vw" />}
actions={<>
<Button action="call" size="md" variant="dark">Call +971 52 484 8007</Button>
<Button action="link" href="/movers-in-umm-al-quwain#quote" size="md" variant="neutral">Get a fixed quote</Button>
</>}
>
<p>Need movers in Umm Al Quwain who will pack your belongings, carry them out properly and put the furniture back together at the other end? Noble Movers and Packers handles home, villa, apartment, furniture and office moves within the emirate and between Umm Al Quwain and the rest of the UAE.</p>
<p>We are a licensed, <Link href="/about-us" className="link">Dubai-based moving company</Link> with cargo and transit insurance on every move, a free survey before you commit, and a fixed, all-inclusive quotation.</p>
</Hero>
<Band id="a-smaller-emirate-the-same-standard-of-move" heading="A Smaller Emirate, the Same Standard of Move" intro={<>
<p>Umm Al Quwain moves tend to be villas, townhouses and low-rise apartments rather than high-rise towers, which usually means driveway access and fewer lift restrictions. What it does not mean is a lighter job: villa volumes are larger, there is often garden and majlis furniture, and the drive to Dubai or Sharjah has to be built into the day.</p>
<p>So we survey first, agree the inventory and the access in writing, and send the crew size and vehicle the job actually needs. You get the same packing materials, the same insurance and the same fixed price as a move inside Dubai.</p>
<ul>
<li><Link href="/house-movers-in-dubai" className="link">House Movers</Link></li>
<li><Link href="/villa-movers-in-dubai" className="link">Villa Movers</Link></li>
<li><Link href="/furniture-movers-in-dubai" className="link">Furniture Movers</Link></li>
<li><Link href="/office-movers-in-dubai" className="link">Office Movers</Link></li>
</ul>
</>}>


</Band>
<Band id="our-moving-services-in-umm-al-quwain" tone="neutral" heading="Our Moving Services in Umm Al Quwain" intro={<>
<p>Choose the service that matches what you are moving. Each one is quoted on its own scope, so you are not paying for packing or handyman work you do not need.</p>
</>}>
<CardGrid cols={3}>
<Card heading="Home and Villa Moving" tone="white" media={<SiteImage file="house-movers-in-dubai-noble-movers-and-packers.webp" alt="Noble Movers and Packers house movers carrying furniture and labelled boxes out of a family home in Dubai" ratio="4/3" sizes="(min-width: 1024px) 380px, (min-width: 768px) 45vw, 92vw" />}>
<p>Complete household relocations: packing, dismantling, transport and reassembly at the new property.</p>
<p><Link href="/house-movers-in-dubai" className="link">House moving</Link> · <Link href="/villa-movers-in-dubai" className="link">Villa moving</Link></p>
</Card>
<Card heading="Apartment Moving" tone="white" media={<SiteImage file="apartment-movers-in-dubai-noble-movers-and-packers.webp" alt="Noble Movers and Packers apartment movers taking furniture through a Dubai tower lobby to the service lift" ratio="4/3" sizes="(min-width: 1024px) 380px, (min-width: 768px) 45vw, 92vw" />}>
<p>Studios upwards, planned around stair access or a lift slot where the building has one.</p>
<Button action="link" href="/apartment-movers-in-dubai" size="md" variant="neutral">Apartment moving</Button>
</Card>
<Card heading="Furniture-Only Moving" tone="white" media={<SiteImage file="crew-carrying-wrapped-furniture-noble-movers-and-packers.webp" alt="Noble Movers and Packers crew carrying a wrapped sofa into a covered moving truck" ratio="4/3" sizes="(min-width: 1024px) 380px, (min-width: 768px) 45vw, 92vw" />}>
<p>A sofa, a wardrobe or a bedroom set, with dismantling and reassembly if it is needed. No full household booking required.</p>
<Button action="link" href="/furniture-movers-in-dubai" size="md" variant="neutral">Furniture moving</Button>
</Card>
<Card heading="Office and Shop Moving" tone="white" media={<SiteImage file="packing-office-workstations-and-it-boxes-noble-movers-and-packers.webp" alt="Noble Movers and Packers crew packing office workstations and IT equipment into labelled crates" ratio="4/3" sizes="(min-width: 1024px) 380px, (min-width: 768px) 45vw, 92vw" />}>
<p>Workstations, IT equipment, stock and archives, moved outside trading hours so you reopen on time.</p>
<Button action="link" href="/office-movers-in-dubai" size="md" variant="neutral">Office moving</Button>
</Card>
<Card heading="Inter-Emirate Moving" tone="white" media={<SiteImage file="noble-crew-with-covered-truck-noble-movers-and-packers.webp" alt="The Noble Movers and Packers crew standing beside a covered moving truck in Dubai" ratio="4/3" sizes="(min-width: 1024px) 380px, (min-width: 768px) 45vw, 92vw" />}>
<p>Umm Al Quwain to Dubai, Sharjah, Ajman, Ras Al Khaimah or Abu Dhabi, run as a single continuous day.</p>
<p><Link href="/" className="link">Movers in Dubai</Link> · <Link href="/movers-in-sharjah" className="link">Movers in Sharjah</Link></p>
</Card>
</CardGrid>
</Band>
<SplitRow id="how-your-umm-al-quwain-move-works" heading="How Your Umm Al Quwain Move Works" intro={<>
<p>Six steps, in the order they happen. The price is agreed at step two and does not change after it.</p>
</>}>
<NumberedList>
<NumberedItem number={1} heading="Tell us about the move">
<p>Both addresses, the property type, your preferred date and roughly what needs moving, including anything bulky or fragile.</p>
</NumberedItem>
<NumberedItem number={2} heading="Free survey and fixed quote">
<p>A coordinator records the inventory and the access at both ends, then issues a written, all-inclusive quotation.</p>
</NumberedItem>
<NumberedItem number={3} heading="Packing and dismantling">
<p>Cartons, bubble wrap, breathable covers and labelled hardware bags. Beds, wardrobes and tables come apart properly.</p>
</NumberedItem>
<NumberedItem number={4} heading="Loading and transport">
<p>Padded, strapped and driven in a covered truck, with the longer inter-emirate leg built into the schedule.</p>
</NumberedItem>
<NumberedItem number={5} heading="Unloading and reassembly">
<p>Boxes go to the rooms marked on them and the furniture is rebuilt where you want it.</p>
</NumberedItem>
<NumberedItem number={6} heading="Walkthrough and handover">
<p>We check the inventory with you and settle anything on the delivery record before the crew leaves.</p>
<p>Questions first? <a href="tel:+971524848007" className="link">Call +971 52 484 8007</a>.</p>
</NumberedItem>
</NumberedList>
</SplitRow>
<PriceBand id="moving-costs" heading="Moving Costs" intro={<>
<p>Noble Movers and Packers starting prices for a full home move within Dubai, including packing materials, the crew, the truck, dismantling and reassembly. They are here to help you budget; an Umm Al Quwain move is confirmed after a free survey.</p>
</>}
table={<TableBox label="Moving Costs" dark price>
<table>
<thead><tr><th scope="col">Move type</th><th scope="col" className="pr-0 text-right">Noble price</th></tr></thead>
<tbody>
<tr><th scope="row">Studio apartment</th><td className="pr-0 text-right font-heading font-bold sm:whitespace-nowrap">From AED 550</td></tr>
<tr><th scope="row">1-bedroom apartment</th><td className="pr-0 text-right font-heading font-bold sm:whitespace-nowrap">From AED 800</td></tr>
<tr><th scope="row">2-bedroom apartment</th><td className="pr-0 text-right font-heading font-bold sm:whitespace-nowrap">From AED 1,350</td></tr>
<tr><th scope="row">3-bedroom apartment</th><td className="pr-0 text-right font-heading font-bold sm:whitespace-nowrap">From AED 1,550</td></tr>
<tr><th scope="row">Villa (any size)</th><td className="pr-0 text-right font-heading font-bold sm:whitespace-nowrap">Fixed price after a free survey</td></tr>
<tr><th scope="row">Office</th><td className="pr-0 text-right font-heading font-bold sm:whitespace-nowrap">Fixed price after a free survey</td></tr>
</tbody>
</table>
</TableBox>}
side={<>
<IconRow icon={MapPin} tone="dark">
<p>Starting prices exclude VAT. Villas and offices are priced after a free survey, in person or by video, with one fixed price in writing and no hidden fees or building access charges. An inter-emirate move adds travel time to the schedule.</p>
</IconRow>
<IconRow icon={Users} tone="dark">
<p>Volume and access move the figure more than distance does. A villa with driveway access and a wide hallway is quicker than a second-floor flat with a narrow stairwell, whatever the postcode.</p>
</IconRow>
<IconRow icon={Clock} tone="dark">
<p>Your own quotation follows a free survey and is fixed in writing before you book.</p>
</IconRow>
<IconRow icon={ReceiptText} tone="dark">
<p>For a real figure, <a href="tel:+971524848007" className="link">call +971 52 484 8007</a>.</p>
</IconRow>
</>} />
<SplitRow id="why-book-noble-movers-and-packers" tone="neutral" heading="Why Book Noble Movers and Packers" intro={<>
<p>What you get on an Umm Al Quwain job is exactly what you would get on a Dubai one.</p>
</>}>
<NumberedList>
<NumberedItem number={1} heading="A fixed quotation, in writing">
<p>Agreed after a free survey. If the scope genuinely changes we tell you before continuing and re-issue the quotation — we do not revise a price on the day.</p>
</NumberedItem>
<NumberedItem number={2} heading="Licensed and insured">
<p>Cargo and transit insurance on every move, subject to the policy terms. Ask us for the limits and exclusions in writing.</p>
</NumberedItem>
<NumberedItem number={3} heading="Trained crews">
<p>Packers, furniture handlers and drivers who do this every day, not labour hired for the morning.</p>
</NumberedItem>
<NumberedItem number={4} heading="Proper materials">
<p>Double-walled cartons, bubble wrap, breathable furniture covers, mattress covers and labelled bags for dismantled hardware.</p>
</NumberedItem>
<NumberedItem number={5} heading="One team across the emirates">
<p>The same crew loads in Umm Al Quwain and unloads in Dubai. Nothing is handed over to a third party mid-journey.</p>
</NumberedItem>
</NumberedList>
</SplitRow>
<Band id="areas-we-cover-in-umm-al-quwain" heading="Areas We Cover in Umm Al Quwain" intro={<>
<p>We move across the emirate, from the older districts by the creek to the newer inland communities.</p>
</>}>


<CardGrid cols={2}>
<Card heading="Umm Al Quwain city and the corniche" tone="neutral" icon={CircleCheck}>
<p>Al Raas, Al Salamah, Al Humrah and the older residential districts near the creek. Mostly villa and low-rise access, with narrow streets in places — we send a vehicle that fits.</p>
</Card>
<Card heading="Al Salam City and Al Riqqah" tone="neutral" icon={ClipboardCheck}>
<p>Apartment blocks and townhouses, often with stair access rather than a service lift. Crew size is planned around the floor and the stairwell.</p>
</Card>
<Card heading="Al Rafaah, Al Haditha and the inland communities" tone="neutral" icon={MapPin}>
<p>Larger villa plots and farm properties, with driveway access and bigger volumes, often split across two days.</p>
</Card>
<Card heading="Between Umm Al Quwain and the next emirate" tone="neutral" icon={MapPin}>
<p>Daily runs to <Link href="/" className="link">Dubai</Link>, <Link href="/movers-in-sharjah" className="link">Sharjah</Link>, <Link href="/movers-in-ajman" className="link">Ajman</Link> and <Link href="/movers-in-ras-al-khaimah" className="link">Ras Al Khaimah</Link>.</p>
</Card>
</CardGrid>
</Band>
<Band id="when-to-book-and-what-to-expect" tone="neutral" heading="When to Book, and What to Expect" intro={<>
<p>Allow about a week for a household move. That gives you time to confirm whether your building needs an approval, to arrange the utilities, and to let us hold the crew and vehicle for the date you want.</p>
<p>Between May and October we start early and aim to finish before the afternoon heat. From November to April the constraint is demand rather than weather, as lease cycles cluster and the best morning slots go first.</p>
<p>Our <Link href="/blog/dubai-moving-checklist" className="link">moving checklist</Link> works for any emirate, and the <Link href="/faqs" className="link">FAQs</Link> cover insurance, packing and building approvals in more detail.</p>
</>}>


</Band>
<Band id="movers-in-umm-al-quwain-your-questions-answered" heading="Movers in Umm Al Quwain: Your Questions Answered">


<CardGrid cols={3}>
<Card heading="Do you really cover Umm Al Quwain?" tone="neutral" icon={ShieldCheck}>
<p>Yes. We are a Dubai-based moving company and Umm Al Quwain is one of our regular service areas, both for moves within the emirate and for moves between Umm Al Quwain and Dubai, Sharjah, Ajman or Ras Al Khaimah.</p>
</Card>
<Card heading="Can you move me from Umm Al Quwain to Dubai?" tone="neutral" icon={ClipboardCheck}>
<p>That is one of the moves we do most often. It runs on the same fixed quotation and the same cargo and transit insurance; the difference is scheduling, because there are two sets of building rules and a longer drive. We plan it as one continuous day rather than two half days.</p>
</Card>
<Card heading="How much does a move in Umm Al Quwain cost?" tone="neutral" icon={ReceiptText}>
<p>It depends on the volume, the access at both properties and whether you need packing, handyman work or furniture reassembly. A full home move within Dubai starts from AED 550 for a studio and AED 800 for a 1-bedroom apartment; your own price is fixed in writing after a free survey.</p>
</Card>
<Card heading="Will my building need an approval?" tone="neutral" icon={FileCheck}>
<p>Many villas and low-rise buildings in Umm Al Quwain have no formal process, but some managed buildings and compounds do. Ask your management office, and get the answer in writing you can show security on the day. We will supply our trade licence and insurance certificate for the file.</p>
</Card>
<Card heading="Is the survey free if I am outside Dubai?" tone="neutral" icon={ClipboardCheck}>
<p>Yes. A coordinator visits, records the inventory and the access, and confirms the scope before you book. If a visit is not practical for a small furniture-only job, we can do it from photographs and measurements instead.</p>
</Card>
<Card heading="Which payment methods do you accept?" tone="neutral" icon={ReceiptText}>
<p>You can pay by cash, card or bank transfer. Your written quote shows the full amount, so what you pay on the day is what you agreed.</p>
</Card>
</CardGrid>
</Band>
<QuoteV2
heading="Get a Fixed Quote for Your Umm Al Quwain Move"
description={<>Send us both addresses, the property type, your preferred date and roughly what needs moving. We will arrange a free survey and come back with a written, all-inclusive quotation.</>}
buttonLabel="Request My Quote"
/>
    </>
  );
}
