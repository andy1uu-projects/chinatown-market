"use client";
import React, { ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { PiMagnifyingGlassBold } from "react-icons/pi";

const ProductsSearchBar = ({
  className,
  category,
}: {
  className?: string;
  category?: string | string[] | undefined;
}) => {
  const router = useRouter();

  const handleSearch = (event: ChangeEvent<HTMLInputElement>) => {
    const currentSearchTerm = (event.target as HTMLInputElement).value;
    let query = `/products?`;
    if (category) {
      query += `category=${category}&`;
    }
    if (currentSearchTerm) {
      query += `title=${currentSearchTerm}`;
    }
    router.push(query);
  };

  return (
    <div
      className={
        className +
        " " +
        "relative flex w-full rounded-xl border border-gray-300 shadow-md"
      }>
      <input
        type="text"
        placeholder="Search for products..."
        className="border-primary h-12 w-full rounded-xl p-4 pr-14"
        onChange={(event) => handleSearch(event)}
      />
      <PiMagnifyingGlassBold className="absolute top-2.75 right-4" size={24} />
    </div>
  );
};

export default ProductsSearchBar;
