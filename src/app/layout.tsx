import type { Metadata } from "next";
import "./globals.css";
import { basePath } from "@/lib/asset";

export const metadata: Metadata = {
  title: "NEXORA — Unified AI Infrastructure & Cloud Resource Platform",
  description:
    "Centralize AI API access, manage customer token quotas, monitor consumption analytics, and govern cloud infrastructure across frontier AI providers.",
  keywords: [
    "AI Infrastructure",
    "API Gateway",
    "Token Management",
    "LLM Proxy",
    "Cloud Resources",
    "Enterprise AI",
    "AI Analytics",
  ],
  icons: {
    icon: [
      { url: `${basePath}/favicon.ico?v=4` },
      { url: `${basePath}/favicon.png?v=4`, type: "image/png" },
      { url: `${basePath}/favicon.svg?v=4`, type: "image/svg+xml" },
    ],
    shortcut: `${basePath}/favicon.ico?v=4`,
    apple: `${basePath}/apple-icon.png?v=4`,
  },
  verification: {
    google: [
      "cEPtl2j7WYbzBj7oMv1go2-OYR_ZiLx6FwGCOs9j5OU",
      "zaiWXeXkzBhk1BPYNslIk_GwfLj4pXOGay9AwqVXvSU",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <link rel="stylesheet" href={`${basePath}/fonts/fonts.css`} />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                if (typeof window === 'undefined') return;
                function isExtensionSource(text) {
                  return typeof text === 'string' && (
                    text.indexOf('chrome-extension://') !== -1 ||
                    text.indexOf('moz-extension://') !== -1 ||
                    text.indexOf('safari-extension://') !== -1
                  );
                }
                window.addEventListener('error', function(event) {
                  var stack = event && event.error && event.error.stack;
                  if (isExtensionSource(event && event.filename) || isExtensionSource(stack)) {
                    event.preventDefault();
                    if (typeof event.stopImmediatePropagation === 'function') {
                      event.stopImmediatePropagation();
                    }
                  }
                }, true);
                window.addEventListener('unhandledrejection', function(event) {
                  var r = event && event.reason;
                  var stack = r && r.stack;
                  if (
                    r instanceof Event ||
                    isExtensionSource(stack) ||
                    (r && typeof r === 'object' && ('isTrusted' in r || 'target' in r || 'currentTarget' in r))
                  ) {
                    event.preventDefault();
                    if (typeof event.stopImmediatePropagation === 'function') {
                      event.stopImmediatePropagation();
                    }
                  }
                }, true);
              })();
            `,
          }}
        />
      </head>
      <body
        className="min-h-screen bg-white text-[#0F172A] antialiased selection:bg-sky-100 selection:text-sky-900 font-sans"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
