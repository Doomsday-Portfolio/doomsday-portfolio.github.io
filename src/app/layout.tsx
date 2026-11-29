import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Background } from "@/components/layout/background";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { display, githubUrl, siteConfig } from "@/config/site";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });

const name = display(siteConfig.name);
const description = display(siteConfig.description);

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: `${name} - ${siteConfig.roles[0]}`, template: `%s - ${name}` },
  description,
  authors: [{ name }],
  openGraph: {
    type: "website",
    title: `${name} - ${siteConfig.headline}`,
    description,
    siteName: name,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: name, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#050507",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name,
  jobTitle: siteConfig.roles[0],
  address: { "@type": "PostalAddress", addressCountry: "DE" },
  url: siteConfig.url,
  sameAs: [githubUrl],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
        >
          Skip to content
        </a>
        <Background />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
