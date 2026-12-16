// @refresh reload
import { createHandler, StartServer } from "@solidjs/start/server";

export default createHandler(() => (
  <StartServer
    document={({ assets, children, scripts }) => (
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
          <link rel="alternate icon" href="/favicon.ico" />
          <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
          <link rel="manifest" href="/site.webmanifest" />
          <meta name="theme-color" content="#0b0e14" />
          <meta name="color-scheme" content="dark" />
          <meta name="author" content="dayvster" />
          <meta name="google-site-verification" content="tuUedJ_Dg1sZEGxFUSJn_6qoAQHTjF_atXyEMm_MlCE" />
          <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
          <meta property="og:site_name" content="Zenkai" />
          <meta property="og:locale" content="en_US" />
          <meta property="og:image" content="https://zenkai-launcher.netlify.app/og-image.png" />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta property="og:image:type" content="image/png" />
          <meta property="og:image:alt" content="Zenkai, a fast app launcher and window switcher for Linux, Windows and macOS" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:image" content="https://zenkai-launcher.netlify.app/og-image.png" />
          <meta name="twitter:image:alt" content="Zenkai, a fast app launcher and window switcher for Linux, Windows and macOS" />
          {assets}
        </head>
        <body>
          <div id="app">{children}</div>
          {scripts}
        </body>
      </html>
    )}
  />
));
