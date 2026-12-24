import {
  Briefcase,
  Building2,
  ClipboardCheck,
  Clock,
  Fence,
  FileCheck,
  Headset,
  MapPin,
  Package,
  PackageOpen,
  ReceiptText,
  ShieldCheck,
  Star,
  Sun,
  Truck,
  Users,
  Wrench,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SiteImage } from "@/components/ui/site-image";
import { TrustBarMarquee } from "@/components/trust/trust-bar-marquee";
import { QuoteV2 } from "@/components/quote/quote-v2";
import { ReviewsSection } from "@/components/reviews/reviews-section";
import { FaqAccordion, FaqItem } from "@/components/faq/faq-accordion";
import { ProcessRoute, ProcessStep } from "@/components/process/process-route";
import { processIcons } from "@/components/process/process-icons";
import { BlogCard, BlogSection } from "@/components/blog/blog-cards";
import {
  HeroCentered,
  Band,
  SplitRow,
  Prose,
  CardGrid,
  Card,
  CheckItem,
  CtaBar,
  TableBox,
  IconRow,
  PriceBand,
} from "@/components/page/blocks";
import { JsonLd } from "@/components/ui/json-ld";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Movers and Packers in Dubai | Noble Movers and Packers",
  description:
    "Movers and packers in Dubai for house, villa, apartment, office and furniture moves. Insured, fixed quotes from AED 550, open 24/7. Call +971 52 484 8007.",
  canonical: "https://noblemoversandpackersdubai.ae/",
  image:
    "https://noblemoversandpackersdubai.ae/images/noble-movers-and-packers-in-dubai-truck.webp",
  imageAlt:
    "Noble Movers and Packers pink truck and crew loading a sofa in Dubai",
  type: "website",
});

/** Page JSON-LD, from section 3 of noble/01-home.md. */
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://noblemoversandpackersdubai.ae/#webpage",
      url: "https://noblemoversandpackersdubai.ae/",
      name: "Movers and Packers in Dubai | Noble Movers and Packers",
      description:
        "Movers and packers in Dubai for house, villa, apartment, office and furniture moves. Insured, fixed quotes from AED 550, open 24/7. Call +971 52 484 8007.",
      isPartOf: {
        "@id": "https://noblemoversandpackersdubai.ae/#website",
      },
      publisher: {
        "@id": "https://noblemoversandpackersdubai.ae/#organization",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@id": "https://noblemoversandpackersdubai.ae/#primaryimage",
      },
      about: {
        "@id": "https://noblemoversandpackersdubai.ae/#service",
      },
      mainEntity: {
        "@id": "https://noblemoversandpackersdubai.ae/#service",
      },
    },
    {
      "@type": "ImageObject",
      "@id": "https://noblemoversandpackersdubai.ae/#primaryimage",
      url: "https://noblemoversandpackersdubai.ae/images/noble-movers-and-packers-in-dubai-truck.webp",
      contentUrl:
        "https://noblemoversandpackersdubai.ae/images/noble-movers-and-packers-in-dubai-truck.webp",
      caption:
        "Noble Movers and Packers pink truck and crew loading a sofa in Dubai",
    },
    {
      "@type": "Service",
      "@id": "https://noblemoversandpackersdubai.ae/#service",
      name: "Movers and Packers in Dubai",
      serviceType: "Moving and Packing Services",
      url: "https://noblemoversandpackersdubai.ae/",
      provider: {
        "@id": "https://noblemoversandpackersdubai.ae/#organization",
      },
      areaServed: {
        "@type": "City",
        name: "Dubai",
        containedInPlace: {
          "@type": "Country",
          name: "United Arab Emirates",
        },
      },
      description:
        "Movers and packers in Dubai for house, villa, apartment, office and furniture moves. Insured, fixed quotes from AED 550, open 24/7. Call +971 52 484 8007.",
      mainEntityOfPage: {
        "@id": "https://noblemoversandpackersdubai.ae/#webpage",
      },
      image: {
        "@id": "https://noblemoversandpackersdubai.ae/#primaryimage",
      },
      offers: {
        "@type": "Offer",
        priceCurrency: "AED",
        price: "550",
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: 550,
          priceCurrency: "AED",
          valueAddedTaxIncluded: false,
        },
        description:
          "Studio apartment move from AED 550; 1-bedroom from AED 800; 2-bedroom from AED 1,350; 3-bedroom from AED 1,550. Villas and offices priced after a free survey.",
        url: "https://noblemoversandpackersdubai.ae/",
        seller: {
          "@id": "https://noblemoversandpackersdubai.ae/#organization",
        },
      },
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://noblemoversandpackersdubai.ae/#faq",
      isPartOf: {
        "@id": "https://noblemoversandpackersdubai.ae/#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/#question-1",
          name: "How much do movers and packers in Dubai cost?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Moving costs in Dubai depend on the property size, amount of furniture and belongings, packing required, access conditions, distance and any special handling involved. A full home move starts from AED 550 for a studio, AED 800 for a 1-bedroom, AED 1,350 for a 2-bedroom and AED 1,550 for a 3-bedroom apartment, while villas are priced after a free survey. We assess the actual move requirements before providing a fixed, all-inclusive quote.",
          },
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/#question-2",
          name: "What services do movers and packers provide?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Moving and packing services can include packing belongings, furniture protection and dismantling, loading, transportation, unloading and furniture reassembly. We can also provide unpacking and final setup on request, depending on the moving service booked.",
          },
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/#question-3",
          name: "Is Noble Movers and Packers licensed and insured?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We are a fully licensed moving company and provides full cargo and transit insurance on all moves.",
          },
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/#question-4",
          name: "Do you dismantle and reassemble furniture?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Beds, wardrobes, sofas and other large furniture can be dismantled where necessary, padded and protected for transport, then reassembled at the new property. Our furniture movers in Dubai handle furniture-only moves as well as furniture included in larger relocations.",
          },
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/#question-5",
          name: "Do you handle moving NOCs and lift bookings?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We help with the paperwork. Your building issues the NOC to the resident or tenant, so the application comes from you. Noble Movers and Packers sends its trade licence, truck and crew details for it and plans the move around your approved lift slot. Requirements vary by property, so these details are checked as part of the moving plan.",
          },
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/#question-6",
          name: "Can you move apartments and villas in Dubai?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We handle both apartment and villa relocations across Dubai. Our apartment movers in Dubai can coordinate building access and lift requirements, while our villa movers in Dubai are suited to larger inventories, furniture handling and multi-room moves.",
          },
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/#question-7",
          name: "Do you provide office moving services?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Our office movers in Dubai handle office furniture, files and IT equipment, with relocation plans that can be arranged around business working hours to help reduce disruption.",
          },
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/#question-8",
          name: "Which areas of Dubai do you serve?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We serve customers across Dubai, including Dubai Marina, Downtown Dubai, Business Bay, JLT, JVC, Palm Jumeirah, Al Barsha, Mirdif, Dubai Hills, Arabian Ranches, Deira, Bur Dubai, Dubai Silicon Oasis, DAMAC Hills 2, Tilal Al Ghaf, Al Furjan, Arjan, Dubailand, Dubai Sports City, Motor City, Al Sufouh and many other residential and business districts.",
          },
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/#question-9",
          name: "Do you provide moving services outside Dubai?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. In addition to Dubai, Noble Movers and Packers provides moving services across Sharjah, Ajman, Abu Dhabi, Ras Al Khaimah, Al Ain, Fujairah and Umm Al Quwain, including inter-emirate residential, office and furniture moves.",
          },
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/#question-10",
          name: "How does Noble Movers and Packers handle moves during Dubai's summer?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "From May to October, Noble Movers and Packers adjusts moving operations for Dubai's hotter conditions. Where practical, moves are scheduled earlier in the day, vehicles spend as little time as possible standing in direct sun and heat-sensitive belongings are loaded last and unloaded first.",
          },
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/#question-11",
          name: "How far in advance should I book movers in Dubai?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Book one to two weeks ahead for most apartment moves, and two to three weeks ahead for villas and offices. The last days of the month and the first days of the next are the busiest, because that is when most tenancies end. A mid-month weekday is easier to book if your dates are flexible. For an urgent move, call us, as same-day slots are often possible.",
          },
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/#question-12",
          name: "Which payment methods do you accept?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can pay by cash, card or bank transfer. Your written quote shows the full amount, so what you pay on the day is what you agreed.",
          },
        },
      ],
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={schema} />
      <HeroCentered
        title={
          <>
            Noble Movers and Packers{" "}
            <span className="text-primary">in Dubai & UAE</span>
          </>
        }
        actions={
          <>
            <Button action="whatsapp" size="md">
              Get a Free Moving Quote
            </Button>
            <Button action="call" size="md" variant="dark">
              Call or WhatsApp 052 4848007
            </Button>
          </>
        }
      >
        <p>
          Noble Movers and Packers in Dubai is a professional moving company
          providing packing and relocation services for homes, apartments,
          villas, offices and furniture.
        </p>
      </HeroCentered>
      <TrustBarMarquee />
      <SplitRow
        id="trusted-movers-in-dubai-with-2-500-moves-complet"
        heading="Trusted Movers in Dubai With 2,500+ Moves Completed"
        aside={
          <SiteImage
            file="noble-movers-and-packers-in-dubai-truck.webp"
            alt="Noble Movers and Packers pink truck and crew loading a sofa in Dubai"
            ratio="16/9"
            sizes="(min-width: 1024px) 480px, 100vw"
          />
        }
      >
        <Prose>
          <p>
            Our movers in Dubai handle the practical work behind the move - from
            packing and furniture preparation to loading, transportation,
            reassembly and final setup.
          </p>
          <p>
            With full cargo and transit insurance and fixed, all-inclusive
            quotes, you know what is covered before moving day. We have
            completed 2,500 successful moves and hold a 4.9★ rating based on
            700+ reviews.{" "}
            <Link href="#reviews" className="link">
              Read our reviews
            </Link>
            .
          </p>
        </Prose>
      </SplitRow>
      <QuoteV2
        heading="Request a Quote for Your Dubai Move"
        description={
          <>
            Tell us what you are moving, your current and new locations,
            preferred moving date and any access details you already know. We
            will review the requirements and arrange the next step for your
            quote.
          </>
        }
      />
      <Band
        id="complete-moving-services-in-dubai"
        tone="neutral"
        heading="Complete Moving Services in Dubai"
        intro={
          <>
            <p>
              Every move has a different set of priorities. An apartment
              relocation may depend on lift access and building approval, while
              a villa or office move can involve a larger inventory, furniture
              dismantling and more detailed planning.
            </p>
            <p>
              Noble Movers and Packers provides moving services in Dubai for
              homes, businesses, furniture and specialist moving needs, with
              each move planned around the property, access requirements and
              items being transported.
            </p>
          </>
        }
      >
        <CardGrid cols={3}>
          <Card
            heading="Local Movers in Dubai"
            tone="white"
            media={
              <SiteImage
                file="local-movers-in-dubai-noble-movers-and-packers.webp"
                alt="Local movers from Noble Movers and Packers unloading a small move from a covered truck in Dubai"
                ratio="4/3"
                sizes="(min-width: 1024px) 380px, (min-width: 768px) 45vw, 92vw"
              />
            }
          >
            <p>
              Moving within the city still needs planning, especially when
              parking, access or building rules are involved.
            </p>
            <p>
              Our{" "}
              <Link href="/local-movers-in-dubai" className="link">
                local movers in Dubai
              </Link>{" "}
              handle small and local relocations with packing, loading,
              transportation and unloading arranged around the move.
            </p>
          </Card>
          <Card
            heading="House Movers in Dubai"
            tone="white"
            media={
              <SiteImage
                file="house-movers-in-dubai-noble-movers-and-packers.webp"
                alt="Noble Movers and Packers house movers carrying furniture and labelled boxes out of a family home in Dubai"
                ratio="4/3"
                sizes="(min-width: 1024px) 380px, (min-width: 768px) 45vw, 92vw"
              />
            }
          >
            <p>
              A full household move can involve packed boxes, appliances, beds,
              wardrobes and other large furniture.
            </p>
            <p>
              Our{" "}
              <Link href="/house-movers-in-dubai" className="link">
                house movers in Dubai
              </Link>{" "}
              provide packing, secure loading, transportation, unloading and
              furniture setup at your new home.
            </p>
          </Card>
          <Card
            heading="Apartment Movers in Dubai"
            tone="white"
            media={
              <SiteImage
                file="apartment-movers-in-dubai-noble-movers-and-packers.webp"
                alt="Noble Movers and Packers apartment movers taking furniture through a Dubai tower lobby to the service lift"
                ratio="4/3"
                sizes="(min-width: 1024px) 380px, (min-width: 768px) 45vw, 92vw"
              />
            }
          >
            <p>
              Apartment relocations often depend on building access as much as
              the move itself.
            </p>
            <p>
              Our{" "}
              <Link href="/apartment-movers-in-dubai" className="link">
                apartment movers in Dubai
              </Link>{" "}
              handle studio and apartment moves while coordinating practical
              requirements such as building NOCs, lift bookings and access
              arrangements where needed.
            </p>
          </Card>
          <Card
            heading="Villa Movers in Dubai"
            tone="white"
            media={
              <SiteImage
                file="villa-movers-in-dubai-noble-movers-and-packers.webp"
                alt="Noble Movers and Packers villa movers carrying wrapped furniture along a villa driveway in Dubai"
                ratio="4/3"
                sizes="(min-width: 1024px) 380px, (min-width: 768px) 45vw, 92vw"
              />
            }
          >
            <p>
              Villa moves usually involve more rooms, larger furniture and extra
              coordination in gated communities.
            </p>
            <p>
              Our{" "}
              <Link href="/villa-movers-in-dubai" className="link">
                villa movers in Dubai
              </Link>{" "}
              plan the packing, furniture handling, loading, transport and
              reassembly required for multi-room villa relocations.
            </p>
          </Card>
          <Card
            heading="Office Movers in Dubai"
            tone="white"
            media={
              <SiteImage
                file="office-movers-in-dubai-noble-movers-and-packers.webp"
                alt="Noble Movers and Packers office movers moving labelled crates and desks out of a Dubai office building"
                ratio="4/3"
                sizes="(min-width: 1024px) 380px, (min-width: 768px) 45vw, 92vw"
              />
            }
          >
            <p>
              An office move needs to protect equipment while keeping disruption
              to the business under control.
            </p>
            <p>
              Our{" "}
              <Link href="/office-movers-in-dubai" className="link">
                office movers in Dubai
              </Link>{" "}
              relocate office furniture, files and IT equipment, with moving
              plans that can be arranged around your working schedule.
            </p>
          </Card>
          <Card
            heading="Furniture Movers in Dubai"
            tone="white"
            media={
              <SiteImage
                file="furniture-movers-in-dubai-noble-movers-and-packers.webp"
                alt="Noble Movers and Packers furniture movers dismantling and wrapping a bed frame for a move in Dubai"
                ratio="4/3"
                sizes="(min-width: 1024px) 380px, (min-width: 768px) 45vw, 92vw"
              />
            }
          >
            <p>
              Not every job involves an entire property. Our{" "}
              <Link href="/furniture-movers-in-dubai" className="link">
                furniture movers in Dubai
              </Link>{" "}
              can dismantle, pad, transport and reassemble beds, wardrobes,
              sofas and other furniture that needs careful handling between
              locations.
            </p>
          </Card>
        </CardGrid>
      </Band>
      <Band
        id="what-is-included-in-our-moving-and-packing-servi"
        heading="What Is Included in Our Moving and Packing Service?"
        intro={
          <>
            <p>
              A well-planned move starts before anything is loaded onto the
              truck. Depending on the service you book, Noble Movers and Packers
              can handle the main stages of your relocation from packing and
              furniture preparation through transportation, reassembly and final
              setup.
            </p>
          </>
        }
      >
        <CardGrid cols={3}>
          <Card heading="Professional Packing" tone="neutral" icon={Package}>
            <p>
              Different belongings need different levels of protection. Our team
              uses moving boxes, suitable packing materials, protective padding
              and clear labelling to prepare household or office items for
              transport. Items that need extra protection are packed with added
              care to reduce movement and handling risks during loading and
              transportation.
            </p>
          </Card>
          <Card
            heading="Furniture Dismantling and Protection"
            tone="neutral"
            icon={Wrench}
          >
            <p>
              Large furniture such as beds, wardrobes and sofas can be
              dismantled where necessary before the move. Each piece is padded
              and protected for transport, then reassembled at the destination
              when reassembly is included in the booked service.
            </p>
          </Card>
          <Card
            heading="Loading and Transportation"
            tone="neutral"
            icon={Truck}
          >
            <p>
              Packed boxes and protected furniture are organised and loaded into
              covered moving trucks under supervision. Items are secured for
              transportation and moved from the pickup property to the new
              location according to the agreed moving plan.
            </p>
          </Card>
          <Card
            heading="Unloading and Furniture Reassembly"
            tone="neutral"
            icon={Wrench}
          >
            <p>
              At the destination, our movers unload your belongings, reassemble
              furniture that was dismantled for transport and place larger items
              in the rooms you choose.
            </p>
          </Card>
          <Card
            heading="Optional Unpacking and Final Setup"
            tone="neutral"
            icon={PackageOpen}
          >
            <p>
              Unpacking is available on request. The team can open packed boxes,
              help place the main items and remove used packing materials after
              the move, leaving less setup for you to handle once your
              belongings arrive.
            </p>
          </Card>
        </CardGrid>
      </Band>
      <Band
        id="why-choose-noble-movers-and-packers-in-dubai"
        tone="neutral"
        heading="Why Choose Noble Movers and Packers in Dubai?"
        intro={
          <>
            <p>
              Choosing between moving companies in Dubai usually comes down to
              more than price. You need to know who will handle your belongings,
              what the quote includes, what protection applies during transport
              and whether the team understands Dubai&apos;s building and access
              requirements. Noble Movers and Packers backs its moving service
              with documented experience, clear pricing and practical support
              before and during the move.
            </p>
          </>
        }
      >
        <CardGrid cols={3}>
          <Card heading="2,500 Successful Moves" tone="white" icon={Truck}>
            <p>
              Operating since 2018, Noble Movers and Packers has completed more
              than 2,500 moves across homes, apartments, villas, offices and
              furniture relocations. That experience helps the team plan for
              different property types, inventories and access conditions across
              Dubai.
            </p>
          </Card>
          <Card
            heading="4.9★ Rating From 700+ Reviews"
            tone="white"
            icon={Star}
          >
            <p>
              Noble Movers and Packers holds a 4.9-star rating based on more
              than 700 reviews. For customers comparing the best movers in
              Dubai, that track record provides something more useful than broad
              claims such as &quot;best&quot; or &quot;most trusted.&quot;
            </p>
          </Card>
          <Card
            heading="Fully Licensed Moving Company"
            tone="white"
            icon={FileCheck}
          >
            <p>
              Noble Movers and Packers operates as a fully licensed moving
              company, licensed by Dubai Municipality. This is particularly
              relevant for apartment and office relocations where
              building-management requirements may form part of the moving plan.
            </p>
          </Card>
          <Card
            heading="Full Cargo and Transit Insurance"
            tone="white"
            icon={ShieldCheck}
          >
            <p>
              All Noble Movers and Packers moves include cargo and transit
              insurance while belongings are being transported. Insurance does
              not remove every possible moving risk, but it adds an important
              layer of protection during the relocation process.
            </p>
          </Card>
          <Card
            heading="Fixed, All-Inclusive Pricing"
            tone="white"
            icon={ReceiptText}
          >
            <p>
              After the move is assessed, Noble Movers and Packers provides a
              fixed, all-inclusive quote based on the agreed scope of work. You
              know the price before moving day without hidden fees or surprise
              access surcharges being added later.
            </p>
          </Card>
          <Card
            heading="Experienced Professional Movers"
            tone="white"
            icon={Users}
          >
            <p>
              Our moving team handles packing, furniture protection, loading,
              transportation, unloading and setup with care. Larger items can be
              dismantled and padded for transport, then reassembled at the
              destination as part of the booked service.
            </p>
          </Card>
          <Card heading="24/7 Customer Support" tone="white" icon={Headset}>
            <p>
              Moving questions do not always come up during office hours. Noble
              Movers and Packers provides 24/7 customer support so you can stay
              informed before and during the relocation.
            </p>
          </Card>
          <Card
            heading="Planned for Efficient Moving Days"
            tone="white"
            icon={ClipboardCheck}
          >
            <p>
              Efficiency starts before the truck arrives. Move details, access
              requirements, packing needs and transportation are organised in
              advance so the team can work through each stage without avoidable
              delays or rushed handling.
            </p>
          </Card>
        </CardGrid>
      </Band>
      <Band
        id="moving-in-dubai-requires-more-than-a-truck-and-b"
        heading="Moving in Dubai Requires More Than a Truck and Boxes"
        intro={
          <>
            <p>
              A move in Dubai can involve more than packing and transport.
              Building approvals, service-lift access, community entry
              requirements and summer heat can all affect how moving day should
              be planned. Noble Movers and Packers accounts for these details in
              advance so fewer problems are left to solve when the crew arrives.
            </p>
          </>
        }
      >
        <CardGrid cols={2}>
          <Card
            heading="Building NOCs and Moving Approvals"
            tone="neutral"
            icon={FileCheck}
          >
            <p>
              Some residential and commercial properties require a moving NOC or
              prior approval from building management. Where required, Noble
              Movers and Packers coordinates the relevant access requirements
              before moving day so the crew can arrive with the necessary
              arrangements already addressed.
            </p>
          </Card>
          <Card
            heading="Service Lift Bookings and Building Access"
            tone="neutral"
            icon={Building2}
          >
            <p>
              High-rise properties may have designated service lifts, approved
              moving hours or specific loading areas. Our team checks the
              requirements provided by the property or building management and
              coordinates lift bookings and access where needed.
            </p>
          </Card>
          <Card
            heading="Gated Community Clearances"
            tone="neutral"
            icon={Fence}
          >
            <p>
              Villa moves in gated communities can involve additional entry
              arrangements. Noble Movers and Packers plans for community access
              when moving in areas such as Arabian Ranches, Dubai Hills, DAMAC Hills, <Link href="/movers-and-packers-in-damac-hills-2" className="link">DAMAC Hills 2</Link>, <Link href="/movers-and-packers-in-tilal-al-ghaf" className="link">Tilal Al Ghaf</Link>, <Link href="/movers-and-packers-in-al-barari" className="link">Al Barari</Link>, The Springs and Emirates Hills, with gate or community
              clearances coordinated where required.
            </p>
          </Card>
          <Card
            heading="Moving During Dubai's Summer"
            tone="neutral"
            icon={Sun}
          >
            <p>
              From May to October, Dubai&apos;s heat can affect how certain
              belongings are handled and how long vehicles should remain exposed
              to direct sun. Where practical, Noble Movers and Packers schedules
              earlier starts, keeps vehicle standing time in direct sunlight to
              a minimum and loads heat-sensitive belongings last so they spend
              as little time as possible inside the truck.
            </p>
          </Card>
        </CardGrid>
      </Band>
      <Band
        id="extra-services-you-can-add-to-your-move"
        tone="neutral"
        heading="Extra Services You Can Add to Your Move"
        intro={
          <>
            <p>
              Most moves need a little more than packing and a truck. Tell us
              what you need when you ask for a quote and we include it in the
              same fixed price.
            </p>
          </>
        }
      >
        <CardGrid cols={3}>
          <Card heading="Same-day moves" tone="white" icon={Clock}>
            <p>
              Same-day moves are available, subject to availability and permits.
              Call in the morning and we will tell you what is possible.
            </p>
          </Card>
          <Card heading="Weekend and night moves" tone="white" icon={Clock}>
            <p>
              Useful for offices, shops and buildings that only allow moves
              outside busy hours.
            </p>
          </Card>
          <Card
            heading="Free on-site or video survey"
            tone="white"
            icon={ClipboardCheck}
          >
            <p>
              For villas, offices and larger homes we see everything first, so
              the price does not change on the day.
            </p>
          </Card>
          <Card heading="Unpacking and setup" tone="white" icon={PackageOpen}>
            <p>
              We unpack, place the main items and take the empty cartons away.
            </p>
          </Card>
          <Card
            heading="NOC and lift booking help"
            tone="white"
            icon={FileCheck}
          >
            <p>
              We tell you what your building needs, send our company and crew
              details for the permit, and plan the day around your lift slot.
            </p>
          </Card>
          <Card
            heading="Handyman, AC and appliance help"
            tone="white"
            icon={Wrench}
          >
            <p>
              We disconnect AC units and appliances such as washing machines,
              and take down and refit curtain rails and TV brackets.
            </p>
          </Card>
        </CardGrid>
      </Band>
      <ProcessRoute
        id="our-6-step-moving-process"
        heading="Our 6-Step Moving Process"
        intro={
          <>
            <p>
              Noble Movers and Packers follows a clear six-step process so the
              move is planned around your property, belongings and access
              requirements from the start.
            </p>
          </>
        }
      >
        <ProcessStep
          number={1}
          title="Tell Us About Your Move"
          icon={processIcons[0]}
        >
          <p>
            Share your preferred moving date, current and new location, property
            type, inventory and any special requirements. This gives the team
            the information needed to understand the move before planning
            begins.
          </p>
        </ProcessStep>
        <ProcessStep
          number={2}
          title="Free On-Site Survey and Fixed Quote"
          icon={processIcons[1]}
        >
          <p>
            For villas, offices and moves that need a closer assessment, the
            team can inspect the property and belongings before confirming the
            job. Once the scope is clear, you receive a fixed, all-inclusive
            quote with no hidden fees.
          </p>
        </ProcessStep>
        <ProcessStep
          number={3}
          title="Packing and Loading"
          icon={processIcons[2]}
        >
          <p>
            The team packs and labels belongings, protects furniture with
            suitable padding and dismantles larger pieces where needed.
            Everything is then loaded carefully into covered moving trucks under
            supervision.
          </p>
        </ProcessStep>
        <ProcessStep
          number={4}
          title="Safe Transportation"
          icon={processIcons[3]}
        >
          <p>
            Your belongings are transported from the pickup location to the new
            property by experienced drivers, with the move coordinated around
            the agreed schedule and access arrangements.
          </p>
        </ProcessStep>
        <ProcessStep
          number={5}
          title="Unloading and Reassembly"
          icon={processIcons[4]}
        >
          <p>
            At the destination, our movers unload the belongings, reassemble
            furniture dismantled for transport and place larger items in the
            rooms you choose.
          </p>
        </ProcessStep>
        <ProcessStep
          number={6}
          title="Unpacking and Final Setup"
          icon={processIcons[5]}
        >
          <p>
            On request, the team can unpack boxes, help set up the main items
            and remove used packing materials once the move is complete.
          </p>
          <ul role="list" className="!list-none !pl-0 space-y-4">
            <CheckItem label="Get Your Fixed Moving Quote:">
              Call or WhatsApp{" "}
              <strong>
                <a href="tel:+971524848007" className="link">
                  +971 52 484 8007
                </a>
              </strong>
              .
            </CheckItem>
          </ul>
        </ProcessStep>
      </ProcessRoute>
      <PriceBand
        id="estimated-moving-prices-in-dubai"
        heading="Estimated Moving Prices in Dubai"
        intro={
          <>
            <p>
              Moving costs in Dubai can vary considerably from one property to
              another. A lightly furnished apartment with straightforward lift
              access will not require the same work as a fully furnished villa
              with several large items to dismantle and pack.
            </p>
          </>
        }
        table={
          <TableBox label="Estimated Moving Prices in Dubai" dark price>
            <table>
              <thead>
                <tr>
                  <th scope="col">Move type</th>
                  <th scope="col" className="pr-0 text-right">
                    Noble price
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Studio apartment</th>
                  <td className="pr-0 text-right font-heading font-bold sm:whitespace-nowrap">
                    From AED 550
                  </td>
                </tr>
                <tr>
                  <th scope="row">1-bedroom apartment</th>
                  <td className="pr-0 text-right font-heading font-bold sm:whitespace-nowrap">
                    From AED 800
                  </td>
                </tr>
                <tr>
                  <th scope="row">2-bedroom apartment</th>
                  <td className="pr-0 text-right font-heading font-bold sm:whitespace-nowrap">
                    From AED 1,350
                  </td>
                </tr>
                <tr>
                  <th scope="row">3-bedroom apartment</th>
                  <td className="pr-0 text-right font-heading font-bold sm:whitespace-nowrap">
                    From AED 1,550
                  </td>
                </tr>
                <tr>
                  <th scope="row">Villa (any size)</th>
                  <td className="pr-0 text-right font-heading font-bold sm:whitespace-nowrap">
                    Fixed price after a free survey
                  </td>
                </tr>
                <tr>
                  <th scope="row">Office</th>
                  <td className="pr-0 text-right font-heading font-bold sm:whitespace-nowrap">
                    Fixed price after a free survey
                  </td>
                </tr>
              </tbody>
            </table>
          </TableBox>
        }
        side={
          <>
            <IconRow icon={MapPin} tone="dark">
              <p>
                Noble Movers and Packers publishes clear starting prices for
                apartment moves in Dubai. A full home move with Noble Movers and
                Packers starts from AED 550 for a studio, AED 800 for a
                1-bedroom, AED 1,350 for a 2-bedroom and AED 1,550 for a
                3-bedroom apartment, including packing materials, crew, truck,
                dismantling and reassembly.
              </p>
            </IconRow>
            <IconRow icon={Users} tone="dark">
              <p>
                Prices include packing materials, crew, truck, furniture
                dismantling and reassembly. The final price depends on the
                volume of furniture, floor and lift access, and distance. Villas
                and offices are priced after a free survey, in person or by
                video, with one fixed price in writing and no hidden fees or
                building access charges.
              </p>
            </IconRow>
            <IconRow icon={Clock} tone="dark">
              <p>
                Rather than pricing a move only by the number of bedrooms, Noble
                Movers and Packers assesses the work involved first. Once the
                scope is confirmed, you receive a fixed, all-inclusive moving
                quote with no hidden fees or surprise access surcharges.
              </p>
            </IconRow>
            <IconRow icon={ReceiptText} tone="dark">
              <p>
                If you are comparing{" "}
                <Link href="/affordable-movers-in-dubai" className="link">
                  affordable movers in Dubai
                </Link>{" "}
                or very low-priced quotes, check what is actually included.
                Packing, dismantling, access coordination and setup can make two
                similar-looking quotes cover very different amounts of work.
              </p>
            </IconRow>
          </>
        }
        cta={
          <CtaBar>
            <strong>Request a Fixed Quote:</strong> Call or WhatsApp{" "}
            <strong>
              <a href="tel:+971524848007" className="link">
                +971 52 484 8007
              </a>
            </strong>
            .
          </CtaBar>
        }
      />
      <SplitRow
        id="how-to-choose-the-best-movers-and-packers-in-dub"
        heading="How to Choose the Best Movers and Packers in Dubai"
        intro={
          <>
            <p>
              The best movers in Dubai should be judged by more than the lowest
              quote. Licensing, insurance, service scope, customer feedback and
              familiarity with Dubai&apos;s building requirements all matter
              when you are trusting a company with your belongings.
            </p>
          </>
        }
        aside={
          <SiteImage
            file="movers-in-dubai-noble-movers-and-packers.webp"
            alt="Best Movers in Dubai - Noble Movers and Packers truck outside the house ready for furniture transport"
            ratio="4/3"
            sizes="(min-width: 1024px) 480px, 100vw"
          />
        }
      >
        <ul role="list" className="grid grid-cols-1 gap-4">
          <IconRow
            heading="Check Licensing and Business Credentials"
            icon={FileCheck}
            tone="neutral"
          >
            <p>
              When comparing licensed movers in Dubai, start by confirming that
              the company is operating legitimately and can explain the
              credentials relevant to your move. Noble Movers and Packers is a
              fully licensed moving company, licensed by Dubai Municipality.
            </p>
          </IconRow>
          <IconRow
            heading="Confirm Insurance Coverage"
            icon={ShieldCheck}
            tone="neutral"
          >
            <p>
              Ask what protection applies while your belongings are being
              transported. We provide full cargo and transit insurance on all
              moves, adding protection during the transportation stage.
            </p>
          </IconRow>
          <IconRow
            heading="Ask for a Clear Written Quote"
            icon={ReceiptText}
            tone="neutral"
          >
            <p>
              A moving quote should explain the agreed scope before the job
              begins. We assess the move requirements first and provide a fixed,
              all-inclusive quote rather than adding unexpected charges later.
            </p>
          </IconRow>
          <IconRow
            heading="Check What the Quote Includes"
            icon={ReceiptText}
            tone="neutral"
          >
            <p>
              Two quotes can look similar while covering very different work.
              Check whether packing, furniture dismantling, loading,
              transportation, reassembly and relevant building-access
              requirements are included in the agreed service.
            </p>
          </IconRow>
          <IconRow heading="Read Customer Reviews" icon={Star} tone="neutral">
            <p>
              Reviews give you a broader record than a company&apos;s own
              marketing. We have a 4.9★ rating based on 700+ reviews, which
              gives potential customers useful evidence when comparing moving
              companies in Dubai.
            </p>
          </IconRow>
          <IconRow
            heading="Choose Movers Familiar With Dubai Buildings and Communities"
            icon={Building2}
            tone="neutral"
          >
            <p>
              Local experience matters when a move involves NOCs, service lifts,
              loading access or gated-community entry. We plan for these
              requirements where needed, including lift bookings, building
              coordination and community access clearances.
            </p>
          </IconRow>
          <IconRow
            heading="Be Careful With Unlicensed Pickup-Only Offers"
            icon={FileCheck}
            tone="neutral"
          >
            <p>
              Very cheap offers on classified sites and social media often come
              from a driver with a pickup and no company behind it. Many
              buildings will not issue a move permit without the moving
              company&apos;s trade licence, there is usually no insurance if
              something breaks, and the price can change once your things are on
              the truck. A licensed mover with a written quote may cost a little
              more, but it removes those risks.
            </p>
          </IconRow>
        </ul>
      </SplitRow>
      <SplitRow
        id="movers-and-packers-across-dubai"
        tone="neutral"
        heading="Movers and Packers Across Dubai"
        intro={
          <>
            <p>
              We serve residential and business moves across Dubai, from
              high-rise districts to villa communities and established
              neighbourhoods. Each move is planned around the property type,
              access conditions and practical requirements of the location
              rather than treating every address the same.
            </p>
          </>
        }
      >
        <ul role="list" className="grid grid-cols-1 gap-4">
          <IconRow
            heading="Central Dubai and Business Districts"
            icon={Briefcase}
            tone="white"
          >
            <SiteImage
              file="noble-movers-and-packers-in-dubai-truck.webp"
              alt="Noble Movers and Packers pink truck and crew loading a sofa in Dubai"
              ratio="16/9"
              sizes="(min-width: 1024px) 640px, 100vw"
            />
            <p>
              We provide moving services across Downtown Dubai, DIFC, Business
              Bay and Al Jaddaf, including apartment, office and high-rise
              relocations where lift access, loading areas and building
              coordination may need to be arranged in advance.
            </p>
          </IconRow>
          <IconRow
            heading="Dubai Marina and Nearby Communities"
            icon={MapPin}
            tone="white"
          >
            <p>
              Our coverage includes Dubai Marina, <Link href="/movers-and-packers-in-jlt" className="link">JLT</Link>, JVC, JVT, The Greens, <Link href="/movers-and-packers-in-al-sufouh" className="link">Al Sufouh</Link>, <Link href="/movers-and-packers-in-jumeirah-park" className="link">Jumeirah Park</Link> and <Link href="/movers-and-packers-in-al-furjan" className="link">Al Furjan</Link>.
              These areas include a mix of towers and residential communities,
              so access, service lifts and property requirements are considered
              where relevant.
            </p>
          </IconRow>
          <IconRow
            heading="Villa and Family Communities"
            icon={MapPin}
            tone="white"
          >
            <p>
              We handle moves across <Link href="/movers-and-packers-in-palm-jumeirah" className="link">Palm Jumeirah</Link>, <Link href="/villa-movers-in-jumeirah-1-2-3" className="link">Jumeirah villas</Link>, <Link href="/movers-and-packers-in-la-mer" className="link">La Mer</Link> beach villas, Arabian Ranches, Dubai Hills, The Springs, DAMAC Hills, DAMAC Hills 2, Tilal Al Ghaf, Al Barari, <Link href="/movers-and-packers-in-villanova" className="link">Villanova</Link>, <Link href="/movers-and-packers-in-jumeirah-golf-estates" className="link">Jumeirah Golf Estates</Link>, Emirates Hills and Town Square.
              Villa relocations in these communities can involve larger
              inventories, furniture dismantling and gated-community access, all
              of which are considered during planning.
            </p>
          </IconRow>
          <IconRow
            heading="Established Dubai Districts"
            icon={MapPin}
            tone="white"
          >
            <p>
              We also serve Al Barsha, Mirdif, Deira, Bur Dubai, <Link href="/movers-and-packers-in-al-nahda" className="link">Al Nahda</Link>, <Link href="/movers-and-packers-in-al-warqa" className="link">Al Warqa</Link>, <Link href="/movers-and-packers-in-nad-al-hamar" className="link">Nad Al Hamar</Link>, <Link href="/movers-and-packers-in-nad-al-sheba" className="link">Nad Al Sheba</Link>, Al Khawaneej, <Link href="/movers-and-packers-in-motor-city" className="link">Motor City</Link>, <Link href="/movers-and-packers-in-dubai-sports-city" className="link">Sports City</Link>, <Link href="/movers-and-packers-in-dubai-silicon-oasis" className="link">Dubai Silicon Oasis</Link>, <Link href="/movers-and-packers-in-dubai-production-city" className="link">Dubai Production City</Link> (IMPZ), and <Link href="/movers-and-packers-in-dubailand" className="link">Dubailand</Link> communities such as <Link href="/movers-and-packers-in-arjan" className="link">Arjan</Link>, <Link href="/movers-and-packers-in-majan" className="link">Majan</Link> and <Link href="/movers-and-packers-in-remraam" className="link">Remraam</Link> for house, apartment, furniture and local moving
              requirements.
            </p>
            <p>
              Whether you need movers in Dubai Marina, Business Bay, Palm
              Jumeirah, Al Barsha, Mirdif or another area we cover, we can plan
              the move around your property and access requirements.
            </p>
            <p>
              Moving within the city? Explore our{" "}
              <Link href="/local-movers-in-dubai" className="link">
                local movers in Dubai
              </Link>{" "}
              service or call/WhatsApp{" "}
              <strong>
                <a href="tel:+971524848007" className="link">
                  +971 52 484 8007
                </a>
              </strong>{" "}
              for a fixed moving quote.
            </p>
            <SiteImage
              file="movers-in-dubai-noble-movers-and-packers.webp"
              alt="Best Movers in Dubai - Noble Movers and Packers truck outside the house ready for furniture transport"
              ratio="4/3"
              sizes="(min-width: 1024px) 640px, 100vw"
            />
          </IconRow>
        </ul>
      </SplitRow>
      <Band
        id="moving-across-the-uae"
        heading="Moving Across the UAE"
        intro={
          <>
            <p>
              Dubai is our main service area, but Noble Movers and Packers also
              handles relocations across the UAE, including Sharjah, Ajman, Abu
              Dhabi, Ras Al Khaimah, Al Ain, Fujairah and Umm Al Quwain.
              Inter-emirate moves can include packing, furniture preparation,
              loading, transportation, unloading and setup according to the
              booked service.
            </p>
            <p>
              For a move between Dubai and another emirate, call or WhatsApp{" "}
              <strong>
                <a href="tel:+971524848007" className="link">
                  +971 52 484 8007
                </a>
              </strong>{" "}
              and tell us the pickup location, destination and what needs to be
              moved.
            </p>
            <ul>
              <li>
                <Link href="/movers-in-sharjah" className="link">
                  Movers in Sharjah
                </Link>
              </li>
              <li>
                <Link href="/movers-in-ajman" className="link">
                  Movers in Ajman
                </Link>
              </li>
              <li>
                <Link href="/movers-and-packers-in-abu-dhabi" className="link">
                  Movers in Abu Dhabi
                </Link>
              </li>
              <li>
                <Link href="/movers-in-ras-al-khaimah" className="link">
                  Movers in Ras Al Khaimah
                </Link>
              </li>
              <li>
                <Link href="/movers-in-al-ain" className="link">
                  Movers in Al Ain
                </Link>
              </li>
              <li>
                <Link href="/movers-in-fujairah" className="link">
                  Movers in Fujairah
                </Link>
              </li>
              <li>
                <Link href="/movers-in-umm-al-quwain" className="link">
                  Movers in Umm Al Quwain
                </Link>
              </li>
            </ul>
          </>
        }
      ></Band>
      <ReviewsSection>
        <p>
          Customer feedback is one of the most useful ways to judge a moving
          company before booking. We hold a 4.9★ rating based on 700+ reviews
          and has completed 2,500+ successful moves since 2018.
        </p>
      </ReviewsSection>
      <FaqAccordion heading="Frequently Asked Questions About Movers and Packers in Dubai">
        <FaqItem question="How much do movers and packers in Dubai cost?" open>
          <p>
            Moving costs in Dubai depend on the property size, amount of
            furniture and belongings, packing required, access conditions,
            distance and any special handling involved. A full home move starts
            from AED 550 for a studio, AED 800 for a 1-bedroom, AED 1,350 for a
            2-bedroom and AED 1,550 for a 3-bedroom apartment, while villas are
            priced after a free survey. We assess the actual move requirements
            before providing a fixed, all-inclusive quote.
          </p>
        </FaqItem>
        <FaqItem question="What services do movers and packers provide?">
          <p>
            Moving and packing services can include packing belongings,
            furniture protection and dismantling, loading, transportation,
            unloading and furniture reassembly. We can also provide unpacking
            and final setup on request, depending on the moving service booked.
          </p>
        </FaqItem>
        <FaqItem question="Is Noble Movers and Packers licensed and insured?">
          <p>
            Yes. We are a{" "}
            <Link href="/about-us" className="link">
              fully licensed moving company
            </Link>{" "}
            and provides full cargo and transit insurance on all moves.
          </p>
        </FaqItem>
        <FaqItem question="Do you dismantle and reassemble furniture?">
          <p>
            Yes. Beds, wardrobes, sofas and other large furniture can be
            dismantled where necessary, padded and protected for transport, then
            reassembled at the new property. Our{" "}
            <Link href="/furniture-movers-in-dubai" className="link">
              furniture movers in Dubai
            </Link>{" "}
            handle furniture-only moves as well as furniture included in larger
            relocations.
          </p>
        </FaqItem>
        <FaqItem question="Do you handle moving NOCs and lift bookings?">
          <p>
            We help with the paperwork. Your building issues the NOC to the
            resident or tenant, so the application comes from you. Noble Movers
            and Packers sends its trade licence, truck and crew details for it
            and plans the move around your approved lift slot. Requirements vary
            by property, so these details are checked as part of the moving
            plan.
          </p>
        </FaqItem>
        <FaqItem question="Can you move apartments and villas in Dubai?">
          <p>
            Yes. We handle both apartment and villa relocations across Dubai.
            Our{" "}
            <Link href="/apartment-movers-in-dubai" className="link">
              apartment movers in Dubai
            </Link>{" "}
            can coordinate building access and lift requirements, while our{" "}
            <Link href="/villa-movers-in-dubai" className="link">
              villa movers in Dubai
            </Link>{" "}
            are suited to larger inventories, furniture handling and multi-room
            moves.
          </p>
        </FaqItem>
        <FaqItem question="Do you provide office moving services?">
          <p>
            Yes. Our{" "}
            <Link href="/office-movers-in-dubai" className="link">
              office movers in Dubai
            </Link>{" "}
            handle office furniture, files and IT equipment, with relocation
            plans that can be arranged around business working hours to help
            reduce disruption.
          </p>
        </FaqItem>
        <FaqItem question="Which areas of Dubai do you serve?">
          <p>
            We serve customers across Dubai, including Dubai Marina, Downtown
            Dubai, Business Bay, JLT, JVC, Palm Jumeirah, Al Barsha, Mirdif, Dubai Hills, Arabian Ranches, Deira, Bur Dubai, Dubai Silicon Oasis, DAMAC Hills 2, Tilal Al Ghaf, Al Furjan, Arjan, Dubailand, Dubai Sports City, Motor City, Al Sufouh and many other residential and business districts.
          </p>
        </FaqItem>
        <FaqItem question="Do you provide moving services outside Dubai?">
          <p>
            Yes. In addition to Dubai, Noble Movers and Packers provides moving
            services across Sharjah, Ajman, Abu Dhabi, Ras Al Khaimah, Al Ain,
            Fujairah and Umm Al Quwain, including inter-emirate residential,
            office and furniture moves.
          </p>
        </FaqItem>
        <FaqItem question="How does Noble Movers and Packers handle moves during Dubai's summer?">
          <p>
            From May to October, Noble Movers and Packers adjusts moving
            operations for Dubai&apos;s hotter conditions. Where practical,
            moves are scheduled earlier in the day, vehicles spend as little
            time as possible standing in direct sun and heat-sensitive
            belongings are loaded last and unloaded first.
          </p>
        </FaqItem>
        <FaqItem question="How far in advance should I book movers in Dubai?">
          <p>
            Book one to two weeks ahead for most apartment moves, and two to
            three weeks ahead for villas and offices. The last days of the month
            and the first days of the next are the busiest, because that is when
            most tenancies end. A mid-month weekday is easier to book if your
            dates are flexible. For an urgent move, call us, as same-day slots
            are often possible.
          </p>
        </FaqItem>
        <FaqItem question="Which payment methods do you accept?">
          <p>
            You can pay by cash, card or bank transfer. Your written quote shows
            the full amount, so what you pay on the day is what you agreed.
          </p>
        </FaqItem>
      </FaqAccordion>
      <Band
        id="planning-a-move-in-dubai-get-your-fixed-quote"
        tone="neutral"
        heading="Planning a Move in Dubai? Get Your Fixed Quote"
        intro={
          <>
            <p>
              If you need professional movers and packers in Dubai for a house,
              apartment, villa, office or furniture move, tell us what you are
              moving and where it needs to go. We will assess the scope and
              provide a fixed, all-inclusive quote before moving day.
            </p>
            <p>
              Call or WhatsApp:{" "}
              <a href="tel:+971524848007" className="link">
                +971 52 484 8007
              </a>
            </p>
            <Button action="whatsapp" size="md">
              Get a Free Moving Quote
            </Button>
          </>
        }
      ></Band>
      <BlogSection
        id="dubai-moving-guides-and-helpful-resources"
        heading="Dubai Moving Guides and Helpful Resources"
        intro={
          <>
            <p>
              Good preparation can prevent many of the delays and surprises that
              come with moving in Dubai. These guides cover practical questions
              customers often need to sort out before moving day.
            </p>
          </>
        }
        action={
          <Button
            action="link"
            href="/blog"
            variant="outline"
            size="md"
            className="self-start"
          >
            Our Blogs
          </Button>
        }
      >
        <BlogCard
          image={
            <SiteImage
              file="movers-in-dubai-noble-movers-and-packers.webp"
              alt="Best Movers in Dubai - Noble Movers and Packers truck outside the house ready for furniture transport"
              ratio="4/3"
              sizes="(min-width: 1280px) 360px, (min-width: 640px) 44vw, 90vw"
            />
          }
          category="Moving Guides"
          date="November 14, 2026"
          dateTime="2026-11-14"
          author="Noble Movers and Packers"
          title="Dubai Moving Checklist: What to Do, and When"
          href="/blog/dubai-moving-checklist"
          linkLabel="Read the Dubai Moving Checklist"
        >
          <p>
            From booking movers and packing belongings to preparing the new
            property, our Dubai moving checklist covers the key tasks to
            organise before, during and after your move.
          </p>
        </BlogCard>
        <BlogCard
          image={
            <SiteImage
              file="noble-movers-and-packers-in-dubai-truck.webp"
              alt="Noble Movers and Packers pink truck and crew loading a sofa in Dubai"
              ratio="4/3"
              sizes="(min-width: 1280px) 360px, (min-width: 640px) 44vw, 90vw"
            />
          }
          category="Moving Guides"
          date="November 10, 2026"
          dateTime="2026-11-10"
          author="Noble Movers and Packers"
          title="Building NOC and Moving Permit Guide for Dubai"
          href="/blog/building-noc-and-moving-permit-guide"
          linkLabel="Learn About NOCs and Moving Permits"
        >
          <p>
            Some Dubai buildings require advance approval before movers can
            enter or use service lifts. This guide explains what to check with
            building management and when to arrange access.
          </p>
        </BlogCard>
        <BlogCard
          image={
            <SiteImage
              file="apartment-movers-in-dubai-noble-movers-and-packers.webp"
              alt="Noble Movers and Packers apartment movers taking furniture through a Dubai tower lobby to the service lift"
              ratio="4/3"
              sizes="(min-width: 1280px) 360px, (min-width: 640px) 44vw, 90vw"
            />
          }
          category="Moving Guides"
          date="November 6, 2026"
          dateTime="2026-11-06"
          author="Noble Movers and Packers"
          title="How to Prepare for an Apartment Move in Dubai"
          href="/blog/how-to-prepare-for-an-apartment-move"
          linkLabel="View the Apartment Moving Checklist"
        >
          <p>
            Apartment moves involve lift reservations, building access and
            tighter loading arrangements. Here is how to prepare the property
            and your belongings before the moving team arrives.
          </p>
        </BlogCard>
      </BlogSection>
    </>
  );
}
