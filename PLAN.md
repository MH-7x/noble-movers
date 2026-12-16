# Noble Movers and Packers website: Stage 1 plan

Status: **plan only. No site code has been written.** `noble-website/` is a clean copy of `website/` (without `.env`, `.next`, `node_modules`, `tsconfig.tsbuildinfo`), `pnpm install` has run, and `.env.example` exists (names only). `website/` is untouched.

Everything below comes from reading: the whole SHOO code base (layout, header, nav, footer, buttons, quote flow, section components, a service page, a location page, the home page, company pages, blog), `00-root.md`, `images-needed.md`, all 36 page files (headings, images, tables, markers), `branding.png`, the three fonts (metrics and glyph coverage measured), and the Next 16.4.5 docs in `node_modules/next/dist/docs/`.

---

## 1. Skills invoked and the design direction taken

| Skill | Used for |
| --- | --- |
| `frontend-design` | Direction, anti-"AI look" checklist (below). |
| `modern-web-guidance` | Guides retrieved: `navbar`, `navigation-drawer`, `responsive-table`, `visually-stable-font-fallbacks`, `precise-text-alignment`. Drove the nav, table, font-metric and text-centring decisions. (The CLI reports its own SKILL.md is out of date; it still returned guides.) |
| `seo-local` | Service-area business rules: no fake address, no doorway pages, one entity, NAP identical everywhere. |
| `seo-schema` | Schema must match visible text; no invented ratings; JSON-LD only what the page shows. |

Not used: the SEO suite's "write a `.md` deliverable for every step" contract. It asks for extra documents you did not request. All other web-design / SEO skills I have were considered; none besides the above add anything for this build.

**Direction.** Your brief pins the look (SHOO layout + Noble brand), so the skill's "take aesthetic risk" advice is overridden, but its checklist still applies:

- The memorable thing is one thing: **heavy Mont headlines with a pink key phrase**, next to **real photos of a pink truck and crew** (the photos carry the identity, not decoration).
- Everything else stays quiet: white, `#F6F6F6` and charcoal bands, pill buttons, no gradients, no glass, no new icons, no entrance animations.
- Avoid the generator tells: no ALL-CAPS labels (SHOO's footer heading, 404 label and price-table header use `uppercase`; I will drop them, see section 7), no "01 / 02" markers except the genuine 6-step process, no accenting a single random word (the pink phrase is a real phrase, only where SHOO had a highlight, plus each H1, see section 7), no identical-card-kit sections that are not already in the content.
- Copy is the markdown, untouched. Where the design needs a word (button label, form error), it is plain and says exactly what happens.

---

## 2. What is in the SHOO code

### Routes (SHOO)

`/`, `/about-us`, `/contact-us`, `/faqs`, `/privacy-policy`, `/terms-and-conditions`, 8 service pages (incl. storage), 7 emirate pages, `/blog`, `/blog/[slug]` (3 posts from `lib/blog-posts.tsx`), plus `not-found.tsx`, `error.tsx`, `sitemap.ts`, `robots.ts`. Header and footer live in `app/template.tsx`.

### Reusable pieces and which Noble page uses which

| SHOO piece | What it is | Noble use |
| --- | --- | --- |
| `layout/header` + `desktop-nav` + `mobile-menu` | Sticky top bar (scroll-state CSS), CSS-only dropdowns, native-popover menu with `<details>` groups | All pages. Gains a Dubai Areas group. |
| `layout/footer` | Yellow CTA band + truck image, brand column, 3 link columns | All pages. Gains a Dubai Areas column. |
| `trust/trust-bar-marquee` | CSS marquee of 6 trust items | Home + 7 service pages (the 6 stat bullets in the markdown). |
| `quote/quote-v2` | Split band (dark intro + form) | Home, 7 service pages (the "Get a Free ... Quote" section). |
| `service/blocks` (`Band`, `SplitRow`, `Card`, `IconRow`, `AccentBlock`, `CtaBar`, `DataTable`, `PriceRow`) | Service-page section kit | 7 service pages, about, area pages (as the closest pattern). |
| `sections/location-sections` (`LocationHero`, `ProseSection`, `FlatSection`, `CardsSection`, `SplitSection`, `FeatureGrid`, `FinalCta`) | Location-page kit | 7 emirate pages, areas hub, 11 area pages. |
| `process/process-route` | 6-step route | Home, service pages ("6-step" sections). |
| `pricing/pricing-list` | Dark price table | Home, service and emirate pages (the price table). |
| `faq/faq-accordion` | Native `<details>` accordion | All pages with FAQs, `/faqs` (4 groups). |
| `ReviewsSection` + `GoogleReviewCard` | CSS autoplay slider | Pages whose markdown has `[REVIEWS PLACEHOLDER]` (home, 7 services; emirates 10 to 15). |
| `content-grid`, `why-split`, `image-text-overlap`, `services-section`, `included-illustrated`, `contact-section`, `blog-cards` | Home-page sections | Home (and about for some). |
| `ui/button`, `json-ld` | Buttons, JSON-LD | Everywhere. |

### Things in the SHOO code that break your rules (all removed or rewritten)

- 3 files with `"use client"`: `nav-link.tsx`, `quote-form.tsx`, `error.tsx`.
- Content as arrays/objects: `app/page.tsx` (`services`, `whyChooseUs`, `faqItems`...), every service/emirate page, `lib/navigation.ts`, `lib/reviews.ts`, `lib/blog-posts.tsx`, `lib/blog.ts`, `lib/constants.ts` (`SERVICE_OFFERS`, `SERVICE_LOCATIONS`), `lib/faq-schema.ts`, `lib/schema.ts`, `trust-items.tsx`, `buildMetadata()`.
- SHOO leftovers: `lib/site.ts`, `lib/constants.ts`, `quote-action.ts` email template (yellow, SHOO domain), `ReviewsSection` copy, `footer.tsx` copy, `blog-parts.tsx` (a person's name in a comment), `included-content.tsx`, `trust-bar-marquee.tsx` aria label, `sitemap.ts`, 404 page, the GTM ID `GTM-5CWSDQG2`, ~50 images, `app/favicon.ico`, `public/icons/*`, `logo-sqaure.png`, and the yellow tint inside `movers-and-packers-background.svg` (`#fdc123`, `#e9b652`; I will recolour it to the Noble palette).
- A contradiction to settle at build time: `template.tsx` comments claim the mobile menu closes because the template remounts, yet `nav-link.tsx` exists precisely because the popover stayed open. I will test this on a 390px viewport (section 5).

---

## 3. Page-by-page map

Routes follow `00-root.md` section 11. "S4" = section 4 (page content) of the markdown. All page content is typed into the page's `.tsx`; nothing reads the markdown.

### Shared per-page rules

- `metadata` export typed out in full per page (title, description, canonical, full `openGraph`, full `twitter`), because a page's `openGraph` replaces the layout's rather than merging. Robots/`theme-color`/`og:locale`/`article:publisher` set once in the layout.
- JSON-LD from section 3 of each file typed as a literal object, rendered with `JsonLd`. Site-wide graph from `00-root.md` section 5 sits in the layout and replaces `rootSchema()`.
- Section 5 "Suggested additional links" are added where the file says (home: 11 area links + "See all areas we serve"; blog posts and area pages: NOC guide link in the permit section, and so on).
- Image alt text: **the alt written at the placement in S4**, which in a few places differs from the generic alt in `images-needed.md` (for example the home "Moving Across the UAE" image). I read S4 as the instruction.

### Core pages

| File | Route | Based on (SHOO) | Sections, in S4 order | Images (ratio) | New components |
| --- | --- | --- | --- | --- | --- |
| 01-home | `/` | `app/page.tsx` | Hero (H1, copy, 2 buttons) + trust bar (6) + hero image; Trusted Movers (image + text); Request a Quote (QuoteV2); Complete Moving Services (6 service blocks, no storage); What Is Included (5 H3); Why Choose (8 H3); Moving in Dubai Requires... (4 H3); **Extra Services (6 bullets, new)**; 6-Step Process; Estimated Prices (table); How to Choose (7 H3 + image); Movers Across Dubai (4 H3 + area links, image); Moving Across the UAE (7 links, image); Reviews; 12 FAQs; Final CTA; 3 blog cards | 16:9 hero + 16:9 later; six 4:3 service images; 4:3 x3 (`movers-in-dubai`) | Extra-services list uses SHOO `IncludedIllustrated`/Card pattern (no new design) |
| 02-about-us | `/about-us` | `(company)/about-us` | Story; Numbers; Mission/Vision/Values; People; What makes us different; Services; Serving UAE; FAQ; CTA | 3 x 4:3 | none |
| 21-faqs | `/faqs` | `(company)/faqs` | 4 FAQ groups (18 questions) | none | none |
| 22-contact-us | `/contact-us` | `(company)/contact-us` | Get in touch; Quote form ("Request My Free Quote"); What happens next; Coverage; FAQ; CTA | none | none |
| 23-privacy-policy | `/privacy-policy` | `(company)/privacy-policy` | 4 numbered sections | none | none |
| 24-terms-and-conditions | `/terms-and-conditions` | `(company)/terms-and-conditions` | 4 numbered sections | none | none |
| (new) | `/thank-you`, `/quote-error` | new, minimal, `noindex` | Confirmation / error + WhatsApp fallback | none | none |

### Service pages (all follow `local-movers-in-dubai` structure: hero, trust marquee, QuoteV2, then Bands)

| File | Route | H2s | Tables | Images | Notes |
| --- | --- | --- | --- | --- | --- |
| 03 | `/local-movers-in-dubai` | 15 (quote, services, trucks, same-day, included, process, building access, cost, **handyman/AC (new)**, why, areas, prepare, reviews, FAQ, CTA) | 2 | 9 x 4:3 | |
| 04 | `/house-movers-in-dubai` | 14 | 2 | 6 x 4:3 | |
| 05 | `/villa-movers-in-dubai` | 14 (+ handyman) | 2 | 8 x 4:3 | |
| 06 | `/apartment-movers-in-dubai` | 12 (+ handyman) | 2 | 4 x 4:3 | |
| 07 | `/furniture-movers-in-dubai` | 13 | 2 | 5 x 4:3 | |
| 08 | `/office-movers-in-dubai` | 11 | 1 | 3 x 4:3 | "Free Office Moving Survey" form |
| 09 | `/affordable-movers-in-dubai` | 13 | 5 | 5 x 4:3 | most tables of any service page |

### Emirate pages (based on `(locations)/movers-in-sharjah` and its section kit)

| File | Route | H2s | Tables | Images | Reviews |
| --- | --- | --- | --- | --- | --- |
| 10 | `/movers-in-sharjah` | 13 | 1 | 9 x 4:3 | yes |
| 11 | `/movers-in-ajman` | 13 | 2 | 8 x 4:3 | yes |
| 12 | `/movers-and-packers-in-abu-dhabi` | 11 | 1 | 10 x 4:3 | yes |
| 13 | `/movers-in-ras-al-khaimah` | 11 | 1 | 9 x 4:3 | yes |
| 14 | `/movers-in-al-ain` | 14 | 2 | 8 x 4:3 | yes |
| 15 | `/movers-in-fujairah` | 11 | 1 | 9 x 4:3 | yes |
| 16 | `/movers-in-umm-al-quwain` | 9 (shorter page) | 1 | 7 x 4:3 | no reviews block in the file |

### Blog

| File | Route | Notes |
| --- | --- | --- |
| 17 | `/blog` | Based on `blog/page.tsx` + `BlogCards`: H1 "Dubai Moving Guides", 3 cards, each hand-written. |
| 18, 19, 20 | `/blog/dubai-moving-checklist`, `/blog/building-noc-and-moving-permit-guide`, `/blog/how-to-prepare-for-an-apartment-move` | One static page file each, using a children-based `BlogPostLayout` taken from SHOO `blog/[slug]`. `[slug]`, `lib/blog-posts.tsx` and `lib/blog.ts` are deleted. Post 19 has one table. 1 image each. `og:type` article. |

### Dubai areas (new route group `app/(dubai-areas)/`, built from the emirate page pattern)

| File | Route | H2s | Tables | Hero image |
| --- | --- | --- | --- | --- |
| 25 | `/areas-we-serve` (hub) | 6 (13 H3 area/topic blocks, price table, FAQ) | 1 | 4:3, after the CTA |
| 26 Dubai Marina | `/movers-and-packers-in-dubai-marina` | 12 | 1 | **3:2** |
| 27 Business Bay | `.../business-bay` | 13 | 1 | **3:2** |
| 28 JVC | `.../jvc` | 16 | 4 | **8:3 banner** |
| 29 Mirdif | `.../mirdif` | 17 | 5 | **1:1** |
| 30 Dubai Hills Estate | `.../dubai-hills-estate` | 17 | 5 | **none** (first image mid-page, 8:3) |
| 31 Downtown Dubai | `.../downtown-dubai` | 16 | 4 | **1:1** |
| 32 Arabian Ranches | `.../arabian-ranches` | 16 | 4 | **1:1** |
| 33 Al Barsha | `.../al-barsha` | 17 | 5 | **1:1** |
| 34 Jumeirah | `.../jumeirah` | 16 | 4 | **3:2** |
| 35 Deira | `.../deira` | 17 | 4 | **1:1** |
| 36 Al Quoz | `.../al-quoz` | 13 | 5 | **3:2** |

Area pages differ from emirate pages in four ways that need layout answers (all in section 7): question-style H2/H3 headings, a `> Note` callout under the H1 (10 of the 11 area pages; Dubai Marina has two; Mirdif and the hub have none), the call/WhatsApp/email CTA block **twice** (after the first main section and at the end; the hub has it once), and **no quote form and no reviews block** in any of the 12 files. The hero image comes in three shapes (3:2, 1:1, 8:3) and on Dubai Hills it is missing.

### Components to build or rewrite

`SiteImage` (replaces `MediaBox` + `ImagePlaceholder`), children-based `Faq`/`FaqItem`, `ReviewsSection` with `ReviewCard` placeholders, `ServiceLinks`, `EmirateLinks`, `DubaiAreaLinks`, `BlogPostLayout`, `BlogCard`, `Note` (callout), `AreaCta` (the repeated CTA block), a no-JS `QuoteForm` (server), and the quote email template. Nothing else new.

---

## 4. Brand implementation

### Tokens (`app/globals.css` `@theme`)

```css
--color-primary: #EE3972;        --color-primary-hover: #D42B65;   /* white on it 4.85:1 */
--color-primary-strong: #C9235A; /* extra: AA-safe pink for rare normal-size pink text, 5.4:1 on white */
--color-secondary: #2B2A2F;      --color-secondary-hover: #3B3A41;
--color-body: #5B5B5B;           /* 6.8:1 on white, 6.3:1 on #F6F6F6 */
--color-neutral: #F6F6F6;        --color-neutral-hover: #E8E8E8;
--color-white: #FFFFFF;
--color-dark: #2B2A2F;           --color-dark-hover: #3B3A41;     /* same as secondary, kept so existing classes work */
--color-whatsapp: #075E54;       --color-whatsapp-hover: #06473F; /* unchanged, white on it 7.7:1 */
--font-heading: var(--font-mont), 'Montserrat', system-ui, sans-serif;
--font-body: var(--font-myanmar), 'Inter', system-ui, sans-serif;
--radius-pill: 9999px;
```

`theme-color` is `#EE3972` (your value; `00-root.md` still says `#EE3F7A`, which I treat as superseded). Existing token names (`primary`, `secondary`, `body`, `neutral`, `dark`, `*-hover`) are kept so components keep working. `--font-sans` becomes an alias of `--font-body`.

### Fonts (`next/font/local`, no external requests, `font-src 'self'` already set)

- One `localFont` family **Mont** with two faces: `Mont-Bold.woff2` at 700 and `MontDemo-Heavy.woff2` at 900. H1/H2 use weight 900 (your "800 to 900" lands on the Heavy face, the nearest available), H3 to H6 use 700. Tight tracking on H1/H2 (`-0.02em`).
- One `localFont` family **Myanmar Text** at 400 for body. `font-synthesis-weight: none` on `body` so the browser never fakes bold.
- Google Sans Flex files deleted.

**Measured, not assumed** (fontkit on your files):

| Font | Units/em | hhea asc / desc / gap | x-height | Finding |
| --- | --- | --- | --- | --- |
| Myanmar Text | 2048 | 1.036 / 0.825 / 0 | 0.501 | Content area is 1.86em. With a normal `line-height` text sits about 0.15em (2.3px at 16px) **above** centre in buttons and chips. |
| Mont Bold | 1000 | 1.005 / 0.380 / 0.135 | 0.540 | Fine with an explicit line-height. |
| Mont Demo Heavy | 1000 | 0.725 / 0.175 / **0.378** | 0.540 | Large built-in line gap. |

Fix through `declarations` on the faces: Myanmar `ascent-override: 85%; descent-override: 35%; line-gap-override: 0%` (puts the x-height centre on the line-box centre); Mont Heavy `line-gap-override: 0%`. These are starting values. I will check them in screenshots at 360 and 390px and tune. `adjustFontFallback` stays on so the swap does not shift layout.

**`<strong>` in body copy (my decision, change it if you disagree):** use **Mont Bold** at 700 (a real face), sized `0.95em` so it does not look larger than Myanmar's x-height. Fallback if it looks mismatched in review: keep regular weight and use charcoal colour for emphasis. The markdown uses bold mainly for the trust-stat numbers, the phone numbers and the CTA lead-ins.

**Three findings you should know:**

1. **The ★ in "4.9★" (used all over the content) is missing from all three fonts**, so it renders from the user's system font. I will put a symbol-font fallback stack on it (Segoe UI Symbol, Apple Symbols, Noto Sans Symbols 2) so it looks consistent. The text stays exactly as written.
2. **The Heavy file is named `MontDemo-Heavy`.** Demo cuts of commercial fonts are often licensed for evaluation only and carry a reduced character set (this one has 577 glyphs). Please confirm you hold a web licence for production.
3. The Arabic brand name appears only in the hidden schema, never in visible copy, so no Arabic font is needed.

### Buttons (`components/ui/button.tsx`, API unchanged)

All variants: `rounded-full`, `px-8` (32px) at `md/lg`, Title Case, **Mont Bold**, `min-h-11` (44px) on every size.

| Variant | Look | Used for |
| --- | --- | --- |
| `primary` | `#EE3972` bg, white, hover `#D42B65` | Get A Quote, main CTAs |
| `secondary` and `dark` (both map to Secondary Dark) | `#2B2A2F` bg, white, hover `#3B3A41` | Header Call button, alternative CTAs |
| `neutral` | `#F6F6F6` bg, charcoal | Low emphasis |
| `outline` | white/transparent, pink text, `1.5px` pink border | Next to a solid button |
| `whatsapp` | unchanged green | Header, mobile menu, WhatsApp CTAs |

**Contrast rules I will enforce in code:**

| Pair | Ratio | Rule |
| --- | --- | --- |
| White on `#EE3972` | 3.84 | Passes AA only as **large text**. So every `primary` and `outline` button label is Mont Bold at **1.1667rem (18.67px) or bigger** (the WCAG "large bold" size). The `xs`/`sm` sizes are not allowed on pink variants (TypeScript union), they exist only for dark/WhatsApp header buttons. |
| Pink text on white / `#F6F6F6` / charcoal | 3.84 / 3.56 / 3.70 | Large text only (headings, prices at 20px+ bold). Never pink at body size. |
| Inline links | n/a | Charcoal, semibold, pink underline (SHOO's `.link`). Hover tint changes from solid brand fill to `primary/15`, because charcoal on solid pink is only 3.7:1. |
| Charcoal / white pairs | 13 to 14 | Free to use at any size. |

**Desktop nav bar: charcoal with white text** (14.2:1), pink underline on hover/focus (3.7:1, fine for a non-text indicator), white dropdown panels. The pink-bar option would need every nav label at 18.67px bold, which crowds 6 items and a 12-link dropdown. Pink stays on buttons and headings.

**Logo:** `logo.svg` and `logo-white.svg` copied to `public/images/noble-movers-and-packers-logo.svg` and `...-logo-white.svg`; `layout/logo.tsx` updated (alt "Noble Movers and Packers – home", links to `/`). `logo.png` becomes `noble-movers-and-packers-logo-square.png` as the interim schema logo. **`logo.png` is 1680 x 436 (wide), not the 512 x 512 square that the root schema says**, so I will declare the real size in the schema until a square file exists (open question 3).

---

## 5. Server-only: removing every `"use client"`

| File | Today | Plan |
| --- | --- | --- |
| `layout/nav-link.tsx` | `usePathname` for `aria-current`, `onClick` closes the popover | Plain server wrapper over `next/link` (external/mailto stay `<a>`). **Two real trade-offs:** (1) no `aria-current="page"` and no active styling, because a shared header cannot know the route without client code or per-request headers (the latter would make every page dynamic). (2) If the mobile menu stays open after tapping a link (the SHOO comment says it did), the mobile menu links become plain `<a>` so the browser does a full page load that closes it. I test this at 390px before choosing. |
| `quote/quote-form.tsx` | `useActionState`, `useEffect`, `useRef`, inline messages | Server component `<form action={submitQuote}>`, works with JavaScript disabled. See flow below. |
| `app/error.tsx` | Error boundary | **Deleted.** I checked `error.md` and `catchError.md` in the Next 16.4.5 docs: both require a Client Component. There is no server-only option, so Next's default error page applies. `not-found.tsx` stays (server) and is re-done for Noble. |

### Quote form flow

1. `<form action={submitQuote}>`; `submitQuote(formData)` in `lib/quote-action.ts` (`"use server"`, only exports the async function).
2. Native validation first: `required` on Name, Phone, Moving Type; `type="tel"` with a `pattern` that mirrors the server's phone rule; `maxlength` on every text field; no `min` on the date.
3. Fields exactly as `00-root.md` section 9: Company (optional), Name, Phone No, Moving Type (Local, House, Apartment, Villa, Office, Furniture, Inter-emirate), Moving Date (optional), Moving Details (optional). Button "Get A Quote" (home/service/emirate) or "Request My Free Quote" (contact). Line under it: "For quick quotes, contact us directly on WhatsApp."
4. Server re-validates everything (name, UAE phone normalised to `+971...`, type in the allowed list, date not in the past in Asia/Dubai, lengths), then sends the email with Resend (env vars only; recipient fixed to `noblemoversandpackers@gmail.com`; email template recoloured and rewritten for Noble).
5. Success: `redirect("/thank-you")` (`noindex`, shows the phone and WhatsApp). Failure (validation or delivery): `redirect("/quote-error")` (`noindex`, says the request was not sent, shows Call and WhatsApp buttons). The lead is still logged server-side as in SHOO so it is never lost silently.
6. Spam: a hidden honeypot named `website` (SHOO reused the name `company`, which here is a real visible field). The markdown's "Company" row is rendered as the real optional field.
7. `lib/quote-types.ts` is deleted.

Because validation errors would need a client to show inline, the native pattern and server rules are kept identical so a no-JS visitor almost never reaches the error page. Field-level server messages are dropped on purpose (open question 6).

Only third-party client code allowed in the final tree: whatever `@next/third-parties` ships. The GTM script renders only when `GTM_ID` is set and `NODE_ENV` is production; the SHOO ID is removed.

---

## 6. Image component and slots

### `components/ui/site-image.tsx` (server component)

```
<SiteImage file="local-movers-in-dubai-noble-movers-and-packers.webp"
           alt="..." ratio="4/3" sizes="..." eager />
```

- Checks `fs.existsSync(public/images/<file>)` on the server. Sync I/O is a "predictable value" in the Next 16 caching docs, so it is resolved at build time and the static page shows the real image after the next build. No code change when you drop files in.
- **Found:** renders `next/image` with `fill`, `object-cover`, correct `sizes`, inside a box with the ratio. `eager` gives `loading="eager"` and `fetchPriority="high"`; everything else is lazy.
- **Missing:** plain box with the same ratio, `data-alt`/`data-ratio`, small text with the file name and the ratio. `aria-hidden` so screen readers skip it.
- Ratio classes (full literal names for Tailwind): `16/9`, `4/3`, `3/2`, `8/3`, `1/1`. The 1.91:1 OG crops are only ever referenced in metadata, never rendered.
- `MediaBox`, `ImagePlaceholder` deleted once nothing uses them.
- Sitemap `images` entries and favicon/icon links also check the file exists, so the site never advertises a URL that 404s.

### Image slots per page

The full list is `images-needed.md` section 4 (86 content images + 9 brand/UI files). Per-page slot order is the order of the `![]()` lines in S4 and is already tabulated in section 3 above (counts and ratios). Slots where the ratio differs from what SHOO used there (I will itemise exact slots in each page's review): service `Card` media (SHOO 3:2, Noble 4:3), the home trusted-movers image (SHOO width x height 1200 x 675, same 16:9, kept), `ImageTextOverlap` on home (SHOO square, Noble 16:9 and 4:3), area-page heroes (3:2, 1:1 or 8:3 instead of one fixed ratio), and every 8:3 banner (SHOO had no 8:3 slot).

### Brand/UI files and the name mismatches

`00-root.md` and `images-needed.md` disagree on three names. **Default: follow `images-needed.md`**, as you suggested:

| Thing | `00-root.md` | `images-needed.md` (my default) |
| --- | --- | --- |
| Footer truck | `noble-movers-and-packers-truck-cutout.webp` | `noble-truck-cutout.webp` |
| SVG icon | `noble-movers-and-packers-icon.svg` | `favicon.svg` (+ `favicon.ico`) |
| Apple icon | `noble-movers-and-packers-apple-touch-icon.png` | `apple-touch-icon.png` |

You did not supply any favicon, apple icon, truck cutout, or 512px icon. Until they exist: no icon tags are emitted (no SHOO fallback), the footer shows the truck as a placeholder box, and the schema logo uses `logo.png` as described.

---

## 7. Every design change beyond re-branding

| # | Change | Reason |
| --- | --- | --- |
| 1 | Buttons: pill radius, Mont Bold labels, 44px min height on all sizes, pink variants only at 18.67px+ | Brand guide, contrast, touch targets |
| 2 | Desktop nav bar charcoal instead of yellow, pink underline | Contrast (see section 4) |
| 3 | Yellow highlighter becomes pink text. I also set the pink phrase on **every H1** (second half or key phrase, chosen per page and listed in the first-page review) | Brand guide shows it on headings; SHOO had it only on the home H1. Say if you want it only where SHOO had it |
| 4 | Footer: CTA band becomes neutral `#F6F6F6` (not pink) with charcoal heading, pink Get A Quote button | The truck is pink; on a pink band it would vanish. Also removes `uppercase` on the heading |
| 5 | Footer: a fifth link column (Dubai Areas, 12 links), plus phone, hours, payment lines and the "Licensed by Dubai Municipality" line from `00-root.md` | Content requires them |
| 6 | Top bar adds "Open 24 hours" next to "Connect On Social" | `00-root.md` section 6 |
| 7 | Desktop Dubai Areas dropdown is a 2-column panel; mobile groups use `<details name="...">` so only one is open at a time | 12 links must not make a tall panel or an endless menu |
| 8 | Trust marquee: charcoal strip, white text, pink star icon (instead of a yellow strip) | White or charcoal on pink fails at 14 to 15px |
| 9 | `CtaBar`, price tables' prices, process-step number badges, `IconChip`: re-coloured so no normal-size text sits on pink (charcoal/white-on-charcoal; prices pink at 20px+ bold on charcoal) | Contrast |
| 10 | Skip-to-content link: charcoal with white text (was yellow/black) | Contrast |
| 11 | Hero variants for area pages: text + image beside, **banner under the text** for the 8:3 JVC hero, **text-only** hero for Dubai Hills (no hero image in the file) | Content shapes the layout |
| 12 | Area pages use the existing section kit for question-style H2/H3 groups; the `> Note` callout uses the `AccentBlock` look (pink left rule); the repeated CTA block is a new `AreaCta`, a `CtaBar` with the three contact links | Closest existing pattern |
| 13 | Tables: `DataTable` scrolls horizontally inside its own box with the first column sticky, `tabindex=0` and a visible edge shadow so it is keyboard-scrollable; no cell dropped | Mobile overflow rule (`responsive-table` guide) |
| 14 | Reviews slider: same CSS slider, keyframes rebuilt for the number of placeholder cards. If it is 3 or fewer cards it simply shows them without autoplay | The invariant in `globals.css` ties keyframes to 11 reviews |
| 15 | Home gets the Extra Services block (6 bullets) | New content in the markdown, closest pattern is `IncludedIllustrated`-style list |
| 16 | 404 page rebuilt on the shared link components, no ALL-CAPS "Error 404" label | Noble nav/links, de-generic |
| 17 | `/thank-you` and `/quote-error` | Required by the no-JS form flow |

Anything not on this list stays as SHOO built it.

---

## 8. Mobile first

- Design and check at 360, 390, 768 and 1280.
- Sticky header keeps working (top bar 48px mobile, 84px desktop). Call and WhatsApp buttons become 44px tall; at 360px the two buttons share one row at 15px labels (they are dark/green, so size is not a contrast problem).
- Body 16px minimum; headings fluid; lines kept under about 75 characters by the existing `max-w-*` wrappers.
- Tables scroll in their own box (row 13 above).
- `sizes` on every image: 100vw below 768px, the column width above.
- Reduced-motion handling untouched.

**Proposal (not built without your approval): a fixed bottom Call | WhatsApp bar below `lg`.** Reason: the sticky header hides its contact row when you scroll down, so on a phone the buttons disappear mid-page. Pure CSS, fixed to the bottom with safe-area padding, two 44px+ buttons, hidden while the menu is open. Costs about 60px of screen height.

---

## 9. Open questions

1. **Image names:** OK to follow `images-needed.md` (`noble-truck-cutout.webp`, `favicon.svg`/`favicon.ico`, `apple-touch-icon.png`)? And please supply (or tell me to generate) the favicon, apple icon, 512 icon and square logo.
2. **GTM:** I will read `GTM_ID` from the environment and render nothing when empty. What is Noble's container ID?
3. **Schema logo:** `logo.png` is 1680 x 436. OK to declare the true size in the schema until you send a 512 x 512 square (the root JSON-LD currently claims 512 x 512)?
4. **Resend:** which sender address (`QUOTE_FROM`) on a verified domain, and a new API key? SHOO's key is not copied.
5. **Dubai area pages have no form** in any of the 12 files, only the CTA block twice. Build them exactly that way? (Default: yes.)
6. **Quote errors without JavaScript:** one generic `/quote-error` page instead of field-level messages. OK? (Default: yes.)
7. **Reviews:** the markdown lists 3 placeholder bullets but says "6 to 10 cards". How many marked placeholders do you want visible? (Default: 3, clearly labelled.)
8. **Bottom Call/WhatsApp bar:** yes or no?
9. **Nav bar:** charcoal (my pick) or pink with 18.67px bold white labels?
10. **Bold in body copy:** Mont Bold at 0.95em (my pick) or regular weight in charcoal?
11. **Pink on every H1** (my pick) or only where SHOO had the highlighter?
12. **Fonts:** confirm you hold a web licence for `MontDemo-Heavy`. And are you fine with the ★ falling back to a system symbol font (it is missing from all three)?
13. **No `aria-current`/active nav state and no styled error page** (both consequences of "no client code"). Accept?
14. **Stray "WhatsApp us" line** as the very last line of all 11 Dubai area files (26 to 36), after the last CTA (the hub does not have it). I plan to render it as a WhatsApp button with that exact text. Or leave it out?

---

## 10. Content issues I found and will leave as written (for the final report)

- Home blog-card dates (14, 10 and 6 November 2026) contradict the three blog files and `00-root.md` (10, 6 and 2 December 2026).
- Grammar slips: home FAQ "We are a fully licensed moving company and provides..." (also in the FAQ schema text); home reviews paragraph "We hold ... and has completed ...".
- `og:image` points at the full 16:9 / 4:3 / 3:2 images but declares 1200 x 630. Only the default OG file is a real 1.91:1 crop.
- `00-root.md` section 10 and `images-needed.md` still say Poppins and `#EE3F7A`; the website uses Mont/Myanmar Text and `#EE3972` (truck/uniform briefs stay as is).
- The `Published on` / `Published by` text in the home blog cards has no space before the value in the markdown; it is a scrape artefact and I render it the SHOO way (visually hidden label plus a date).
- Blog post alt texts at the home page placements differ from `images-needed.md`; I use the S4 wording.
- The stray "WhatsApp us" last line in the 11 Dubai area files (question 14).

---

## 11. Build order

0. **Done:** copy, install, `.env.example`, this plan. **Waiting for your approval.**
1. **Brand foundation:** tokens, fonts (+ metric check), buttons, logo, `SiteImage`, link components, header, mobile menu, footer, `NavLink`, quote form + action + thank-you/quote-error, `lib/site.ts`/constants, root layout + site schema, delete SHOO images and favicon, recolour background SVG. Checkpoint: lint, build, mobile menu behaviour at 390px.
2. **Home.**
3. **One service page** (`local-movers-in-dubai`).
4. **One emirate page** (`movers-in-sharjah`).
5. **One Dubai area page** (`dubai-marina`), then the hero variants it needs.
6. **Screenshots for your review** (360, 390, 768, 1280) of home, service, emirate, area, plus the header, menu and footer. Stop.
7. After approval, in batches, each starting with one page of its kind shown to you: remaining 6 services; remaining 6 emirates; blog index + first post, then 2 posts; hub + remaining 10 area pages; about, contact, FAQs; privacy and terms; sitemap, robots, 404.
8. **Verification before any batch is called done** (all of your checks): `pnpm lint` and `pnpm build`; `grep "use client"`; SHOO-leftover search; no reads of `noble/` or any `.md` at runtime; heading-by-heading comparison of built HTML against S4 (script lives in a folder **outside** `noble-website/`, never imported, generates nothing); metadata and JSON-LD match; no horizontal overflow at 360/390/768/1280; placeholders show correct ratios and a dropped test image appears after a rebuild (then removed). Screenshots use headless Edge (Chrome is not installed here).
