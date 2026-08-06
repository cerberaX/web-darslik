import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://cerbera.uz";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "CERBERA | Cybersecurity for confidential data", template: "%s | CERBERA" },
  description: "CERBERA protects accounting, financial, consulting, and confidential-data organizations with practical cybersecurity.",
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: "CERBERA", title: "CERBERA | Cybersecurity for confidential data", description: "Practical cybersecurity for trusted financial and business data." },
  twitter: { card: "summary_large_image", title: "CERBERA", description: "Cybersecurity for confidential data." },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const organization = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "CERBERA",
    url: siteUrl,
    email: "hello@cerbera.uz",
    telephone: "+998710000000",
    areaServed: "Uzbekistan",
    serviceType: "Cybersecurity services"
  };
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
        {children}
      </body>
    </html>
  );
}
