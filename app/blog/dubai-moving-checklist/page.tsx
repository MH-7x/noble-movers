import { Building2, CircleCheck, ClipboardCheck, Clock, FileCheck, MapPin, Package, ReceiptText, ShieldCheck, Star, Users } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SiteImage } from "@/components/ui/site-image";
import { Hero, Band, CardGrid, Card } from "@/components/page/blocks";
import { JsonLd } from "@/components/ui/json-ld";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Dubai Moving Checklist: What to Do, and When",
  description: "A week-by-week Dubai moving checklist: building approvals, DEWA and internet transfers, packing order, and what to check before the crew leaves.",
  canonical: "https://noblemoversandpackersdubai.ae/blog/dubai-moving-checklist",
  image: "https://noblemoversandpackersdubai.ae/images/movers-in-dubai-noble-movers-and-packers.webp",
  imageAlt: "Noble Movers and Packers crew loading boxes into a truck outside a Dubai villa",
  type: "article",
});

/** Page JSON-LD, from section 3 of noble/18-blog-dubai-moving-checklist.md. */
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://noblemoversandpackersdubai.ae/blog/dubai-moving-checklist#webpage",
      "url": "https://noblemoversandpackersdubai.ae/blog/dubai-moving-checklist",
      "name": "Dubai Moving Checklist: What to Do, and When",
      "description": "A week-by-week Dubai moving checklist: building approvals, DEWA and internet transfers, packing order, and what to check before the crew leaves.",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/#website"
      },
      "publisher": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "inLanguage": "en-AE",
      "primaryImageOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/blog/dubai-moving-checklist#primaryimage"
      },
      "breadcrumb": {
        "@id": "https://noblemoversandpackersdubai.ae/blog/dubai-moving-checklist#breadcrumb"
      }
    },
    {
      "@type": "ImageObject",
      "@id": "https://noblemoversandpackersdubai.ae/blog/dubai-moving-checklist#primaryimage",
      "url": "https://noblemoversandpackersdubai.ae/images/movers-in-dubai-noble-movers-and-packers.webp",
      "contentUrl": "https://noblemoversandpackersdubai.ae/images/movers-in-dubai-noble-movers-and-packers.webp",
      "caption": "Noble Movers and Packers crew loading boxes into a truck outside a Dubai villa"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://noblemoversandpackersdubai.ae/blog/dubai-moving-checklist#breadcrumb",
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
          "name": "Blog",
          "item": "https://noblemoversandpackersdubai.ae/blog"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Dubai Moving Checklist",
          "item": "https://noblemoversandpackersdubai.ae/blog/dubai-moving-checklist"
        }
      ]
    },
    {
      "@type": "BlogPosting",
      "@id": "https://noblemoversandpackersdubai.ae/blog/dubai-moving-checklist#article",
      "headline": "Dubai Moving Checklist: What to Do, and When",
      "description": "A week-by-week Dubai moving checklist: building approvals, DEWA and internet transfers, packing order, and what to check before the crew leaves.",
      "image": {
        "@id": "https://noblemoversandpackersdubai.ae/blog/dubai-moving-checklist#primaryimage"
      },
      "datePublished": "2026-12-10",
      "dateModified": "2026-12-10",
      "author": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "publisher": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "mainEntityOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/blog/dubai-moving-checklist#webpage"
      },
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/blog#webpage"
      },
      "inLanguage": "en-AE"
    }
  ]
};

export default function BlogDubaiMovingChecklistPage() {
  return (
    <>
<JsonLd data={schema} />
<Hero
title={<>Dubai Moving Checklist: <span className="text-primary">What to Do, and When</span></>}
media={<SiteImage file="movers-in-dubai-noble-movers-and-packers.webp" alt="Best Movers in Dubai - Noble Movers and Packers truck outside the house ready for furniture transport" ratio="4/3" sizes="(min-width: 1024px) 560px, 100vw" eager />}

>
<p>Most moves in Dubai do not go wrong because of the furniture. They go wrong because a service lift was not booked, a building approval came through a day late, or the DEWA transfer was left until the morning of the move. This checklist is ordered by when each task actually needs doing.</p>
</Hero>
<Band id="four-weeks-out" heading="Four weeks out">
<CardGrid cols={3}>
<Card heading="Confirm your dates" tone="neutral" icon={ClipboardCheck}>
<p>Check your tenancy end date and your new lease start date. If they overlap, you have breathing room. If there is a gap, you will need somewhere for your furniture for a few weeks, and it is far cheaper to arrange that now than in a hurry. Ask us about <Link href="/local-movers-in-dubai" className="link">moving on the day your new home is ready</Link>.</p>
</Card>
<Card heading="Book a survey" tone="neutral" icon={ClipboardCheck}>
<p>A coordinator looking at the actual furniture, the actual stairwell and the actual parking is what turns a guess into a fixed quotation.</p>
</Card>
<Card heading="Ask both buildings what they require" tone="neutral" icon={Building2}>
<p>Not one — both. Move-out approval from the old building and move-in approval from the new one are separate processes with separate paperwork.</p>
</Card>
<Card heading="Decide what is not coming with you" tone="neutral" icon={Users}>
<p>Selling or donating a wardrobe takes three weeks. Paying to move a wardrobe you did not want takes one day and costs more.</p>
</Card>
</CardGrid>

</Band>
<Band id="two-weeks-out" tone="neutral" heading="Two weeks out">
<CardGrid cols={3}>
<Card heading="Submit the building paperwork" tone="white" icon={FileCheck}>
<p>Most towers want a no-objection certificate request, a copy of the tenancy contract, your Emirates ID and the mover’s trade licence and insurance certificate. We will send you ours the same day you ask. See our <Link href="/blog/building-noc-and-moving-permit-guide" className="link">NOC and moving permit guide</Link> for what each document is for.</p>
</Card>
<Card heading="Reserve the service lift at both ends" tone="white" icon={Building2}>
<p>Buildings allocate slots, and popular slots go first. A three-hour window at 8am is worth more than a whole day of flexibility later.</p>
</Card>
<Card heading="Start the utility transfers" tone="white" icon={Star}>
<p>DEWA, district cooling where it applies, and internet. Internet is the one people underestimate: an engineer visit can be a week out.</p>
</Card>
<Card heading="Start packing what you do not use" tone="white" icon={Package}>
<p>Books, out-of-season clothes, documents, decorations. Label by room in the <em>new</em> property, not the old one.</p>
</Card>
</CardGrid>

</Band>
<Band id="one-week-out" heading="One week out">
<CardGrid cols={3}>
<Card heading="Confirm the approvals are actually granted" tone="neutral" icon={FileCheck}>
<p>Not submitted. Granted, in writing, with the access window on it.</p>
</Card>
<Card heading="Re-confirm the inventory with us" tone="neutral" icon={ClipboardCheck}>
<p>if anything has changed. A new sofa or a decision to take the garden furniture after all changes the vehicle we send.</p>
</Card>
<Card heading="Set aside an essentials box" tone="neutral" icon={MapPin}>
<p>Chargers, a change of clothes, medication, kettle, towels, bedding, a knife, phone numbers. Keep it with you, not on the truck.</p>
</Card>
<Card heading="Declare the valuables" tone="neutral" icon={Users}>
<p>Art, antiques, instruments, jewellery, documents. Declared items can be packed and covered properly; undeclared ones cannot.</p>
</Card>
<Card heading="Photograph the old property" tone="neutral" icon={Clock}>
<p>Walls, floors, fittings. It settles deposit arguments before they start.</p>
</Card>
</CardGrid>

</Band>
<Band id="moving-day" tone="neutral" heading="Moving day">
<CardGrid cols={3}>
<Card heading="Be there at the start, or send someone who can decide" tone="white" icon={Star}>
<p>The crew will have questions in the first twenty minutes that save an hour later.</p>
</Card>
<Card heading="Walk the property with the crew leader" tone="white" icon={Users}>
<p>before anything is lifted. Point out what is fragile, what is staying and what you have packed yourself.</p>
</Card>
<Card heading="Keep the inventory sheet" tone="white" icon={MapPin}>
<p>Tick items off as they are loaded if the move matters to you.</p>
</Card>
<Card heading="Check the empty rooms yourself" tone="white" icon={ClipboardCheck}>
<p>Cupboards, balcony, the top of the wardrobe, the storeroom, the maid’s room. Something is always left behind on a balcony.</p>
</Card>
<Card heading="Note any damage before the crew leaves," tone="white" icon={ShieldCheck}>
<p>on the delivery record, with photographs. Claims made the same day are straightforward; claims made a week later are not.</p>
</Card>
</CardGrid>

</Band>
<Band id="the-first-week-in-the-new-place" heading="The first week in the new place" intro={<>
<ul>
<li>Confirm DEWA and cooling are in your name and the readings match what you were told.</li>
<li>Check the reassembled furniture: bed frames and wardrobe doors are the things that need a second look.</li>
<li>Update your address on your tenancy records, bank, insurance and any delivery accounts.</li>
<li>Flatten and return cartons you do not need. Ask us when we collect — it is easier than putting them in the bin chute.</li>
</ul>
</>}>


</Band>
<Band id="transfer-your-utilities-and-paperwork" tone="neutral" heading="Transfer your utilities and paperwork">
<CardGrid cols={3}>
<Card heading="DEWA" tone="white" icon={CircleCheck}>
<p>Use DEWA&apos;s Move-To service to close the old account and open the new one in one step. A new connection usually needs a refundable security deposit, commonly AED 2,000 for an apartment and AED 4,000 for a villa. Check DEWA&apos;s website for the current amounts.</p>
</Card>
<Card heading="Ejari" tone="white" icon={ClipboardCheck}>
<p>Register the new tenancy contract in Ejari early. Most buildings ask for it before they issue a move-in permit.</p>
</Card>
<Card heading="Internet and TV" tone="white" icon={MapPin}>
<p>Book the transfer with du or e&amp; as soon as you have the new address, because installation slots can take several days.</p>
</Card>
<Card heading="Gas and district cooling" tone="white" icon={MapPin}>
<p>Some buildings use a separate gas or chiller provider. Ask which one, and settle the old account before you leave.</p>
</Card>
<Card heading="Address changes" tone="white" icon={Clock}>
<p>Update your bank, employer, children&apos;s school, delivery apps and subscriptions.</p>
</Card>
<Card heading="Move-out clearance" tone="white" icon={ReceiptText}>
<p>Get the building&apos;s clearance for the old home and a written note of how your deposit will be refunded.</p>
</Card>
</CardGrid>

</Band>
<Band id="if-you-are-moving-between-may-and-october" heading="If you are moving between May and October" intro={<>
<p>Dubai summer changes the plan rather than the price. Start early, finish before the afternoon, keep water in the truck cab, and do not leave candles, electronics or anything in a sealed plastic bin standing in the sun on a loading bay. Buildings also tend to restrict midday moves, which is another reason to get the lift slot booked early.</p>
<p>If you want someone to walk through your specific move, call <a href="tel:+971524848007" className="link">+971 52 484 8007</a> or <Link href="/contact-us" className="link">send us the details</Link>.</p>
</>}>


</Band>
<Band id="planning-a-move-in-dubai" tone="neutral" heading="Planning a move in Dubai?" intro={<>
<p>Tell us the properties, the dates and roughly what needs moving, and we will give you a fixed, all-inclusive quotation after a free survey.</p>
<Button action="call" size="md" variant="dark">Call +971 52 484 8007</Button>
<Button action="link" href="/contact-us" size="md" variant="neutral">Request a quote</Button>
</>}>


</Band>
    </>
  );
}
