import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://alberts-landscaping-demo.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Albert's Granite & Landscaping LLC | Landscaping in Kennewick, WA",
    template: "%s | Albert's Granite & Landscaping LLC"
  },
  description:
    "Albert's Granite & Landscaping LLC provides landscaping, sprinkler repair, vinyl fencing, rock, sod, curbing and yard renovation services in Kennewick, Richland, Pasco and the Tri-Cities area.",
  openGraph: {
    title: "Albert's Granite & Landscaping LLC | Kennewick Landscaping",
    description:
      "Landscaping, sprinkler repair, vinyl fencing, rock, sod, curbing and yard renovation services around Kennewick and the Tri-Cities area.",
    type: "website",
    locale: "en_US",
    url: siteUrl,
    images: [
      {
        url: "/images/hero-lawn.jpg",
        width: 1560,
        height: 332,
        alt: "Green lawn and landscaping"
      }
    ]
  },
  alternates: {
    canonical: siteUrl
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
