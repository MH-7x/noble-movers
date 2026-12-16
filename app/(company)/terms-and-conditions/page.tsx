import { Building2, FileCheck, MapPin, Users } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Hero, Band, CardGrid, Card } from "@/components/page/blocks";
import { JsonLd } from "@/components/ui/json-ld";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Terms & Conditions | Noble Movers and Packers",
  description: "The terms on which Noble Movers and Packers quotes for and carries out moving and packing work in Dubai and across the UAE.",
  canonical: "https://noblemoversandpackersdubai.ae/terms-and-conditions",
  image: "https://noblemoversandpackersdubai.ae/images/noble-movers-and-packers-in-dubai-truck.webp",
  imageAlt: "Noble Movers and Packers pink moving truck in Dubai",
  type: "article",
});

/** Page JSON-LD, from section 3 of noble/24-terms-and-conditions.md. */
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://noblemoversandpackersdubai.ae/terms-and-conditions#webpage",
      "url": "https://noblemoversandpackersdubai.ae/terms-and-conditions",
      "name": "Terms & Conditions | Noble Movers and Packers",
      "description": "The terms on which Noble Movers and Packers quotes for and carries out moving and packing work in Dubai and across the UAE.",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/#website"
      },
      "publisher": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "inLanguage": "en-AE",
      "primaryImageOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/terms-and-conditions#primaryimage"
      },
      "breadcrumb": {
        "@id": "https://noblemoversandpackersdubai.ae/terms-and-conditions#breadcrumb"
      }
    },
    {
      "@type": "ImageObject",
      "@id": "https://noblemoversandpackersdubai.ae/terms-and-conditions#primaryimage",
      "url": "https://noblemoversandpackersdubai.ae/images/noble-movers-and-packers-in-dubai-truck.webp",
      "contentUrl": "https://noblemoversandpackersdubai.ae/images/noble-movers-and-packers-in-dubai-truck.webp",
      "caption": "Noble Movers and Packers pink moving truck in Dubai"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://noblemoversandpackersdubai.ae/terms-and-conditions#breadcrumb",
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
          "name": "Terms & Conditions",
          "item": "https://noblemoversandpackersdubai.ae/terms-and-conditions"
        }
      ]
    }
  ]
};

export default function TermsAndConditionsPage() {
  return (
    <>
<JsonLd data={schema} />
<Hero
title={<>Terms <span className="text-primary">&amp; Conditions</span></>}


>
<p>These are the terms on which we quote for and carry out moving and packing work. Read them alongside the written quotation issued for your move: together they are the agreement between us.</p>
</Hero>
<Band id="1-about-these-terms" heading="1. About these terms" intro={<>
<p>These terms apply to the website at <Link href="/" className="link">noblemoversandpackersdubai.ae</Link> and to moving and packing work carried out by Noble Movers and Packers, a moving company operating in Dubai, United Arab Emirates.</p>
<p>Your individual job is governed by these terms together with the written quotation we issue you. Where the quotation says something different from this page — the scope of work, the price, the payment terms or the dates — the quotation is the one that applies, because it was written for your move.</p>
</>}>


</Band>
<Band id="2-quotations-and-what-they-cover" tone="neutral" heading="2. Quotations and what they cover" intro={<>
<p>Quotations are based on the inventory, the property type and the access arrangements you describe to us, or that a coordinator records at a survey. A quotation covers only the work it lists.</p>
<p>Prices shown anywhere on this website are starting prices published to help you budget. They are not an offer, and they are not your final price. Only a written quotation issued to you is a price we are bound by.</p>
<p>If the work on the day differs materially from what was quoted — more furniture, a different property, no lift access where lift access was expected — we will tell you before continuing and issue a revised quotation. We do not increase an agreed price without your agreement.</p>
</>}>


</Band>
<Band id="3-booking-changes-and-cancellation" heading="3. Booking, changes and cancellation" intro={<>
<p>A booking is confirmed when you accept the quotation and we confirm the date and the access window in writing.</p>
<p>Tell us as early as you can if your date or inventory changes. We will do what we can to move the booking, but a crew and a vehicle are reserved for you, so a late change or cancellation may be subject to a charge. Any such charge is set out in your quotation.</p>
</>}>


</Band>
<Band id="4-what-we-need-from-you" tone="neutral" heading="4. What we need from you" intro={<>
<p>To carry out the work as quoted, you are responsible for:</p>
</>}>
<CardGrid cols={3}>
<Card heading="Building approvals" tone="white" icon={FileCheck}>
<p>Many Dubai buildings and gated communities require a no-objection certificate, a move-in or move-out permit, or a booked service lift. Building management issues these to the resident or tenant on record, so the application has to come from you. We will supply our licence and insurance details for the building’s file and work to the window you are given.</p>
</Card>
<Card heading="Access and parking" tone="white" icon={Building2}>
<p>Reasonable vehicle access at both properties, and someone authorised to let the crew in and sign the delivery record.</p>
</Card>
<Card heading="Declaring high-value and hazardous items" tone="white" icon={MapPin}>
<p>Art, antiques, jewellery, cash, documents, musical instruments and anything fragile or unusually valuable must be declared before the move so it can be handled and covered correctly. We do not carry flammable, explosive, corrosive, perishable or illegal goods, or live animals.</p>
</Card>
<Card heading="Accurate information" tone="white" icon={Users}>
<p>The inventory and access details you give us are what the price and the crew size are based on.</p>
</Card>
</CardGrid>

</Band>
<Band id="5-how-we-carry-out-the-work" heading="5. How we carry out the work" intro={<>
<p>We provide the crew, vehicle, packing materials, loading, transport, unloading and the furniture dismantling and reassembly set out in your quotation. Unpacking and handyman work are available and are quoted separately.</p>
<p>Plumbed and built-in appliances, split air-conditioning units and fixed electrical work need a licensed technician. We can arrange this as a separate line on the quotation; our crew does not carry out that work itself.</p>
<p>Timings are estimates made in good faith. Traffic, building access windows and conditions outside our control can move them, and we will keep you informed if they do.</p>
</>}>


</Band>
<Band id="6-insurance-and-liability" tone="neutral" heading="6. Insurance and liability" intro={<>
<p>Moves include cargo and transit insurance, subject to the terms, limits and exclusions of the policy in force. Ask us for those terms in writing before you book — we would rather you read them than assume them.</p>
<p>Cover does not extend to items packed by you rather than by our crew, to undeclared high-value items, to pre-existing damage or wear, or to goods we are asked not to carry. Self-assembly furniture may not survive being dismantled and rebuilt, and we will say so at the survey where we think that applies.</p>
<p>Report any loss or damage to the crew leader before they leave, note it on the delivery record, and contact us the same day with photographs where possible. Our liability for a claim is limited to the cover available under the applicable policy.</p>
</>}>


</Band>
<Band id="7-payment" heading="7. Payment" intro={<>
<p>The amount, the currency and the payment terms are stated in your quotation and confirmed before the work begins. Prices are in UAE dirhams (AED). We accept cash, debit and credit cards, and bank transfer. Where VAT applies it is shown separately.</p>
<p>Always ask for written confirmation of the amount and the payment method. We will not ask you for a different figure on moving day.</p>
</>}>


</Band>
<Band id="8-using-this-website" tone="neutral" heading="8. Using this website" intro={<>
<p>The content of this site — text, photographs, layout and the Noble Movers and Packers name and logo — belongs to us, and you may not reproduce it commercially without our written permission.</p>
<p>Guides and checklists published here are general information about moving in the UAE, not professional advice about your particular circumstances. Building requirements and official procedures change; confirm them with the relevant authority or management office.</p>
<p>We link to third-party sites from time to time. We do not control them and are not responsible for their content.</p>
</>}>


</Band>
<Band id="9-privacy" heading="9. Privacy" intro={<>
<p>Personal information you send us — through the quote form, by phone, by WhatsApp or by email — is handled as described in our <Link href="/privacy-policy" className="link">privacy policy</Link>.</p>
</>}>


</Band>
<Band id="10-complaints" tone="neutral" heading="10. Complaints" intro={<>
<p>If something goes wrong, tell us directly and quickly. Call <a href="tel:+971524848007" className="link">+971 52 484 8007</a> or email <a href="mailto:noblemoversandpackers@gmail.com" className="link">noblemoversandpackers@gmail.com</a>, with your quotation reference and the moving date. We would always rather resolve a complaint ourselves than have you escalate it.</p>
</>}>


</Band>
<Band id="11-governing-law" heading="11. Governing law" intro={<>
<p>These terms, and any job carried out under them, are governed by the laws of the United Arab Emirates as applied in the Emirate of Dubai. The courts of Dubai have jurisdiction over any dispute.</p>
<p>If any part of these terms is found to be unenforceable, the rest continues to apply.</p>
</>}>


</Band>
<Band id="12-changes-to-these-terms" tone="neutral" heading="12. Changes to these terms" intro={<>
<p>We may update this page as our services change. The version that applies to your move is the one in force when your quotation was issued, together with that quotation.</p>
</>}>


</Band>
<Band id="contents" heading="Contents" intro={<>
<ul>
<li><Link href="/terms-and-conditions#about-these-terms" className="link">1. About these terms</Link></li>
<li><Link href="/terms-and-conditions#quotations" className="link">2. Quotations and what they cover</Link></li>
<li><Link href="/terms-and-conditions#booking" className="link">3. Booking, changes and cancellation</Link></li>
<li><Link href="/terms-and-conditions#your-responsibilities" className="link">4. What we need from you</Link></li>
<li><Link href="/terms-and-conditions#our-work" className="link">5. How we carry out the work</Link></li>
<li><Link href="/terms-and-conditions#insurance" className="link">6. Insurance and liability</Link></li>
<li><Link href="/terms-and-conditions#payment" className="link">7. Payment</Link></li>
<li><Link href="/terms-and-conditions#website" className="link">8. Using this website</Link></li>
<li><Link href="/terms-and-conditions#privacy" className="link">9. Privacy</Link></li>
<li><Link href="/terms-and-conditions#complaints" className="link">10. Complaints</Link></li>
<li><Link href="/terms-and-conditions#law" className="link">11. Governing law</Link></li>
<li><Link href="/terms-and-conditions#changes" className="link">12. Changes to these terms</Link></li>
</ul>
</>}>


</Band>
    </>
  );
}
