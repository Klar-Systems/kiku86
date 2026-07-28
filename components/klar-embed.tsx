"use client"

import Script from "next/script"

/**
 * The Klar ordering + booking drop-in.
 *
 * `public/klar-embed.js` is a copy of `packages/pipeline/embeds/klar-embed.js`
 * in the klar-console monorepo — do not hand-edit it here; refresh the copy.
 * The recipe is `docs/execution/klar-embed-recipe.md`.
 *
 * Ordering and booking are keyed on DIFFERENT slugs. Ordering uses the
 * console's `clients.slug`; booking uses booking's `restaurants.slug`. Kiku's
 * booking tenant is "kiku"; ordering is not provisioned yet, so the ordering
 * panel shows its unavailable copy until it is.
 */
export function KlarEmbed({
  orderSlug,
  bookSlug,
  surfaces = "order book",
  phone,
  locale = "en",
}: {
  orderSlug: string
  bookSlug: string
  surfaces?: string
  phone?: string
  locale?: "fi" | "en"
}) {
  return (
    <>
      <div
        data-klar-order-slug={orderSlug}
        data-klar-book-slug={bookSlug}
        data-klar-surfaces={surfaces}
        data-klar-phone={phone}
        data-klar-locale={locale}
      />
      <Script src="/klar-embed.js" strategy="afterInteractive" />
    </>
  )
}
