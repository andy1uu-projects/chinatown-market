import { StoreHours, storeHours } from "./StoreHours";

type GeoLocation = { latitude: number; longitude: number };

type SocialLink = { label: string; url: string };

export type StoreInfo = {
  title: string;
  description: string;
  address: string;
  phone: string;
  url: string;
  image: string;
  keywords: string[];
  hours: StoreHours[];
  categories: string[];
  geolocation: GeoLocation;
  paymentOptions: string[];
  languagesSpoken: string[];
  socialLinks: SocialLink[];
  //email: string;
  //deliveryOptions: string[];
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
    "convenient place to purchase snacks, drinks, household items, Asian groceries, and much " +
    "more. We started this business to give good quality at fair prices, and " +
    "we always try to treat customers like family. Whether you need everyday " +
    "items or a quick Asian snack, our store is happy to welcome you.",
  address: "521 H St NW, Washington DC 20001",
  phone: "(202) 842-0130",
  url: "https://chinatownmarket.vercel.app/",
  image: "storefront.jpg",
  keywords: [
    "Asian Grocery Store",
    "Chinatown DC",
    "Family-Owned Store",
    "Local Market",
    "Asian Snacks",
  ],
  hours: storeHours,
  categories: [
    "Grocery",
    "Asian Market",
    "Family-owned",
    "International Snacks",
    "Beverages",
    "Fresh Produce",
    "Household Essentials",
  ],
  geolocation: { latitude: 38.899, longitude: -77.021 },
  paymentOptions: [
    "Cash",
    "Credit Card",
    "Contactless Payments",
    "Mobile Payments",
  ],
  languagesSpoken: ["English", "Mandarin", "Cantonese"],
  socialLinks: [
    {
      label: "Yelp",
      url: "https://www.yelp.com/biz/chinatown-market-washington",
    },
    {
      label: "DowntownDC",
      url: "https://www.downtowndc.org/explore/places/chinatown-market/",
    },
  ],
  logo: "favicon.ico",
  gallery: ["storefront.jpg"],
  structuredDataType: "Store",
  priceRange: "$",
};
