import React from "react";

import { OrganizationJsonLd, StoreJsonLd } from "@/types/JsonLd";
import { StoreInfo } from "@/types/StoreInfo";
import { getTimeAs24HStr } from "@/utils/getTimeAsStr";

const StoreSchema = ({ storeInfo }: { storeInfo: StoreInfo }) => {
  const storeJsonLd: StoreJsonLd = {
    "@context": "https://schema.org",
    "@type": storeInfo.structuredDataType,
    name: storeInfo.title,
    description: storeInfo.description,
    image: storeInfo.url + storeInfo.image,
    logo: storeInfo.url + storeInfo.logo,
    url: storeInfo.url,
    telephone: storeInfo.phone,
    priceRange: storeInfo.priceRange,
    address: {
      "@type": "PostalAddress",
      streetAddress: "521 H St NW",
      addressLocality: "Washington",
      addressRegion: "DC",
      postalCode: "20001",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: storeInfo.geolocation.latitude,
      longitude: storeInfo.geolocation.longitude,
    },
    openingHoursSpecification: storeInfo.hours.map((day) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: day.label,
      opens: day.closed ? "00:00" : getTimeAs24HStr(day.openingTime),
      closes: day.closed ? "00:00" : getTimeAs24HStr(day.closingTime),
    })),
    paymentAccepted: storeInfo.paymentOptions,
    knowsLanguage: storeInfo.languagesSpoken,
    department: storeInfo.categories,
    sameAs: storeInfo.socialLinks.map((link) => link.url),
  };

  const organizationJsonLd: OrganizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: storeInfo.title,
    url: storeInfo.url,
    logo: storeInfo.url + storeInfo.logo,
    sameAs: storeInfo.socialLinks.map((link) => link.url),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(storeJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
    </>
  );
};

export default StoreSchema;
