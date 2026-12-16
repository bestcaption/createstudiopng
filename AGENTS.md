# Project rules

- Site sections live in `src/components/site/`, one component per section, composed in `src/routes/index.tsx`. Why: the landing page is one route; sections stay swappable.
- Content the studio has not provided yet is rendered with `<Pending>` (`src/components/site/Pending.tsx`), never with invented copy, figures or testimonials. Why: the owner fills these in and must be able to spot them.
- The contact form's rules live in `src/lib/contact.ts` (shared zod schema); `src/lib/contact.functions.ts` stores each submission in `contact_submissions` and then calls `notifyOwner`. Why: browser and server validate identically and no lead is lost if the email fails.
- Nav and Footer are shared with the legal pages, so their section links use `<Link to="/" hash="...">`, not bare `#hash` anchors.
- Tests live in `src/test/` and run with `bunx vitest run`.
- Testimonials come only from the studio's Google listing: `Reviews.tsx` links to it until the Google Maps connection is linked; `google_reviews_cache` is reserved for caching those reviews server-side. Why: no invented testimonials, and Places calls must not run on every page view.
- Case-study logos use CDN asset pointers in `Cases.tsx` with reserved image space and lazy loading; client logos do not replace Creatê's favicon. Why: customer branding belongs to its case, not to the studio's site identity.
