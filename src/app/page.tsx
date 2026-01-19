"use client";

import React from "react";

import { storeInfo } from "@/types/StoreInfo";
import { getTimeAsStr } from "@/utils/getTimeAsStr";
import { storeHours } from "@/types/StoreHours";
import StoreStatus from "@/components/StoreStatus";
import { FaLocationDot, FaPhone } from "react-icons/fa6";

const Home = () => {
  const storeServices: string[] = [
    // Language & Accessibility
    "Chinese Speaking Staff",
    "Accessibility Entrance",

    // Shopping & Ordering
    "In-store Shopping",
    // "In-store pickup",
    // "Phone orders",

    // Payment & Checkout
    "Cash Payments Preferred",
    "Accepts Debit Card Payments ($5 minimum)",
    "Accepts Credit Card Payments ($10 minimum)",
    "Accepts Contactless Payments",
    //"EBT/SNAP acceptance",

    // Customer Support
    //"Product returns & exchanges",
  ];

  const today: number = new Date().getDay();

  return (
    <section className="Homepage flex grow lg:mx-auto lg:w-4/5 2xl:w-7/10">
      <div className="Homepage-container l:text-2xl flex h-fit w-full flex-wrap text-lg lg:text-xl">
        <div className="Homepage-imageContainer order-1 w-full p-4 md:order-2 md:w-1/3">
          <img
            className="Homepage-image aspect-square w-full rounded-4xl opacity-80 shadow-lg"
            src={"storefront.jpg"}
            alt="Chinatown Market Storefront"
          />
        </div>
        <div className="Homepage-informationContainer order-2 flex w-full flex-col items-center justify-center gap-4 p-4 md:order-1 md:w-2/3 lg:gap-6">
          <h1 className="Homepage-title text-primary text-center text-5xl font-bold">
            {storeInfo.title}
          </h1>
          <StoreStatus
            mainClassName="Homepage-storeStatus"
            storeHours={storeHours}
          />
          <a
            className="Homepage-address flex self-start sm:justify-center sm:self-center"
            href="https://maps.app.goo.gl/X9o521xxJJfPKBGv5"
            target="_blank"
            rel="noopener noreferrer">
            <FaLocationDot size={32} className="text-primary mr-2" />
            <address className="not-italic">{storeInfo.address}</address>
          </a>
          <a
            className="Homepage-phoneNumber flex self-start sm:justify-center sm:self-center"
            href={`tel:+1${storeInfo.phone.replace(/\D/g, "")}`}
            target="_blank"
            rel="noopener noreferrer">
            <FaPhone size={32} className="text-primary mr-2" />
            <p className="text-blue-600 underline">{storeInfo.phone}</p>
          </a>
          <div className="Homepage-buttons text-light flex h-15 w-full items-center text-xs font-semibold md:text-lg lg:text-xl">
            <a
              className="bg-primary hover:bg-secondary flex h-full w-1/3 items-center justify-center rounded-l-xl p-2"
              href="https://maps.app.goo.gl/X9o521xxJJfPKBGv5"
              target="_blank"
              rel="noopener noreferrer">
              Directions
            </a>
            <a
              className="bg-primary hover:bg-secondary border-light flex h-full w-1/3 items-center justify-center border-x p-2"
              href="/products"
              rel="noopener noreferrer">
              Our Products
            </a>
            <a
              className="bg-primary hover:bg-secondary flex h-full w-1/3 items-center justify-center rounded-r-xl p-2"
              href={`tel:+1${storeInfo.phone.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer">
              Call Us
            </a>
          </div>
        </div>
        <div className="Homepage-storeHours order-3 flex h-fit w-full flex-col gap-4 p-4 sm:w-1/2 2xl:w-1/3">
          <h3 className="Homepage-storeHoursText text-2xl font-semibold">
            Store Hours
          </h3>
          <StoreStatus
            mainClassName="Homepage-storeStatus"
            storeHours={storeHours}
          />
          <div className="Homepage-storeHoursList w-full">
            {[
              ...storeHours.slice(today), // from today → end of week
              ...storeHours.slice(0, today), // from start → yesterday
            ].map(({ day, label, openingTime, closingTime, closed }) => (
              <div
                key={day}
                className={`Homepage-storeHour flex w-full justify-between ${new Date().getDay() === day ? "text-primary font-semibold" : ""}`}>
                <p className="">{label}</p>
                <p className="">
                  {closed
                    ? "Closed"
                    : `${getTimeAsStr(openingTime)} - ${getTimeAsStr(closingTime)}`}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="Homepage-storeServices order-4 flex h-fit w-full flex-col gap-4 p-4 sm:w-1/2 2xl:w-1/3">
          <h3 className="Homepage-text text-2xl font-semibold">
            Store Services
          </h3>
          <div className="aspect-video w-full overflow-auto sm:aspect-square md:aspect-video 2xl:aspect-square">
            <ul className="flex w-full list-disc flex-wrap pl-6">
              {storeServices.map((service, index) => (
                <li key={index} className="w-full md:w-1/2 md:pr-6">
                  {service}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="Homepage-googleMaps order-5 flex h-fit w-full flex-col gap-4 p-4 md:w-1/2 xl:w-1/3">
          <h3 className="Homepage-text text-2xl font-semibold">
            Get Directions
          </h3>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d194.06554962369867!2d-77.01988244972426!3d38.89999948984012!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b7b78dd004524d%3A0x49ffad98ebc7e2d2!2sChinatown%20Market!5e0!3m2!1sen!2sus!4v1764724541255!5m2!1sen!2sus"
            className="aspect-square w-full rounded-4xl opacity-80 shadow-lg"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <div className="Homepage-about order-6 flex h-fit w-full flex-col gap-4 p-4 md:w-1/2 xl:w-2/3 2xl:hidden">
          <h3 className="Homepage-text text-2xl font-semibold">About Us</h3>
          <p className="">{storeInfo.description}</p>
        </div>
      </div>
    </section>
  );
};

export default Home;
