import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { SiteImage } from "@/components/ui/site-image";
import { BlogCard, BlogSection } from "@/components/blog/blog-cards";
import { HeroBanner } from "@/components/page/blocks";
import { JsonLd } from "@/components/ui/json-ld";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Dubai Moving Guides | Noble Movers and Packers Blog",
  description: "Practical guides to moving in Dubai: a week-by-week checklist, building NOCs and moving permits, and how to prepare for an apartment move.",
  canonical: "https://noblemoversandpackersdubai.ae/blog",
  image: "https://noblemoversandpackersdubai.ae/images/movers-in-dubai-noble-movers-and-packers.webp",
  imageAlt: "Noble Movers and Packers crew loading boxes into a truck outside a Dubai villa",
  type: "article",
});

/** Page JSON-LD, from section 3 of noble/17-blog.md. */
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://noblemoversandpackersdubai.ae/blog#webpage",
      "url": "https://noblemoversandpackersdubai.ae/blog",
      "name": "Dubai Moving Guides | Noble Movers and Packers Blog",
      "description": "Practical guides to moving in Dubai: a week-by-week checklist, building NOCs and moving permits, and how to prepare for an apartment move.",
      "isPartOf": {
        "@id": "https://noblemoversandpackersdubai.ae/#website"
      },
      "publisher": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "inLanguage": "en-AE",
      "primaryImageOfPage": {
        "@id": "https://noblemoversandpackersdubai.ae/blog#primaryimage"
      },
      "breadcrumb": {
        "@id": "https://noblemoversandpackersdubai.ae/blog#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://noblemoversandpackersdubai.ae/blog#postlist"
      }
    },
    {
      "@type": "ImageObject",
      "@id": "https://noblemoversandpackersdubai.ae/blog#primaryimage",
      "url": "https://noblemoversandpackersdubai.ae/images/movers-in-dubai-noble-movers-and-packers.webp",
      "contentUrl": "https://noblemoversandpackersdubai.ae/images/movers-in-dubai-noble-movers-and-packers.webp",
      "caption": "Noble Movers and Packers crew loading boxes into a truck outside a Dubai villa"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://noblemoversandpackersdubai.ae/blog#breadcrumb",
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
        }
      ]
    },
    {
      "@type": "ItemList",
      "@id": "https://noblemoversandpackersdubai.ae/blog#postlist",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "url": "https://noblemoversandpackersdubai.ae/blog/dubai-moving-checklist",
          "name": "Dubai Moving Checklist: What to Do, and When"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "url": "https://noblemoversandpackersdubai.ae/blog/building-noc-and-moving-permit-guide",
          "name": "Building NOC and Moving Permit Guide for Dubai"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "url": "https://noblemoversandpackersdubai.ae/blog/how-to-prepare-for-an-apartment-move",
          "name": "How to Prepare for an Apartment Move in Dubai"
        }
      ]
    }
  ]
};

export default function BlogPage() {
  return (
    <>
<JsonLd data={schema} />
<HeroBanner
title={<>Dubai <span className="text-primary">Moving Guides</span></>}
actions={<>
<Button action="call" size="md" variant="primary">Call +971 52 484 8007</Button>
<Button action="link" href="/faqs" size="md" variant="outline">Read the FAQs</Button>
</>}
>
<p>What we have learned from moving households across Dubai and the UAE since 2018, written down so you can plan your own move properly. No filler — the paperwork, the timings and the things that actually go wrong.</p>
</HeroBanner>
<BlogSection id="latest-guides" heading="Latest guides" intro={<>
<p>Three guides covering the questions customers ask us before a move: what to do and when, what your building will want from you, and how to prepare an apartment.</p>
</>}>
<BlogCard
image={<SiteImage file="movers-in-dubai-noble-movers-and-packers.webp" alt="Best Movers in Dubai - Noble Movers and Packers truck outside the house ready for furniture transport" ratio="4/3" sizes="(min-width: 1280px) 360px, (min-width: 640px) 44vw, 90vw" />}
category="Moving Guides" date="December 10, 2026" dateTime="2026-12-10" author="Noble Movers and Packers"
title="Dubai Moving Checklist: What to Do, and When" href="/blog/dubai-moving-checklist" linkLabel="Read the Dubai Moving Checklist">
<p>From booking movers and packing belongings to preparing the new property, our Dubai moving checklist covers the key tasks to organise before, during and after your move.</p>
</BlogCard>
<BlogCard
image={<SiteImage file="noble-movers-and-packers-in-dubai-truck.webp" alt="Noble Movers and Packers pink truck and crew loading a sofa in Dubai" ratio="4/3" sizes="(min-width: 1280px) 360px, (min-width: 640px) 44vw, 90vw" />}
category="Moving Guides" date="December 6, 2026" dateTime="2026-12-06" author="Noble Movers and Packers"
title="Building NOC and Moving Permit Guide for Dubai" href="/blog/building-noc-and-moving-permit-guide" linkLabel="Learn About NOCs and Moving Permits">
<p>Some Dubai buildings require advance approval before movers can enter or use service lifts. This guide explains what to check with building management and when to arrange access.</p>
</BlogCard>
<BlogCard
image={<SiteImage file="apartment-movers-in-dubai-noble-movers-and-packers.webp" alt="Noble Movers and Packers apartment movers taking furniture through a Dubai tower lobby to the service lift" ratio="4/3" sizes="(min-width: 1280px) 360px, (min-width: 640px) 44vw, 90vw" />}
category="Moving Guides" date="December 2, 2026" dateTime="2026-12-02" author="Noble Movers and Packers"
title="How to Prepare for an Apartment Move in Dubai" href="/blog/how-to-prepare-for-an-apartment-move" linkLabel="View the Apartment Moving Checklist">
<p>Apartment moves involve lift reservations, building access and tighter loading arrangements. Here is how to prepare the property and your belongings before the moving team arrives.</p>
</BlogCard>
</BlogSection>
    </>
  );
}
