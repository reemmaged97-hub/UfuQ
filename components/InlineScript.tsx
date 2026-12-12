'use client';

/**
 * Inline script that runs while the HTML is parsed (before first paint).
 * React warns in development when a client render produces an executable <script>,
 * so it is `text/javascript` in the server HTML and inert `text/plain` on the client.
 * See node_modules/next/dist/docs/app/guides/preventing-flash-before-hydration.md.
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
