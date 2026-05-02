import { Storefront } from "@/components/storefront";

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: "Rafik Al-khayyat Store",
    alternateName: [
      "Rafik Al Khayyat Store",
      "Rafik Alkhayyat Store",
      "Rafik Al-khayyat",
      "Rafik Al Khayyat",
      "Rafik Alkhayyat",
      "Rafik Khayyat Store",
      "Rafik Khayyat",
      "Rafik Store",
      "Khayyat Store",
    ],
    url: "https://rafikalkhayyatstore.com",
    telephone: "+96176380002",
    description:
      "Local Lebanese clothing and home essentials shop for underwear, pajamas, socks, tracksuits, pillows, bedsheets, and everyday family basics.",
    foundingDate: "1990",
    areaServed: {
      "@type": "Country",
      name: "Lebanon",
    },
    paymentAccepted: "Cash",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Storefront />
    </>
  );
}
