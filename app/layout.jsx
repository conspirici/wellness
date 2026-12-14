import Script from 'next/script';

// Taste deal (plan line 2): service · hero split · palette plaster-rose (a warm plaster ground and a deep
// rose accent: the colours of a treatment room's walls and linen) · type Schibsted Grotesk · nav-mega ·
// footer-columns (footer-visit redealt: no address yet) · close-type · rhythm surface-pairs · buttons solid ·
// mark dots · moment word-highlight (home, #approach).
export const metadata = {
  metadataBase: new URL('https://wellness.example'),
  icons: { icon: { url: '/favicon.svg', type: 'image/svg+xml' } },
};
export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#f6f0eb' };

const palette = `:root {
  --p-bg: #f6f0eb; --p-surface: #ebe0d9; --p-ink: #2c2325; --p-muted: #6a5d5e;
  --p-accent: #9a3c4c; --p-accent-ink: #ffffff; --p-action: #9a3c4c; --p-action-ink: #ffffff;
  --p-inv-bg: #2c2325; --p-inv-surface: #382f31; --p-inv-ink: #f6f0eb; --p-inv-muted: #a39b99;
  --p-inv-accent: #f6f0eb; --p-inv-accent-ink: #2c2325; --p-inv-action: #f6f0eb; --p-inv-action-ink: #2c2325;
  --font-display: "Schibsted Grotesk", system-ui, sans-serif;
  --font-text: "Schibsted Grotesk", system-ui, sans-serif;
  --display-weight: 400;
  --display-tracking: -0.035em;
  --display-tracking-xl: -0.042em;
  --ly-scale: 0.98;
}`;

// The kit hides the hero's words until motion.js runs; the 700ms mark shows them if it is late.
const guards = "document.documentElement.classList.add('m-enter','mo-js');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)";

export default function RootLayout({ children }) {
  return (
    // The kit's guard script adds classes to <html> before React hydrates.
    <html lang="en" data-type="service" data-radius="soft" data-buttons="solid" data-motion="" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400..700&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="/assets/system.css" />
        <link rel="stylesheet" href="/assets/ui/cards.css" />
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <link rel="stylesheet" href="/assets/layout/layout.css" />
        <link rel="stylesheet" href="/assets/icons/icon.css" />
        <link rel="stylesheet" href="/assets/moments/word-highlight/moment.css" />
        <style dangerouslySetInnerHTML={{ __html: palette }} />
        <script dangerouslySetInnerHTML={{ __html: guards }} />
        <meta name="site-kind" content="other" />
        <meta name="page-type" content="service" />
      </head>
      <body>
        {children}
        {/* The kit's own scripts, after hydration so React never fights their DOM changes. */}
        <Script type="module" src="/assets/system.js" strategy="afterInteractive" />
        <Script type="module" src="/assets/motion/motion.js" strategy="afterInteractive" />
        <Script type="module" src="/assets/layout/layout.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
