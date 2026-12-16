import Link from "next/link";

/**
 * The site's link lists, written out once each and reused by the header
 * dropdowns, the mobile menu and the footer. Each renders plain <li> items;
 * the caller puts them in a <ul> and sets the link style.
 */
type LinksProps = { linkClassName?: string };

export function ServiceLinks({ linkClassName }: LinksProps) {
  return (
    <>
      <li>
        <Link href="/local-movers-in-dubai" className={linkClassName}>
          Local Movers
        </Link>
      </li>
      <li>
        <Link href="/house-movers-in-dubai" className={linkClassName}>
          House Movers
        </Link>
      </li>
      <li>
        <Link href="/villa-movers-in-dubai" className={linkClassName}>
          Villa Movers
        </Link>
      </li>
      <li>
        <Link href="/apartment-movers-in-dubai" className={linkClassName}>
          Apartment Movers
        </Link>
      </li>
      <li>
        <Link href="/furniture-movers-in-dubai" className={linkClassName}>
          Furniture Movers
        </Link>
      </li>
      <li>
        <Link href="/office-movers-in-dubai" className={linkClassName}>
          Office Movers
        </Link>
      </li>
      <li>
        <Link href="/affordable-movers-in-dubai" className={linkClassName}>
          Affordable Movers
        </Link>
      </li>
    </>
  );
}

export function EmirateLinks({ linkClassName }: LinksProps) {
  return (
    <>
      <li>
        <Link href="/movers-in-sharjah" className={linkClassName}>
          Movers in Sharjah
        </Link>
      </li>
      <li>
        <Link href="/movers-in-ajman" className={linkClassName}>
          Movers in Ajman
        </Link>
      </li>
      <li>
        <Link href="/movers-and-packers-in-abu-dhabi" className={linkClassName}>
          Movers in Abu Dhabi
        </Link>
      </li>
      <li>
        <Link href="/movers-in-ras-al-khaimah" className={linkClassName}>
          Movers in Ras Al Khaimah
        </Link>
      </li>
      <li>
        <Link href="/movers-in-al-ain" className={linkClassName}>
          Movers in Al Ain
        </Link>
      </li>
      <li>
        <Link href="/movers-in-fujairah" className={linkClassName}>
          Movers in Fujairah
        </Link>
      </li>
      <li>
        <Link href="/movers-in-umm-al-quwain" className={linkClassName}>
          Movers in Umm Al Quwain
        </Link>
      </li>
    </>
  );
}

export function DubaiAreaLinks({
  linkClassName,
  allAreasLabel = "All Areas We Serve",
}: LinksProps & { allAreasLabel?: string }) {
  return (
    <>
      <li>
        <Link href="/movers-and-packers-in-dubai-marina" className={linkClassName}>
          Dubai Marina
        </Link>
      </li>
      <li>
        <Link href="/movers-and-packers-in-business-bay" className={linkClassName}>
          Business Bay
        </Link>
      </li>
      <li>
        <Link href="/movers-and-packers-in-jvc" className={linkClassName}>
          JVC
        </Link>
      </li>
      <li>
        <Link href="/movers-and-packers-in-mirdif" className={linkClassName}>
          Mirdif
        </Link>
      </li>
      <li>
        <Link
          href="/movers-and-packers-in-dubai-hills-estate"
          className={linkClassName}
        >
          Dubai Hills Estate
        </Link>
      </li>
      <li>
        <Link
          href="/movers-and-packers-in-downtown-dubai"
          className={linkClassName}
        >
          Downtown Dubai
        </Link>
      </li>
      <li>
        <Link
          href="/movers-and-packers-in-arabian-ranches"
          className={linkClassName}
        >
          Arabian Ranches
        </Link>
      </li>
      <li>
        <Link href="/movers-and-packers-in-al-barsha" className={linkClassName}>
          Al Barsha
        </Link>
      </li>
      <li>
        <Link href="/movers-and-packers-in-jumeirah" className={linkClassName}>
          Jumeirah
        </Link>
      </li>
      <li>
        <Link href="/movers-and-packers-in-deira" className={linkClassName}>
          Deira
        </Link>
      </li>
      <li>
        <Link href="/movers-and-packers-in-al-quoz" className={linkClassName}>
          Al Quoz
        </Link>
      </li>
      <li>
        <Link href="/areas-we-serve" className={linkClassName}>
          {allAreasLabel}
        </Link>
      </li>
    </>
  );
}

export function ResourceLinks({ linkClassName }: LinksProps) {
  return (
    <>
      <li>
        <Link href="/about-us" className={linkClassName}>
          About Us
        </Link>
      </li>
      <li>
        <Link href="/contact-us" className={linkClassName}>
          Contact Us
        </Link>
      </li>
      <li>
        <Link href="/blog" className={linkClassName}>
          Blogs
        </Link>
      </li>
      <li>
        <Link href="/faqs" className={linkClassName}>
          FAQs
        </Link>
      </li>
      <li>
        <Link href="/privacy-policy" className={linkClassName}>
          Privacy Policy
        </Link>
      </li>
      <li>
        <Link href="/terms-and-conditions" className={linkClassName}>
          Terms &amp; Conditions
        </Link>
      </li>
    </>
  );
}
