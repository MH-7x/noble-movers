import type { Metadata } from "next";
import Link from "next/link";
import { Hero, Band, SidePanel } from "@/components/page/blocks";
import { JsonLd } from "@/components/ui/json-ld";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy | Noble Movers and Packers",
  description: "How Noble Movers and Packers collects, uses, stores and protects your personal information when you use our website, request a quote or book a move.",
  canonical: "https://noblemoversandpackersdubai.ae/privacy-policy",
  image: "https://noblemoversandpackersdubai.ae/images/noble-movers-and-packers-in-dubai-truck.webp",
  imageAlt: "Noble Movers and Packers pink moving truck in Dubai",
  type: "article",
});

/** Page JSON-LD, from section 3 of noble/23-privacy-policy.md. */
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://noblemoversandpackersdubai.ae/privacy-policy#webpage",
      "url": "https://noblemoversandpackersdubai.ae/privacy-policy",
      "name": "Privacy Policy | Noble Movers and Packers",
      "description": "How Noble Movers and Packers collects, uses, stores and protects your personal information when you use our website, request a quote or book a move.",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/#website"
      },
      "publisher": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "inLanguage": "en-AE",
      "primaryImageOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/privacy-policy#primaryimage"
      },
      "breadcrumb": {
        "@id": "https://noblemoversandpackersdubai.ae/privacy-policy#breadcrumb"
      }
    },
    {
      "@type": "ImageObject",
      "@id": "https://noblemoversandpackersdubai.ae/privacy-policy#primaryimage",
      "url": "https://noblemoversandpackersdubai.ae/images/noble-movers-and-packers-in-dubai-truck.webp",
      "contentUrl": "https://noblemoversandpackersdubai.ae/images/noble-movers-and-packers-in-dubai-truck.webp",
      "caption": "Noble Movers and Packers pink moving truck in Dubai"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://noblemoversandpackersdubai.ae/privacy-policy#breadcrumb",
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
          "name": "Privacy Policy",
          "item": "https://noblemoversandpackersdubai.ae/privacy-policy"
        }
      ]
    }
  ]
};

export default function PrivacyPolicyPage() {
  return (
    <>
<JsonLd data={schema} />
<Hero
title={<> <span className="text-primary">Privacy Policy</span></>}


>
<p>At Noble Movers and Packers, we respect your privacy and are committed to protecting the personal information you share with us. This Privacy Policy explains how we collect, use, store and protect your information when you visit our website, request a quote, contact our team, or use our moving and packing services.</p>
<p>This Privacy Policy is designed in accordance with applicable privacy and data protection requirements, including the UAE Personal Data Protection Law (Federal Decree-Law No. 45 of 2021), where applicable.</p>
</Hero>
<Band id="1-privacy-at-a-glance" heading="1. Privacy at a Glance" intro={<>
<p>We collect only the information needed to provide our services, respond to enquiries, process bookings and improve customer experience. We do not sell or rent customer information to third parties.</p>
</>}>


</Band>
<Band id="2-information-we-collect" tone="neutral" heading="2. Information We Collect" intro={<>
<p>We may collect information when you:</p>
<ul>
<li>Request a moving quote</li>
<li>Contact us by phone, email, WhatsApp or our contact form</li>
<li>Book a moving or packing service</li>
<li>Submit an enquiry through our website</li>
<li>Communicate with our customer support team</li>
</ul>
<p>The information collected may include:</p>
<ul>
<li>Full name</li>
<li>Phone number</li>
<li>Email address</li>
<li>Pickup address</li>
<li>Delivery address</li>
<li>Moving date</li>
<li>Service requirements</li>
<li>Inventory details</li>
<li>Photos or videos of items shared for quotation purposes</li>
<li>Any information you voluntarily provide</li>
</ul>
<p>We may also collect certain technical information automatically, including:</p>
<ul>
<li>IP address</li>
<li>Browser type</li>
<li>Device information</li>
<li>Website usage data</li>
<li>Cookies and analytics information</li>
</ul>
</>}>


</Band>
<Band id="3-how-we-use-your-information" heading="3. How We Use Your Information" intro={<>
<p>We use your information to:</p>
<ul>
<li>Prepare and provide quotations</li>
<li>Schedule moving and packing services</li>
<li>Communicate with you regarding your booking</li>
<li>Send service reminders and updates</li>
<li>Respond to enquiries and support requests</li>
<li>Improve our website and customer experience</li>
<li>Maintain business records</li>
<li>Meet legal and regulatory obligations</li>
</ul>
<p>We only use personal information for legitimate business purposes related to the services we provide.</p>
</>}>


</Band>
<Band id="4-cookies-and-website-analytics" tone="neutral" heading="4. Cookies and Website Analytics" intro={<>
<p>Our website may use cookies and similar technologies to improve functionality and understand how visitors use our website.</p>
<p>Cookies may help us:</p>
<ul>
<li>Analyse website traffic</li>
<li>Improve website performance</li>
<li>Remember visitor preferences</li>
<li>Enhance website security</li>
</ul>
<p>We may use tools such as Google Analytics or similar services to better understand website usage and improve customer experience.</p>
<p>You can disable cookies through your browser settings, although some website features may not function correctly.</p>
</>}>


</Band>
<Band id="5-how-we-protect-your-information" heading="5. How We Protect Your Information" intro={<>
<p>We take reasonable measures to protect personal information against unauthorised access, misuse, loss or disclosure.</p>
<p>Our security practices may include:</p>
<ul>
<li>Secure website hosting</li>
<li>SSL encryption</li>
<li>Restricted access to customer data</li>
<li>Employee awareness and data protection practices</li>
<li>Regular system monitoring and updates</li>
</ul>
<p>While we take reasonable precautions, no method of electronic storage or transmission can be guaranteed to be completely secure.</p>
</>}>


</Band>
<Band id="6-when-we-share-information" tone="neutral" heading="6. When We Share Information" intro={<>
<p>Noble Movers and Packers does not sell, rent or trade customer information.</p>
<p>However, information may be shared when necessary to provide our services, including with:</p>
<ul>
<li>Moving crews and operational teams</li>
<li>Transportation and logistics partners</li>
<li>IT service providers supporting our business operations</li>
<li>Government authorities when legally required</li>
</ul>
<p>All service providers are expected to handle information responsibly and only for the purposes required to deliver the requested service.</p>
</>}>


</Band>
<Band id="7-third-party-services" heading="7. Third-Party Services" intro={<>
<p>Our website may contain links or integrations with third-party services, including:</p>
<ul>
<li>Google Maps</li>
<li>Google Analytics</li>
<li>WhatsApp</li>
<li>Social media platforms</li>
<li>Payment service providers</li>
</ul>
<p>These services operate under their own privacy policies, and we encourage users to review them separately.</p>
</>}>


</Band>
<Band id="8-international-transfers" tone="neutral" heading="8. International Transfers" intro={<>
<p>In some cases, information may be transferred or processed outside the UAE when required to provide services, support operations or use trusted technology providers.</p>
<p>Where applicable, we take reasonable steps to ensure appropriate safeguards are in place to protect personal information.</p>
</>}>


</Band>
<Band id="9-data-retention" heading="9. Data Retention" intro={<>
<p>We retain information only for as long as reasonably necessary for business, legal, accounting and operational purposes.</p>
<p>Examples may include:</p>
<ul>
<li>Customer enquiries and quotations</li>
<li>Service records and invoices</li>
<li>Accounting and tax documentation</li>
<li>Dispute resolution and legal compliance</li>
</ul>
<p>In many cases, business records may be retained for several years as required by applicable laws and regulations.</p>
<p>When information is no longer needed, we take reasonable steps to securely delete or anonymise it.</p>
</>}>


</Band>
<Band id="10-your-privacy-rights" tone="neutral" heading="10. Your Privacy Rights" intro={<>
<p>Depending on applicable laws, you may have rights regarding your personal information, including the right to:</p>
<ul>
<li>Request access to your information</li>
<li>Request correction of inaccurate information</li>
<li>Request deletion of information where appropriate</li>
<li>Restrict or object to certain processing activities</li>
<li>Withdraw consent where consent is the legal basis for processing</li>
</ul>
<p>To submit a privacy-related request, please contact our team using the information in section 13.</p>
</>}>


</Band>
<Band id="11-children-rsquo-s-privacy" heading="11. Children&amp;rsquo;s Privacy" intro={<>
<p>Our services are intended for adults and business customers. We do not knowingly collect personal information from individuals under the age of 18.</p>
<p>If we become aware that such information has been collected, we will take appropriate steps to remove it.</p>
</>}>


</Band>
<Band id="12-updates-to-this-privacy-policy" tone="neutral" heading="12. Updates to This Privacy Policy" intro={<>
<p>We may update this Privacy Policy from time to time to reflect changes in our services, legal requirements or business operations.</p>
<p>Any updates will be published on this page along with the revised “Last updated” date.</p>
</>}>


</Band>
<Band id="13-contact-us" heading="13. Contact Us" intro={<>
<p>If you have questions about this Privacy Policy or how your information is handled, please contact us.</p>
<ul>
<li>Noble Movers and Packers</li>
<li>Phone: <a href="tel:+971524848007" className="link">+971 52 484 8007</a></li>
<li>Email: <a href="mailto:noblemoversandpackers@gmail.com" className="link">noblemoversandpackers@gmail.com</a></li>
<li>Website: <Link href="/" className="link">noblemoversandpackersdubai.ae</Link></li>
</ul>
<p>You may also contact us through our <Link href="/contact-us" className="link">Contact Us page</Link> for privacy-related requests or questions.</p>
</>}>


</Band>
<SidePanel>
<p>Contents</p>
<p>Contents</p>
</SidePanel>
    </>
  );
}
