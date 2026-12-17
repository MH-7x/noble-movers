import { Building2, ClipboardCheck, Clock, FileCheck, Package, ReceiptText, ShieldCheck, Users, Wrench } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Hero, Band, CardGrid, Card } from "@/components/page/blocks";
import { JsonLd } from "@/components/ui/json-ld";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Moving FAQs Dubai | Noble Movers and Packers",
  description: "Answers to common questions about moving in Dubai and the UAE: quotes, surveys, building NOCs, packing, insurance, payment and moving day itself.",
  canonical: "https://noblemoversandpackersdubai.ae/faqs",
  image: "https://noblemoversandpackersdubai.ae/images/noble-movers-and-packers-in-dubai-truck.webp",
  imageAlt: "Noble Movers and Packers pink moving truck in Dubai",
  type: "article",
});

/** Page JSON-LD, from section 3 of noble/21-faqs.md. */
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      "@id": "https://noblemoversandpackersdubai.ae/faqs#webpage",
      "url": "https://noblemoversandpackersdubai.ae/faqs",
      "name": "Moving FAQs Dubai | Noble Movers and Packers",
      "description": "Answers to common questions about moving in Dubai and the UAE: quotes, surveys, building NOCs, packing, insurance, payment and moving day itself.",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/#website"
      },
      "publisher": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "inLanguage": "en-AE",
      "primaryImageOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/faqs#primaryimage"
      },
      "breadcrumb": {
        "@id": "https://noblemoversandpackersdubai.ae/faqs#breadcrumb"
      },
      "mainEntity": [
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/faqs#question-1",
          "name": "How do I get a moving quote?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Send us your current and new addresses, the property type, your preferred date and a rough inventory, either through the enquiry form or on WhatsApp. Tell us about stairs, lift restrictions and any bulky or fragile items, because those change the crew size and the vehicle we send."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/faqs#question-2",
          "name": "Is the moving survey free?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. A coordinator looks at the furniture, the access at both properties and anything that needs dismantling, then confirms the scope in writing before you book. The survey is how we avoid the “extras on the day” problem."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/faqs#question-3",
          "name": "What is included in the price?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The quotation lists exactly what is agreed: the crew, the vehicle, the packing materials, loading and unloading, transport, and furniture dismantling and reassembly where it applies. Unpacking and handyman work are available and are priced separately so you can decide what you actually need."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/faqs#question-4",
          "name": "What if my inventory changes after the quote?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Tell us as soon as you know. Adding a bedroom of furniture or a large item changes the crew and the vehicle, so we re-issue the quotation rather than adjust the price on moving day."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/faqs#question-5",
          "name": "How much notice do you need?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A week is comfortable for a household move and lets you arrange any building approvals without pressure. We do take shorter-notice bookings when a crew and vehicle are free, so it is always worth asking. NOCs, move-in permits and service lifts — the part of a Dubai move that most often causes a delay."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/faqs#question-6",
          "name": "Do I need an NOC from my building?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Many Dubai towers and gated communities require a no-objection certificate, a move-in or move-out permit, or a service-lift booking before a crew can enter. Requirements differ by building, so check with your management office early."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/faqs#question-7",
          "name": "Can you apply for the NOC on my behalf?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Building management issues approvals to the resident or tenant on record, so the application has to come from you. We will tell you what the building usually asks for, supply our trade licence and insurance details for the file, and work to the access window you are given."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/faqs#question-8",
          "name": "Do you book the service lift?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The resident reserves the lift with the building, normally as part of the same approval. Give us the slot you have been granted and we plan the crew size and the loading order around it."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/faqs#question-9",
          "name": "What happens if there is no lift access?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We carry. Stair moves need more crew and more time, so tell us the floor and whether the stairwell has tight turns when you ask for the quote, and it will be priced correctly from the start. What the crew does, what you can do yourself, and how long it takes."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/faqs#question-10",
          "name": "Do you pack everything, or can I pack some of it myself?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Either. Tell us at the survey what you intend to pack yourself and we will confirm what still needs professional packing, because customer-packed cartons are treated differently under the insurance terms."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/faqs#question-11",
          "name": "Do you supply the boxes and wrapping?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, as part of the agreed packing scope: cartons, bubble wrap, breathable furniture covers, mattress covers and labelled bags for dismantled hardware."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/faqs#question-12",
          "name": "Will you dismantle and reassemble the furniture?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Beds, wardrobes, dining tables and workstations are dismantled, wrapped and reassembled at the new property where the quotation includes it. Fixings go into labelled bags that travel with the piece they belong to."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/faqs#question-13",
          "name": "How long does a move take?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A studio or one-bedroom apartment is usually a single day. Larger villas, or moves with packing on a separate day, are planned across two. Access and lift availability affect this more than the volume does."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/faqs#question-14",
          "name": "Can you disconnect appliances?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We disconnect and reconnect standard plug-in appliances. Plumbed washing machines, built-in ovens and split air-conditioning units need a licensed technician, which we can arrange as a separate line on the quotation. Cover, claims, payment, and where we work."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/faqs#question-15",
          "name": "Are my belongings insured?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Moves include cargo and transit insurance, subject to the policy terms. Ask us for the cover limits and the exclusions in writing before you book, and declare high-value items such as art, antiques and musical instruments so they can be handled and covered properly."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/faqs#question-16",
          "name": "What happens if something is damaged?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Tell the crew leader before they leave and note it on the delivery record, then contact us the same day. Photographs of the item and its packaging help, and we will take you through the claim."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/faqs#question-17",
          "name": "Which emirates do you cover?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We are based in Dubai and move within and between Dubai, Sharjah, Ajman, Abu Dhabi, Al Ain, Ras Al Khaimah, Fujairah and Umm Al Quwain. See movers in Dubai for the local service, or the location pages for an inter-emirate move."
          }
        },
        {
          "@type": "Question",
          "@id": "https://noblemoversandpackersdubai.ae/faqs#question-18",
          "name": "How do I pay?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We accept cash, debit and credit cards, and bank transfer. The quotation states the payment terms before you book. Ask for a written confirmation of the amount and the method; we do not change the agreed figure on moving day."
          }
        }
      ]
    },
    {
      "@type": "ImageObject",
      "@id": "https://noblemoversandpackersdubai.ae/faqs#primaryimage",
      "url": "https://noblemoversandpackersdubai.ae/images/noble-movers-and-packers-in-dubai-truck.webp",
      "contentUrl": "https://noblemoversandpackersdubai.ae/images/noble-movers-and-packers-in-dubai-truck.webp",
      "caption": "Noble Movers and Packers pink moving truck in Dubai"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://noblemoversandpackersdubai.ae/faqs#breadcrumb",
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
          "name": "FAQs",
          "item": "https://noblemoversandpackersdubai.ae/faqs"
        }
      ]
    }
  ]
};

export default function FaqsPage() {
  return (
    <>
<JsonLd data={schema} />
<Hero
title={<> <span className="text-primary">Moving FAQs</span></>}

actions={<>
<Button action="call" size="md" variant="dark">Call +971 52 484 8007</Button>
<Button action="link" href="/contact-us" size="md" variant="neutral">Request a quote</Button>
</>}
>
<p>The questions customers ask us most often before booking a move in Dubai and across the UAE, answered plainly. If yours is not here, call us and ask.</p>
</Hero>
<Band id="quotes-and-surveys" heading="Quotes and surveys" intro={<>
<p>How pricing is agreed, and what the written quotation covers.</p>
</>}>


<CardGrid cols={3}>
<Card heading="How do I get a moving quote?" tone="neutral" icon={ReceiptText}>
<p>Send us your current and new addresses, the property type, your preferred date and a rough inventory, either through the <Link href="/contact-us" className="link">enquiry form</Link> or on WhatsApp. Tell us about stairs, lift restrictions and any bulky or fragile items, because those change the crew size and the vehicle we send.</p>
</Card>
<Card heading="Is the moving survey free?" tone="neutral" icon={ClipboardCheck}>
<p>Yes. A coordinator looks at the furniture, the access at both properties and anything that needs dismantling, then confirms the scope in writing before you book. The survey is how we avoid the “extras on the day” problem.</p>
</Card>
<Card heading="What is included in the price?" tone="neutral" icon={ReceiptText}>
<p>The quotation lists exactly what is agreed: the crew, the vehicle, the packing materials, loading and unloading, transport, and furniture dismantling and reassembly where it applies. Unpacking and handyman work are available and are priced separately so you can decide what you actually need.</p>
</Card>
<Card heading="What if my inventory changes after the quote?" tone="neutral" icon={ReceiptText}>
<p>Tell us as soon as you know. Adding a bedroom of furniture or a large item changes the crew and the vehicle, so we re-issue the quotation rather than adjust the price on moving day.</p>
</Card>
<Card heading="How much notice do you need?" tone="neutral" icon={Clock}>
<p>A week is comfortable for a household move and lets you arrange any building approvals without pressure. We do take shorter-notice bookings when a crew and vehicle are free, so it is always worth asking.</p>
</Card>
</CardGrid>
</Band>
<Band id="building-approvals-and-access" tone="neutral" heading="Building approvals and access" intro={<>
<p>NOCs, move-in permits and service lifts — the part of a Dubai move that most often causes a delay.</p>
</>}>


<CardGrid cols={2}>
<Card heading="Do I need an NOC from my building?" tone="white" icon={FileCheck}>
<p>Many Dubai towers and gated communities require a no-objection certificate, a move-in or move-out permit, or a service-lift booking before a crew can enter. Requirements differ by building, so check with your management office early.</p>
</Card>
<Card heading="Can you apply for the NOC on my behalf?" tone="white" icon={FileCheck}>
<p>Building management issues approvals to the resident or tenant on record, so the application has to come from you. We will tell you what the building usually asks for, supply our trade licence and insurance details for the file, and work to the access window you are given.</p>
</Card>
<Card heading="Do you book the service lift?" tone="white" icon={Building2}>
<p>The resident reserves the lift with the building, normally as part of the same approval. Give us the slot you have been granted and we plan the crew size and the loading order around it.</p>
</Card>
<Card heading="What happens if there is no lift access?" tone="white" icon={Building2}>
<p>We carry. Stair moves need more crew and more time, so tell us the floor and whether the stairwell has tight turns when you ask for the quote, and it will be priced correctly from the start.</p>
</Card>
</CardGrid>
</Band>
<Band id="packing-and-moving-day" heading="Packing and moving day" intro={<>
<p>What the crew does, what you can do yourself, and how long it takes.</p>
</>}>


<CardGrid cols={3}>
<Card heading="Do you pack everything, or can I pack some of it myself?" tone="neutral" icon={Package}>
<p>Either. Tell us at the survey what you intend to pack yourself and we will confirm what still needs professional packing, because customer-packed cartons are treated differently under the insurance terms.</p>
</Card>
<Card heading="Do you supply the boxes and wrapping?" tone="neutral" icon={Package}>
<p>Yes, as part of the agreed packing scope: cartons, bubble wrap, breathable furniture covers, mattress covers and labelled bags for dismantled hardware.</p>
</Card>
<Card heading="Will you dismantle and reassemble the furniture?" tone="neutral" icon={Wrench}>
<p>Beds, wardrobes, dining tables and workstations are dismantled, wrapped and reassembled at the new property where the quotation includes it. Fixings go into labelled bags that travel with the piece they belong to.</p>
</Card>
<Card heading="How long does a move take?" tone="neutral" icon={Users}>
<p>A studio or one-bedroom apartment is usually a single day. Larger villas, or moves with packing on a separate day, are planned across two. Access and lift availability affect this more than the volume does.</p>
</Card>
<Card heading="Can you disconnect appliances?" tone="neutral" icon={Wrench}>
<p>We disconnect and reconnect standard plug-in appliances. Plumbed washing machines, built-in ovens and split air-conditioning units need a licensed technician, which we can arrange as a separate line on the quotation.</p>
</Card>
</CardGrid>
</Band>
<Band id="insurance-payment-and-service-areas" tone="neutral" heading="Insurance, payment and service areas" intro={<>
<p>Cover, claims, payment, and where we work.</p>
</>}>


<CardGrid cols={2}>
<Card heading="Are my belongings insured?" tone="white" icon={ShieldCheck}>
<p>Moves include cargo and transit insurance, subject to the policy terms. Ask us for the cover limits and the exclusions in writing before you book, and declare high-value items such as art, antiques and musical instruments so they can be handled and covered properly.</p>
</Card>
<Card heading="What happens if something is damaged?" tone="white" icon={ShieldCheck}>
<p>Tell the crew leader before they leave and note it on the delivery record, then contact us the same day. Photographs of the item and its packaging help, and we will take you through the claim.</p>
</Card>
<Card heading="Which emirates do you cover?" tone="white" icon={ShieldCheck}>
<p>We are based in Dubai and move within and between Dubai, Sharjah, Ajman, Abu Dhabi, Al Ain, Ras Al Khaimah, Fujairah and Umm Al Quwain. See <Link href="/" className="link">movers in Dubai</Link> for the local service, or the location pages for an inter-emirate move.</p>
</Card>
<Card heading="How do I pay?" tone="white" icon={Users}>
<p>We accept cash, debit and credit cards, and bank transfer. The quotation states the payment terms before you book. Ask for a written confirmation of the amount and the method; we do not change the agreed figure on moving day.</p>
</Card>
</CardGrid>
</Band>
    </>
  );
}
