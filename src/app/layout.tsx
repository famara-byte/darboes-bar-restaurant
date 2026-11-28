import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });

const keywords = [
  "best restaurant in Kololi Gambia",
  "Senegambia Strip restaurants with live music",
  "authentic Gambian food Kololi",
  "Chicken Yassa Gambia",
  "Beef Benachin Senegambia",
];

export const metadata: Metadata = {
  metadataBase: new URL("https://darboesrestaurant.com"),
  title: "Darboe's Bar & Restaurant | Senegambia Strip, Kololi",
  description: "Discover authentic Gambian cuisine, sizzling iron-plate grills and nightly live music at Darboe's Bar & Restaurant on the Senegambia Strip, Kololi, The Gambia.",
  keywords,
  openGraph: {
    title: "Darboe's Bar & Restaurant | A taste of The Gambia",
    description: "Authentic Gambian cuisine, sizzling grills and live music in the heart of the Senegambia Strip.",
    url: "https://darboesrestaurant.com",
    siteName: "Darboe's Bar & Restaurant",
    locale: "en_GM",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "Darboe's Bar & Restaurant", description: "Gambian flavours, sizzling grills and live music in Kololi." },
  robots: { index: true, follow: true },
};

const restaurantSchema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Darboe's Bar & Restaurant",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Senegambia Strip, Kololi",
    addressLocality: "Serrekunda",
    addressCountry: "GM",
  },
  telephone: "+220 781 6814",
  email: "mrdarboe@darboesrestaurant.com",
  servesCuisine: ["Gambian", "West African", "Seafood", "Steakhouse", "European"],
  geo: { "@type": "GeoCoordinates", latitude: 13.4426, longitude: -16.7231 },
  openingHours: "Mo-Su 08:00-02:00",
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.5", reviewCount: "950" },
  url: "https://darboesrestaurant.com",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }} />
        {children}
      </body>
    </html>
  );
}
