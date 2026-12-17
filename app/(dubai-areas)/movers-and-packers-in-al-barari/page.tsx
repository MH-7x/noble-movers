import { BadgeCheck, FileCheck, Frame, House, KeyRound, Package, ReceiptText, Trees, Truck, Wrench } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SiteImage } from "@/components/ui/site-image";
import { TrustBarMarquee } from "@/components/trust/trust-bar-marquee";
import { QuoteV2 } from "@/components/quote/quote-v2";
import { FaqAccordion, FaqItem } from "@/components/faq/faq-accordion";
import {
  Hero,
  Band,
  SplitRow,
  CardGrid,
  Card,
  CtaBar,
  TableBox,
} from "@/components/page/blocks";
import { ReviewsSection } from "@/components/reviews/reviews-section";
import { JsonLd } from "@/components/ui/json-ld";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Movers and Packers in Al Barari | Luxury Villa Moves",
  description:
    "Movers and packers in Al Barari for luxury villas. Garden furniture and planters, art crating, gate pass papers, fixed price. Call +971 52 484 8007.",
  canonical:
    "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-barari",
  image:
    "https://noblemoversandpackersdubai.ae/images/movers-and-packers-in-al-barari.webp",
  imageAlt:
    "Noble Movers and Packers crew carrying a wrapped outdoor sofa along a garden path in Al Barari",
  type: "article",
});

/** Page JSON-LD, from section 3 of dub-content/49-movers-and-packers-in-al-barari.md. */
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-barari#webpage",
      url: "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-barari",
      name: "Movers and Packers in Al Barari | Luxury Villa Moves",
      description:
        "Movers and packers in Al Barari for luxury villas. Garden furniture and planters, art crating, gate pass papers, fixed price. Call +971 52 484 8007.",
      isPartOf: {
        "@id": "https://noblemoversandpackersdubai.ae/#website",
      },
      publisher: {
        "@id": "https://noblemoversandpackersdubai.ae/#organization",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@id":
          "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-barari#primaryimage",
      },
      breadcrumb: {
        "@id":
          "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-barari#breadcrumb",
      },
      about: {
        "@id":
          "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-barari#service",
      },
      mainEntity: {
        "@id":
          "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-barari#service",
      },
    },
    {
      "@type": "ImageObject",
      "@id":
        "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-barari#primaryimage",
      url: "https://noblemoversandpackersdubai.ae/images/movers-and-packers-in-al-barari.webp",
      contentUrl:
        "https://noblemoversandpackersdubai.ae/images/movers-and-packers-in-al-barari.webp",
      caption:
        "Noble Movers and Packers crew carrying a wrapped outdoor sofa along a garden path in Al Barari",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-barari#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://noblemoversandpackersdubai.ae/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Areas We Serve",
          item: "https://noblemoversandpackersdubai.ae/areas-we-serve",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Movers and Packers in Al Barari",
          item: "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-barari",
        },
      ],
    },
    {
      "@type": "Service",
      "@id":
        "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-barari#service",
      name: "Movers and Packers in Al Barari",
      serviceType: "Moving and Packing Services",
      url: "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-barari",
      provider: {
        "@id": "https://noblemoversandpackersdubai.ae/#organization",
      },
      areaServed: {
        "@type": "Place",
        name: "Al Barari",
        containedInPlace: {
          "@type": "City",
          name: "Dubai",
          containedInPlace: {
            "@type": "Country",
            name: "United Arab Emirates",
          },
        },
      },
      description:
        "Movers and packers in Al Barari for luxury villas. Garden furniture and planters, art crating, gate pass papers, fixed price. Call +971 52 484 8007.",
      mainEntityOfPage: {
        "@id":
          "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-barari#webpage",
      },
      image: {
        "@id":
          "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-barari#primaryimage",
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
        url: "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-barari",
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
      "@id":
        "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-barari#faq",
      isPartOf: {
        "@id":
          "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-barari#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          "@id":
            "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-barari#question-1",
          name: "How does the gate pass work in Al Barari?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You request the move with Al Barari's community management. They need the truck and crew details, which we send you in time for your request.",
          },
        },
        {
          "@type": "Question",
          "@id":
            "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-barari#question-2",
          name: "Can you move large planters and outdoor furniture?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We wrap outdoor sets, move planters full or empty depending on size, and dismantle play equipment and trampolines.",
          },
        },
        {
          "@type": "Question",
          "@id":
            "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-barari#question-3",
          name: "Do you crate art and mirrors?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Paintings, mirrors and sculptures go in custom crates or rigid cartons, labelled to their rooms.",
          },
        },
        {
          "@type": "Question",
          "@id":
            "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-barari#question-4",
          name: "How many days does a large Al Barari villa take?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Most large villas need a packing day and a moving day. We confirm the plan with the quote after the survey.",
          },
        },
        {
          "@type": "Question",
          "@id":
            "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-barari#question-5",
          name: "Do you move chandeliers?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, once an electrician has taken them down. We wrap them, pack them in padded cartons and move them in their own space on the truck.",
          },
        },
        {
          "@type": "Question",
          "@id":
            "https://noblemoversandpackersdubai.ae/movers-and-packers-in-al-barari#question-6",
          name: "Do you move pianos in Al Barari?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Noble does not move pianos. Book a specialist piano mover for the piano, and tell us their date so we can plan our crew around it for the rest of the villa.",
          },
        },
      ],
    },
  ],
};

export default function MoversAndPackersInAlBarariPage() {
  return (
    <>
      <JsonLd data={schema} />
      <Hero
        title={
          <>
            Movers and Packers{" "}
            <span className="text-primary">in Al Barari</span>
          </>
        }
        media={
          <SiteImage
            file="movers-and-packers-in-al-barari.webp"
            alt="Noble Movers and Packers crew carrying a wrapped outdoor sofa along a garden path in Al Barari"
            ratio="3/2"
            sizes="(min-width: 1024px) 560px, 100vw"
            eager
          />
        }
        actions={
          <>
            <Button action="whatsapp" size="md">
              Get a Free Moving Quote
            </Button>
            <Button action="call" size="md" variant="dark">
              Call Now
            </Button>
          </>
        }
      >
        <p>
          Noble Movers and Packers moves luxury villas in Al Barari, the gated
          garden community off Sheikh Mohammed Bin Zayed Road (E311), near Majan
          and Dubailand. Some people write it as Albarari. Homes here sit among
          dense planting, water features and long private driveways, and the
          gardens are as full as the houses. A move in Al Barari means
          protecting the landscaping on the way in and out, crating art and
          moving a lot of outdoor furniture and planters. We survey every villa
          and give you one fixed written price.
        </p>
        <p>
          Since 2018, Noble has carried out over 2,500 moves across Dubai,
          earning a 4.9 rating from more than 700 reviews, with a Dubai
          Municipality licence and cargo and transit insurance included on every
          Al Barari relocation.
        </p>
      </Hero>
      <TrustBarMarquee />
      <SplitRow
        id="al-barari-at-a-glance-for-movers"
        heading="Al Barari at a glance for movers"
      >
        <TableBox label="Al Barari at a glance for movers">
          <table>
            <thead>
              <tr>
                <th scope="col">What you need to know</th>
                <th scope="col">Al Barari</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Homes</th>
                <td>
                  Large luxury villas, plus newer precincts such as Ashjar,
                  Seventh Heaven and The Reserve
                </td>
              </tr>
              <tr>
                <th scope="row">Who manages access</th>
                <td>Al Barari&apos;s community management and security</td>
              </tr>
              <tr>
                <th scope="row">Gate access</th>
                <td>
                  Truck and crew details are passed to security through the
                  resident&apos;s move request
                </td>
              </tr>
              <tr>
                <th scope="row">Main road</th>
                <td>Sheikh Mohammed Bin Zayed Road (E311)</td>
              </tr>
              <tr>
                <th scope="row">Neighbours</th>
                <td>Majan, Living Legends, City of Arabia, Global Village</td>
              </tr>
              <tr>
                <th scope="row">Our trucks</th>
                <td>
                  Closed 3-ton trucks; large villas take more than one load
                </td>
              </tr>
            </tbody>
          </table>
        </TableBox>
      </SplitRow>
      <Band
        id="moving-through-a-landscaped-community"
        tone="neutral"
        heading="Moving through a landscaped community"
        intro={
          <>
            <p>
              Al Barari was designed around its gardens, and the community
              expects movers to leave them as they found them.
            </p>
          </>
        }
      >
        <CardGrid cols={3}>
          <Card heading="Driveways and paths" tone="white" icon={Truck}>
            <p>
              Many villas have long driveways and garden paths between the
              street and the front door. We place the truck where the community
              allows, lay protection on paved areas where furniture will be set
              down, and carry rather than roll heavy items across planted
              borders.
            </p>
          </Card>
          <Card heading="Truck placement" tone="white" icon={Truck}>
            <p>
              The truck stays on the road or the driveway, never on lawns or
              planting. If the walk from the truck to the door is long, we add
              crew so nothing is dragged or rushed.
            </p>
          </Card>
          <Card heading="Gate pass" tone="white" icon={FileCheck}>
            <p>
              Security needs to know who is coming. You make the move request
              with Al Barari&apos;s community management. Noble does not apply
              for you, but we send our trade licence copy as soon as you book,
              and the truck plate and crew names in time for your request.
            </p>
          </Card>
        </CardGrid>
      </Band>
      <Band
        id="garden-and-outdoor-furniture-moves"
        heading="Garden and outdoor furniture moves"
        intro={
          <>
            <p>
              In most Al Barari villas, the garden takes as much planning as the
              house.
            </p>
            <ul>
              <li>
                Outdoor sofas, dining sets and loungers are cleaned, wrapped and
                loaded separately from indoor furniture.
              </li>
              <li>
                Large planters and pots are emptied or moved with their soil,
                depending on their size and your plan for the new garden. We
                tell you during the survey which ones can travel full.
              </li>
              <li>
                Garden sculptures and statues are padded and, where needed,
                crated.
              </li>
              <li>
                Children&apos;s play equipment, trampolines and swing sets are
                dismantled, labelled and rebuilt.
              </li>
              <li>
                Barbecues and outdoor heaters are cleaned and wrapped. Please
                empty and set aside gas bottles before the day.
              </li>
            </ul>
          </>
        }
      />
      <Band
        id="luxury-villa-movers-in-al-barari"
        tone="neutral"
        heading="Luxury villa movers in Al Barari"
        intro={
          <>
            <p>
              Inside, Al Barari villas often hold art, large mirrors,
              chandeliers, designer furniture and stone-top tables.
            </p>
          </>
        }
      >
        <CardGrid cols={3}>
          <Card heading="Art and fragile items" tone="white" icon={Package}>
            <p>
              We crate paintings, mirrors and sculptures, or pack them in rigid
              cartons, depending on size. Each piece is labelled to its room.
            </p>
          </Card>
          <Card
            heading="Chandeliers and light fittings"
            tone="white"
            icon={Wrench}
          >
            <p>
              Chandeliers should be taken down by an electrician before packing
              day. We then wrap them and pack them in padded cartons, and they
              travel in their own space on the truck.
            </p>
          </Card>
          <Card heading="Heavy furniture" tone="white" icon={Wrench}>
            <p>
              Stone and marble tables, large wardrobes and dressing rooms are
              dismantled where they were built to come apart, padded and carried
              with extra crew.
            </p>
          </Card>
        </CardGrid>
        <div className="mt-10">
          <CtaBar>
            <strong>
              Send us your Al Barari villa location and move date.
            </strong>{" "}
            Call{" "}
            <a href="tel:+971524848007" className="link">
              +971 52 484 8007
            </a>
            ,{" "}
            <a
              href="https://wa.me/971524848007?text=Hi%20Noble%20Movers%2C%20I%20need%20a%20moving%20quote."
              className="link"
            >
              WhatsApp us
            </a>{" "}
            or email{" "}
            <a href="mailto:noblemoversandpackers@gmail.com" className="link">
              noblemoversandpackers@gmail.com
            </a>
            . We answer 24 hours a day.
          </CtaBar>
        </div>
      </Band>
      <Band
        id="how-much-does-a-villa-move-in-al-barari-cost"
        heading="How much does a villa move in Al Barari cost?"
        intro={
          <>
            <p>
              Every Al Barari villa is priced after a free survey, in person or
              by video. The fixed written price includes packing materials,
              crew, truck, dismantling and reassembly. Crating, curtain hanging,
              TV mounting and AC disconnection appear as separate lines in the
              same quote, so you see each cost before you agree.
            </p>
            <p>
              The main factors here are the size of the villa, the amount of
              garden furniture and planters, the number of crates, the walk from
              the truck to the door and the number of truck loads. For
              apartments, our starting prices are AED 550 for a studio, AED 800
              for one bedroom, AED 1,350 for two and AED 1,550 for three.
            </p>
          </>
        }
      />
      <Band
        id="how-an-al-barari-move-runs"
        tone="neutral"
        heading="How an Al Barari move runs"
        intro={
          <>
            <ol>
              <li>
                Survey of the house and garden, with a list of items to crate
                and planters to move.
              </li>
              <li>Packing day for larger villas, with crates built on site.</li>
              <li>
                Moving day: gate check-in, truck placed, paths and floors
                protected.
              </li>
              <li>
                Garden items are loaded in their own section of the truck.
              </li>
              <li>
                At the new home, furniture is rebuilt, art is placed and outdoor
                sets go where you want them.
              </li>
            </ol>
            <p>
              Our{" "}
              <Link href="/blog/dubai-moving-checklist" className="link">
                Dubai moving checklist
              </Link>{" "}
              covers DEWA and the other tasks around the move.
            </p>
          </>
        }
      />
      <Band
        id="summer-moves-in-al-barari"
        heading="Summer moves in Al Barari"
        intro={
          <>
            <p>
              From May to October we start Al Barari moves early. Garden work is
              the most exposed part of the day, so outdoor items are packed and
              loaded first, before the sun is high. Plants travel with shade and
              as little time in the truck as possible. Electronics, medicines,
              candles and cosmetics are loaded last and carried in first.
            </p>
          </>
        }
      />
      <Band
        id="why-choose-noble-movers-in-al-barari"
        tone="neutral"
        heading="Why Choose Noble Movers in Al Barari?"
        intro={
          <>
            <p>
              Al Barari&apos;s villas sit inside dense gardens, and many hold
              art and furniture that need proper protection. Noble plans the
              garden as carefully as the house.
            </p>
          </>
        }
      >
        <CardGrid cols={3}>
          <Card heading="Gardens Treated With Care" tone="white" icon={Trees}>
            <p>
              The truck stays off the planting, and carry routes are agreed
              before the day. Planters, outdoor sets and play equipment are
              wrapped and loaded separately.
            </p>
          </Card>
          <Card heading="Art Crated Where It Is Needed" tone="white" icon={Frame}>
            <p>
              Paintings, mirrors and sculptures go into custom wooden crates,
              with one crew member responsible for them from packing to placing.
            </p>
          </Card>
          <Card heading="Gate Details for Security" tone="white" icon={KeyRound}>
            <p>
              Al Barari security receives the truck and crew details through
              your move request. We send our licence copy, truck plate and crew
              names in time for it.
            </p>
          </Card>
          <Card heading="Villas, Ashjar and Seventh Heaven" tone="white" icon={House}>
            <p>
              Large villas take more than one 3-ton load, while precincts such
              as Ashjar and Seventh Heaven follow their own building rules. Both
              are planned at the survey.
            </p>
          </Card>
          <Card heading="One Price for the Whole Estate" tone="white" icon={ReceiptText}>
            <p>
              House, garden and every truck load go into one fixed written price
              after a free survey. It does not change for anything the survey
              covered.
            </p>
          </Card>
          <Card heading="Licensed, Insured, Trusted" tone="white" icon={BadgeCheck}>
            <p>
              Noble is licensed by Dubai Municipality, insures every move for
              cargo and transit, and has completed 2,500+ moves since 2018 with
              a 4.9 rating from 700+ reviews. Support is open 24 hours.
            </p>
          </Card>
        </CardGrid>
        <p className="mt-8 text-base leading-relaxed">
          Planning a large-estate relocation elsewhere in the emirate? Explore
          our full{" "}
          <Link href="/villa-movers-in-dubai" className="link">
            villa movers in Dubai
          </Link>{" "}
          service for luxury packing, art crating and multi-load moves.
        </p>
      </Band>
      <ReviewsSection heading="What Al Barari customers say about Noble Movers and Packers" />
      <FaqAccordion
        heading="Frequently asked questions about movers in Al Barari"
        footer={
          <>
            <h3 className="text-lg sm:text-xl">Nearby areas</h3>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button
                action="link"
                href="/movers-and-packers-in-majan"
                variant="outline"
                size="md"
              >
                Movers in Majan
              </Button>
              <Button
                action="link"
                href="/movers-and-packers-in-dubailand"
                variant="outline"
                size="md"
              >
                Movers in Dubailand
              </Button>
              <Button
                action="link"
                href="/movers-and-packers-in-dubai-hills-estate"
                variant="outline"
                size="md"
              >
                Movers in Dubai Hills Estate
              </Button>
              <Button
                action="link"
                href="/movers-and-packers-in-tilal-al-ghaf"
                variant="outline"
                size="md"
              >
                Movers in Tilal Al Ghaf
              </Button>
              <Button
                action="link"
                href="/areas-we-serve"
                variant="outline"
                size="md"
              >
                All areas we serve
              </Button>
            </div>
          </>
        }
      >
        <FaqItem question="How does the gate pass work in Al Barari?" open>
          <p>
            You request the move with Al Barari&apos;s community management.
            They need the truck and crew details, which we send you in time for
            your request.
          </p>
        </FaqItem>
        <FaqItem question="Can you move large planters and outdoor furniture?">
          <p>
            Yes. We wrap outdoor sets, move planters full or empty depending on
            size, and dismantle play equipment and trampolines.
          </p>
        </FaqItem>
        <FaqItem question="Do you crate art and mirrors?">
          <p>
            Yes. Paintings, mirrors and sculptures go in custom crates or rigid
            cartons, labelled to their rooms.
          </p>
        </FaqItem>
        <FaqItem question="How many days does a large Al Barari villa take?">
          <p>
            Most large villas need a packing day and a moving day. We confirm
            the plan with the quote after the survey.
          </p>
        </FaqItem>
        <FaqItem question="Do you move chandeliers?">
          <p>
            Yes, once an electrician has taken them down. We wrap them, pack
            them in padded cartons and move them in their own space on the
            truck.
          </p>
        </FaqItem>
        <FaqItem question="Do you move pianos in Al Barari?">
          <p>
            No. Noble does not move pianos. Book a specialist piano mover for
            the piano, and tell us their date so we can plan our crew around it
            for the rest of the villa.
          </p>
        </FaqItem>
      </FaqAccordion>
      <section className="px-4 pb-14 sm:px-6 lg:pb-24">
        <div className="mx-auto max-w-7xl md:px-10">
          <SiteImage
            file="al-barari-garden-planter-move.webp"
            alt="Noble Movers and Packers crew lifting a large garden planter onto a trolley in Al Barari"
            ratio="8/3"
            sizes="(min-width: 1280px) 1160px, 100vw"
          />
        </div>
      </section>
      <QuoteV2
        heading="Get a fixed quote for your Al Barari move."
        description={
          <>
            Call{" "}
            <a href="tel:+971524848007" className="link">
              +971 52 484 8007
            </a>
            ,{" "}
            <a
              href="https://wa.me/971524848007?text=Hi%20Noble%20Movers%2C%20I%20need%20a%20moving%20quote."
              className="link"
            >
              WhatsApp us
            </a>{" "}
            or email{" "}
            <a href="mailto:noblemoversandpackers@gmail.com" className="link">
              noblemoversandpackers@gmail.com
            </a>
            . We answer 24 hours a day.
          </>
        }
        actions={
          <Button action="whatsapp" size="md">
            WhatsApp Us
          </Button>
        }
      />
    </>
  );
}
