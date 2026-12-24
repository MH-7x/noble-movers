import { Briefcase, Building2, ClipboardCheck, Clock, Fence, FileCheck, MapPin, ReceiptText, Truck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SiteImage } from "@/components/ui/site-image";
import { FaqAccordion, FaqItem } from "@/components/faq/faq-accordion";
import { Hero, Band, SplitRow, CardGrid, Card, CtaBar, TableBox, IconRow, PriceBand } from "@/components/page/blocks";
import { JsonLd } from "@/components/ui/json-ld";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Areas We Serve in Dubai | Noble Movers and Packers",
  description: "Noble Movers and Packers covers every Dubai community, from Dubai Marina and Downtown to Arabian Ranches and Mirdif, plus all seven emirates. Free quotes.",
  canonical: "https://noblemoversandpackersdubai.ae/areas-we-serve",
  image: "https://noblemoversandpackersdubai.ae/images/areas-we-serve-dubai-noble-movers-and-packers.webp",
  imageAlt: "Noble Movers and Packers pink moving truck driving through Dubai with the skyline behind",
  type: "article",
});

/** Page JSON-LD, from section 3 of noble/25-areas-we-serve.md. */
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://noblemoversandpackersdubai.ae/areas-we-serve#webpage",
      "url": "https://noblemoversandpackersdubai.ae/areas-we-serve",
      "name": "Areas We Serve in Dubai | Noble Movers and Packers",
      "description": "Noble Movers and Packers covers every Dubai community, from Dubai Marina and Downtown to Arabian Ranches and Mirdif, plus all seven emirates. Free quotes.",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/#website"
      },
      "publisher": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "inLanguage": "en-AE",
      "primaryImageOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/areas-we-serve#primaryimage"
      },
      "breadcrumb": {
        "@id": "https://noblemoversandpackersdubai.ae/areas-we-serve#breadcrumb"
      },
      "about": {
        "@id": "https://noblemoversandpackersdubai.ae/areas-we-serve#service"
      },
      "mainEntity": {
        "@id": "https://noblemoversandpackersdubai.ae/areas-we-serve#arealist"
      }
    },
    {
      "@type": "ImageObject",
      "@id": "https://noblemoversandpackersdubai.ae/areas-we-serve#primaryimage",
      "url": "https://noblemoversandpackersdubai.ae/images/areas-we-serve-dubai-noble-movers-and-packers.webp",
      "contentUrl": "https://noblemoversandpackersdubai.ae/images/areas-we-serve-dubai-noble-movers-and-packers.webp",
      "caption": "Noble Movers and Packers pink moving truck driving through Dubai with the skyline behind"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://noblemoversandpackersdubai.ae/areas-we-serve#breadcrumb",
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
        }
      ]
    },
    {
      "@type": "Service",
      "@id": "https://noblemoversandpackersdubai.ae/areas-we-serve#service",
      "name": "Areas We Serve",
      "serviceType": "Moving and Packing Services",
      "url": "https://noblemoversandpackersdubai.ae/areas-we-serve",
      "provider": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "areaServed": [
        {
          "@type": "Place",
          "name": "Dubai Marina",
          "containedInPlace": {
            "@type": "City",
            "name": "Dubai"
          }
        },
        {
          "@type": "Place",
          "name": "Business Bay",
          "containedInPlace": {
            "@type": "City",
            "name": "Dubai"
          }
        },
        {
          "@type": "Place",
          "name": "Jumeirah Village Circle (JVC)",
          "containedInPlace": {
            "@type": "City",
            "name": "Dubai"
          }
        },
        {
          "@type": "Place",
          "name": "Mirdif",
          "containedInPlace": {
            "@type": "City",
            "name": "Dubai"
          }
        },
        {
          "@type": "Place",
          "name": "Dubai Hills Estate",
          "containedInPlace": {
            "@type": "City",
            "name": "Dubai"
          }
        },
        {
          "@type": "Place",
          "name": "Downtown Dubai",
          "containedInPlace": {
            "@type": "City",
            "name": "Dubai"
          }
        },
        {
          "@type": "Place",
          "name": "Arabian Ranches",
          "containedInPlace": {
            "@type": "City",
            "name": "Dubai"
          }
        },
        {
          "@type": "Place",
          "name": "Al Barsha",
          "containedInPlace": {
            "@type": "City",
            "name": "Dubai"
          }
        },
        {
          "@type": "Place",
          "name": "Jumeirah",
          "containedInPlace": {
            "@type": "City",
            "name": "Dubai"
          }
        },
        {
          "@type": "Place",
          "name": "Deira",
          "containedInPlace": {
            "@type": "City",
            "name": "Dubai"
          }
        },
        {
          "@type": "Place",
          "name": "Al Quoz",
          "containedInPlace": {
            "@type": "City",
            "name": "Dubai"
          }
        },
        {
          "@type": "Place",
          "name": "Palm Jumeirah",
          "containedInPlace": {
            "@type": "City",
            "name": "Dubai"
          }
        },
        {
          "@type": "Place",
          "name": "Al Sufouh",
          "containedInPlace": {
            "@type": "City",
            "name": "Dubai"
          }
        },
        {
          "@type": "Place",
          "name": "La Mer",
          "containedInPlace": {
            "@type": "City",
            "name": "Dubai"
          }
        },
        {
          "@type": "Place",
          "name": "Jumeirah Park",
          "containedInPlace": {
            "@type": "City",
            "name": "Dubai"
          }
        },
        {
          "@type": "Place",
          "name": "Jumeirah Golf Estates",
          "containedInPlace": {
            "@type": "City",
            "name": "Dubai"
          }
        },
        {
          "@type": "Place",
          "name": "Al Furjan",
          "containedInPlace": {
            "@type": "City",
            "name": "Dubai"
          }
        },
        {
          "@type": "Place",
          "name": "Arjan",
          "containedInPlace": {
            "@type": "City",
            "name": "Dubai"
          }
        },
        {
          "@type": "Place",
          "name": "Majan",
          "containedInPlace": {
            "@type": "City",
            "name": "Dubai"
          }
        },
        {
          "@type": "Place",
          "name": "Remraam",
          "containedInPlace": {
            "@type": "City",
            "name": "Dubai"
          }
        },
        {
          "@type": "Place",
          "name": "Villanova",
          "containedInPlace": {
            "@type": "City",
            "name": "Dubai"
          }
        },
        {
          "@type": "Place",
          "name": "Dubailand",
          "containedInPlace": {
            "@type": "City",
            "name": "Dubai"
          }
        },
        {
          "@type": "Place",
          "name": "DAMAC Hills 2",
          "containedInPlace": {
            "@type": "City",
            "name": "Dubai"
          }
        },
        {
          "@type": "Place",
          "name": "Tilal Al Ghaf",
          "containedInPlace": {
            "@type": "City",
            "name": "Dubai"
          }
        },
        {
          "@type": "Place",
          "name": "Al Barari",
          "containedInPlace": {
            "@type": "City",
            "name": "Dubai"
          }
        },
        {
          "@type": "Place",
          "name": "Dubai Production City",
          "containedInPlace": {
            "@type": "City",
            "name": "Dubai"
          }
        },
        {
          "@type": "Place",
          "name": "Dubai Sports City",
          "containedInPlace": {
            "@type": "City",
            "name": "Dubai"
          }
        },
        {
          "@type": "Place",
          "name": "Motor City",
          "containedInPlace": {
            "@type": "City",
            "name": "Dubai"
          }
        },
        {
          "@type": "Place",
          "name": "Dubai Silicon Oasis",
          "containedInPlace": {
            "@type": "City",
            "name": "Dubai"
          }
        },
        {
          "@type": "Place",
          "name": "Nad Al Sheba",
          "containedInPlace": {
            "@type": "City",
            "name": "Dubai"
          }
        },
        {
          "@type": "Place",
          "name": "Nad Al Hamar",
          "containedInPlace": {
            "@type": "City",
            "name": "Dubai"
          }
        },
        {
          "@type": "Place",
          "name": "Al Warqa",
          "containedInPlace": {
            "@type": "City",
            "name": "Dubai"
          }
        }
      ],
      "description": "Noble Movers and Packers covers every Dubai community, from Dubai Marina and Downtown to Arabian Ranches and Mirdif, plus all seven emirates. Free quotes.",
      "mainEntityOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/areas-we-serve#webpage"
      },
      "image": {
        "@id": "https://noblemoversandpackersdubai.ae/areas-we-serve#primaryimage"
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
        "url": "https://noblemoversandpackersdubai.ae/areas-we-serve",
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
      "@type": "ItemList",
      "@id": "https://noblemoversandpackersdubai.ae/areas-we-serve#arealist",
      "name": "Dubai areas served by Noble Movers and Packers",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Movers and Packers in Dubai Marina",
          "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-marina"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Movers and Packers in Business Bay",
          "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-business-bay"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Movers and Packers in JVC",
          "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-jvc"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Movers and Packers in Mirdif",
          "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-mirdif"
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Movers and Packers in Dubai Hills Estate",
          "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-dubai-hills-estate"
        },
        {
          "@type": "ListItem",
          "position": 6,
          "name": "Movers and Packers in Downtown Dubai",
          "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-downtown-dubai"
        },
        {
          "@type": "ListItem",
          "position": 7,
          "name": "Movers and Packers in Arabian Ranches",
          "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-arabian-ranches"
        },
        {
          "@type": "ListItem",
          "position": 8,
          "name": "Movers and Packers in Al Barsha",
          "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-barsha"
        },
        {
          "@type": "ListItem",
          "position": 9,
          "name": "Movers and Packers in Jumeirah",
          "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-jumeirah"
        },
        {
          "@type": "ListItem",
          "position": 10,
          "name": "Movers and Packers in Deira",
          "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-deira"
        },
        {
          "@type": "ListItem",
          "position": 11,
          "name": "Movers and Packers in Al Quoz",
          "url": "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-quoz"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://noblemoversandpackersdubai.ae/areas-we-serve#faq",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/areas-we-serve#webpage"
      },
      "mainEntity": [
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/areas-we-serve#question-1",
          "name": "Do you cover all areas of Dubai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We move homes and offices in every Dubai community, including the areas listed on this page and newer communities such as DAMAC Hills 2, Tilal Al Ghaf, Villanova, Arjan, Majan, Remraam and Al Furjan. Tell us your pickup and delivery areas and we will confirm the date."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/areas-we-serve#question-2",
          "name": "Do you charge more for some areas?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Our starting prices are the same across Dubai. The final price depends on the volume of furniture, floor and lift access, and distance, so a high-floor tower or a long villa driveway can add time."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/areas-we-serve#question-3",
          "name": "Can you help with building permits and gate access?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. The building or community issues the permit to the resident, but we tell you what to request and when, supply our licence and insurance documents, and plan the crew around your lift slot or gate access."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/areas-we-serve#question-4",
          "name": "Do you move between Dubai and other emirates?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We move between Dubai, Sharjah, Ajman, Abu Dhabi, Al Ain, Ras Al Khaimah, Fujairah and Umm Al Quwain."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/areas-we-serve#question-5",
          "name": "How do I get a quote?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Call or WhatsApp +971 52 484 8007 with your pickup area, delivery area, moving date and a list of large items. We reply with a fixed quote in writing."
          }
        }
      ]
    }
  ]
};

export default function AreasWeServePage() {
  return (
    <>
<JsonLd data={schema} />
<Hero
title={<>Movers and Packers Across Dubai: <span className="text-primary">Areas We Serve</span></>}
media={<SiteImage file="areas-we-serve-dubai-noble-movers-and-packers.webp" alt="Noble Movers and Packers pink moving truck driving through Dubai with the skyline behind" ratio="4/3" sizes="(min-width: 1024px) 560px, 100vw" eager />}
actions={<>
<Button action="whatsapp" size="md">Get a Free Moving Quote</Button>
<Button action="call" size="md" variant="dark">Call +971 52 484 8007</Button>
</>}
>
<p>Noble Movers and Packers moves homes and offices in every Dubai community, from high-rise towers in Dubai Marina and Downtown to family villas in Arabian Ranches and Mirdif. Each area has its own access rules, building permits and traffic patterns, so we plan every move around the community you are leaving and the one you are moving into.</p>
<p>Choose your area below for local moving advice, the paperwork your building or community usually asks for, and starting prices for your move.</p>
</Hero>
<SplitRow id="dubai-communities-we-cover" heading="Dubai Communities We Cover" intro={<>
<p>Every community page explains how a move works in that part of Dubai: the buildings, the service lifts, gate access, the roads trucks can use, and the problems we see most often.</p>
</>}>


<ul role="list" className="grid grid-cols-1 gap-4">
<IconRow heading="High-Rise and Waterfront Communities" icon={Building2} tone="neutral">
<p>Tower moves depend on the service lift, the loading bay and the time slot the building gives you.</p>
<ul>
<li><Link href="/movers-and-packers-in-dubai-marina" className="link">Movers and Packers in Dubai Marina</Link>: JBR, Marina Promenade, Marina Gate, JLT and Bluewaters.</li>
<li><Link href="/movers-and-packers-in-downtown-dubai" className="link">Movers and Packers in Downtown Dubai</Link>: Burj Khalifa district, Burj Boulevard towers, Old Town and Opera District.</li>
<li><Link href="/movers-and-packers-in-business-bay" className="link">Movers and Packers in Business Bay</Link>: apartments, offices, shops and clinics along the canal.</li>
</ul>
</IconRow>
<IconRow heading="Villa and Family Communities" icon={MapPin} tone="neutral">
<p>Villa moves bring larger inventories, gardens, garages and gated entry, so most are priced after a free survey.</p>
<ul>
<li><Link href="/movers-and-packers-in-arabian-ranches" className="link">Movers and Packers in Arabian Ranches</Link>: Arabian Ranches 1, 2 and 3 villas and townhouses.</li>
<li><Link href="/movers-and-packers-in-dubai-hills-estate" className="link">Movers and Packers in Dubai Hills Estate</Link>: new handovers, villas, townhouses and Park Heights apartments.</li>
<li><Link href="/movers-and-packers-in-mirdif" className="link">Movers and Packers in Mirdif</Link>: villas, townhouses and Uptown Mirdif apartments near the airport.</li>
<li><Link href="/movers-and-packers-in-jumeirah" className="link">Movers and Packers in Jumeirah</Link>: Jumeirah 1, 2 and 3, Umm Suqeim and Palm Jumeirah villas, art and fine furniture.</li>
</ul>
<p>We also move villas and townhouses in <Link href="/villa-movers-in-jumeirah-1-2-3" className="link">Jumeirah villas</Link>, <Link href="/movers-and-packers-in-la-mer" className="link">La Mer</Link> beach villas, <Link href="/movers-and-packers-in-jumeirah-park" className="link">Jumeirah Park</Link>, <Link href="/movers-and-packers-in-jumeirah-golf-estates" className="link">Jumeirah Golf Estates</Link>, <Link href="/movers-and-packers-in-al-barari" className="link">Al Barari</Link>, <Link href="/movers-and-packers-in-tilal-al-ghaf" className="link">Tilal Al Ghaf</Link>, <Link href="/movers-and-packers-in-damac-hills-2" className="link">DAMAC Hills 2</Link> and <Link href="/movers-and-packers-in-villanova" className="link">Villanova</Link>.</p>
</IconRow>
<IconRow heading="Mixed and Established Districts" icon={MapPin} tone="neutral">
<p>These areas mix apartments, villas, older buildings and busy streets, where stairs, parking and truck size matter.</p>
<ul>
<li><Link href="/movers-and-packers-in-jvc" className="link">Movers and Packers in JVC</Link>: Jumeirah Village Circle apartments, townhouses and villas.</li>
<li><Link href="/movers-and-packers-in-al-barsha" className="link">Movers and Packers in Al Barsha</Link>: Barsha 1, 2 and 3 villas, Barsha South and Barsha Heights.</li>
<li><Link href="/movers-and-packers-in-deira" className="link">Movers and Packers in Deira</Link>: older buildings, shared apartments, shops and trading units.</li>
</ul>
<p>We also cover <Link href="/movers-and-packers-in-al-furjan" className="link">Al Furjan</Link>, <Link href="/movers-and-packers-in-arjan" className="link">Arjan</Link>, <Link href="/movers-and-packers-in-majan" className="link">Majan</Link>, <Link href="/movers-and-packers-in-remraam" className="link">Remraam</Link> and the rest of <Link href="/movers-and-packers-in-dubailand" className="link">Dubailand</Link>, plus <Link href="/movers-and-packers-in-dubai-sports-city" className="link">Dubai Sports City</Link>, <Link href="/movers-and-packers-in-motor-city" className="link">Motor City</Link>, <Link href="/movers-and-packers-in-nad-al-sheba" className="link">Nad Al Sheba</Link>, <Link href="/movers-and-packers-in-nad-al-hamar" className="link">Nad Al Hamar</Link> and <Link href="/movers-and-packers-in-al-warqa" className="link">Al Warqa</Link>.</p>
</IconRow>
<IconRow heading="Commercial and Industrial Areas" icon={Briefcase} tone="neutral">
<ul>
<li><Link href="/movers-and-packers-in-al-quoz" className="link">Movers and Packers in Al Quoz</Link>: warehouses, showrooms, workshops, offices and staff accommodation.</li>
</ul>
<p>Moving somewhere not listed? We also move homes and offices in <Link href="/movers-and-packers-in-palm-jumeirah" className="link">Palm Jumeirah</Link>, <Link href="/movers-and-packers-in-jlt" className="link">JLT</Link>, JVT, The Greens, The Springs, DAMAC Hills, DAMAC Hills 2, Emirates Hills, Town Square, Motor City, Sports City, <Link href="/movers-and-packers-in-dubai-production-city" className="link">Dubai Production City</Link> (IMPZ), <Link href="/movers-and-packers-in-dubai-silicon-oasis" className="link">Dubai Silicon Oasis</Link>, <Link href="/movers-and-packers-in-al-sufouh" className="link">Al Sufouh</Link>, <Link href="/movers-and-packers-in-al-nahda" className="link">Al Nahda</Link>, Al Warqa, Al Khawaneej, Bur Dubai and Al Jaddaf. <Link href="/contact-us" className="link">Contact us</Link> with your pickup and delivery areas.</p>
</IconRow>
</ul>
</SplitRow>
<Band id="how-moving-changes-from-one-dubai-area-to-anothe" tone="neutral" heading="How Moving Changes From One Dubai Area to Another" intro={<>
<p>A move from a Marina tower to a Dubai Hills villa is two different jobs joined by one truck. We look at both ends before we send a crew.</p>
</>}>


<CardGrid cols={2}>
<Card heading="Towers and Apartment Buildings" tone="white" icon={Building2}>
<p>Most towers ask for a move-in or move-out permit, a booked service lift and a refundable deposit, and many only allow moves at set hours. We tell you what to ask building management for, plan the crew around the lift slot, and protect lifts and corridors on the day. Read our <Link href="/blog/building-noc-and-moving-permit-guide" className="link">building NOC and moving permit guide</Link> before you apply.</p>
</Card>
<Card heading="Gated Villa Communities" tone="white" icon={Fence}>
<p>Communities such as Arabian Ranches, Dubai Hills Estate, Emirates Hills, DAMAC Hills 2, Tilal Al Ghaf, Al Barari and Jumeirah Park need gate clearance for the truck and crew, and some limit moving hours or truck size. Villas also hold more than their bedroom count suggests, so we survey first. See our <Link href="/villa-movers-in-dubai" className="link">villa movers in Dubai</Link> service.</p>
</Card>
<Card heading="Older Districts and Busy Streets" tone="white" icon={MapPin}>
<p>In Deira, Al Karama, Bur Dubai and parts of Al Barsha, the challenge is the street rather than the building: tight parking, no service lift and stair carries. We choose the truck size to fit the street and add crew for stairs.</p>
</Card>
<Card heading="Commercial and Office Areas" tone="white" icon={Briefcase}>
<p>Business Bay, DIFC, Barsha Heights, Al Quoz and Dubai Production City moves often happen out of hours, so the business can keep running. Our <Link href="/office-movers-in-dubai" className="link">office movers in Dubai</Link> handle IT, files and workstations, with weekend and night moves available.</p>
</Card>
</CardGrid>
</Band>
<PriceBand id="starting-prices-for-a-move-anywhere-in-dubai" heading="Starting Prices for a Move Anywhere in Dubai" intro={<>
<p>A full home move with Noble Movers and Packers starts from AED 550 for a studio, AED 800 for a 1-bedroom, AED 1,350 for a 2-bedroom and AED 1,550 for a 3-bedroom apartment, including packing materials, crew, truck, dismantling and reassembly.</p>
</>}
table={<TableBox label="Starting Prices for a Move Anywhere in Dubai" dark price>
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
<p>The final price depends on the volume of furniture, floor and lift access, and distance. Villas and offices are priced after a free survey, in person or by video, with one fixed price in writing and no hidden fees or building access charges. We accept cash, card and bank transfer.</p>
</IconRow>
</>} />
<Band id="moving-between-dubai-and-other-emirates" heading="Moving Between Dubai and Other Emirates" intro={<>
<p>Noble Movers and Packers also moves homes and offices between Dubai and every other emirate, with the same crew loading and unloading your belongings.</p>
<ul>
<li><Link href="/movers-in-sharjah" className="link">Movers in Sharjah</Link></li>
<li><Link href="/movers-in-ajman" className="link">Movers in Ajman</Link></li>
<li><Link href="/movers-and-packers-in-abu-dhabi" className="link">Movers in Abu Dhabi</Link></li>
<li><Link href="/movers-in-ras-al-khaimah" className="link">Movers in Ras Al Khaimah</Link></li>
<li><Link href="/movers-in-al-ain" className="link">Movers in Al Ain</Link></li>
<li><Link href="/movers-in-fujairah" className="link">Movers in Fujairah</Link></li>
<li><Link href="/movers-in-umm-al-quwain" className="link">Movers in Umm Al Quwain</Link></li>
</ul>
</>}>


</Band>
<Band id="why-dubai-residents-choose-noble-movers-and-pack" tone="neutral" heading="Why Dubai Residents Choose Noble Movers and Packers">
<CardGrid cols={3}>
<Card heading="2,500+ moves completed" tone="white" icon={Truck}>
<p>since 2018, across towers, villas and offices.</p>
</Card>
<Card heading="Rated 4.9 out of 5" tone="white" icon={ClipboardCheck}>
<p>from 700+ reviews.</p>
</Card>
<Card heading="Fully licensed" tone="white" icon={FileCheck}>
<p>by Dubai Municipality, with cargo and transit insurance on every move.</p>
</Card>
<Card heading="One fixed price in writing" tone="white" icon={ReceiptText}>
<p>, with no hidden fees or building access charges.</p>
</Card>
<Card heading="Open 24 hours" tone="white" icon={Clock}>
<p>, with same-day, weekend and night moves, subject to availability and permits.</p>
</Card>
</CardGrid>

</Band>
<FaqAccordion heading="Frequently Asked Questions About Our Dubai Service Areas">
<FaqItem question="Do you cover all areas of Dubai?" open>
<p>Yes. We move homes and offices in every Dubai community, including the areas listed on this page and newer communities such as DAMAC Hills 2, Tilal Al Ghaf, Villanova, Arjan, Majan, Remraam and Al Furjan. Tell us your pickup and delivery areas and we will confirm the date.</p>
</FaqItem>
<FaqItem question="Do you charge more for some areas?">
<p>Our starting prices are the same across Dubai. The final price depends on the volume of furniture, floor and lift access, and distance, so a high-floor tower or a long villa driveway can add time.</p>
</FaqItem>
<FaqItem question="Can you help with building permits and gate access?">
<p>Yes. The building or community issues the permit to the resident, but we tell you what to request and when, supply our licence and insurance documents, and plan the crew around your lift slot or gate access.</p>
</FaqItem>
<FaqItem question="Do you move between Dubai and other emirates?">
<p>Yes. We move between Dubai, Sharjah, Ajman, Abu Dhabi, Al Ain, Ras Al Khaimah, Fujairah and Umm Al Quwain.</p>
</FaqItem>
<FaqItem question="How do I get a quote?">
<p>Call or WhatsApp +971 52 484 8007 with your pickup area, delivery area, moving date and a list of large items. We reply with a fixed quote in writing.</p>
<CtaBar><strong>Get a fixed quote for your Dubai move.</strong> Call <a href="tel:+971524848007" className="link">+971 52 484 8007</a>, <a href="https://wa.me/971524848007?text=Hi%20Noble%20Movers%2C%20I%20need%20a%20moving%20quote." className="link">WhatsApp us</a> or email <a href="mailto:noblemoversandpackers@gmail.com" className="link">noblemoversandpackers@gmail.com</a>. We answer 24 hours a day.</CtaBar>
</FaqItem>
</FaqAccordion>
    </>
  );
}
