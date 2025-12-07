import { getStoreHoursMetadata } from "./StoreHours";

type StoreInfo = {
  title: string;
  description: string;
  address: string;
  phone: string;
  url: string;
  image: string;
  keywords: string[];
  hours: Record<string, string>;
  categories: string[];
  geo: { lat: number; lng: number };
  paymentOptions: string[];
  languagesSpoken: string[];
  socialLinks: Record<string, string>;
  email: string;
  deliveryOptions: string[];
  logo: string;
  gallery: string[];
  structuredDataType: string;
  priceRange: string;
  //reviews: { rating: number; text: string; author: string }[];
};

export const storeInfo: StoreInfo = {
  title: "Chinatown Market",
  description:
    "Chinatown Market is a family owned small shop right in the heart of " +
    "Washington, DC's Chinatown. We work hard every day to provide a " +
    "convenient place to purchase snacks, drinks, household items, and much " +
    "more. We started this business to give good quality at fair prices, and " +
    "we always try to treat customers like family. Whether you need everyday " +
    "items or a quick Asian snack, our store is happy to welcome you.",
  address: "521 H St NW, Washington DC 20001",
  phone: "(202) 842-0130",
  url: "https://chinatown-market.vercel.app/",
  image: "/storefront.jpg",
  keywords: [
    "Asian Grocery Store",
    "Chinatown DC",
    "Family-Owned Store",
    "Local Market",
    "Asian Snacks",
  ],
  hours: getStoreHoursMetadata(),
  categories: ["Grocery", "Asian Market", "Family-owned"],
  geo: { lat: 38.899, lng: -77.021 },
  paymentOptions: ["Cash", "Credit Card", "Contactless"],
  languagesSpoken: ["English", "Mandarin", "Cantonese"],
  socialLinks: {
    facebook: "https://facebook.com/chinatownmarket",
    instagram: "https://instagram.com/chinatownmarket",
    yelp: "https://yelp.com/biz/chinatown-market-dc",
  },
  email: "",
  deliveryOptions: ["In-store pickup"],
  logo: "/storefront.jpg",
  gallery: ["/storefront.jpg"],
  structuredDataType: "Store",
  priceRange: "$",
};
