import "./globals.css";
import ClientLayout from "./ClientLayout";

export const metadata = {
  title: "Portfolio of Yakoub Boumediene",
  description:
    "Portfolio of Yakoub Boumediene, a professional web developer. Explore projects, technologies, and contact information.",
  metadataBase: new URL("https://yakoub-boumediene.vercel.app"),
  openGraph: {
    title: "Portfolio of Yakoub Boumediene",
    description:
      "Portfolio of Yakoub Boumediene, a professional web developer. Explore projects, technologies, and contact information.",
    url: "https://yakoub-boumediene.vercel.app/",
    type: "website",
    images: [
      {
        url: "https://yakoub-boumediene.vercel.app/assets/avatar1.webp",
        width: 1200,
        height: 630,
        alt: "Yakoub Boumediene Portfolio Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio of Yakoub Boumediene",
    description:
      "Portfolio of Yakoub Boumediene, a professional web developer. Explore projects, technologies, and contact information.",
    images: ["https://yakoub-boumediene.vercel.app/assets/avatar1.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
  other: {
    "application/ld+json": JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Yakoub Boumediene Portfolio",
      url: "https://yakoub-boumediene.vercel.app",
      potentialAction: {
        "@type": "SearchAction",
        target: "https://yakoub-boumediene.vercel.app/?q={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    }),
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export const themeColor = "#121212";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
