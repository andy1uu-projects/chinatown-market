"use client";

import React from "react";

import type { Product } from "@/types/products/Product";

const Product = ({ product }: { product: Product }) => (
  <div className="Product relative flex h-75 w-[calc(50%-0.5rem)] flex-col rounded-xl border border-gray-300 p-4 shadow-md sm:w-[calc(33.33%-0.67rem)] md:w-[calc(25%-0.75rem)] xl:h-85">
    {!product.in_stock && (
      <p className="absolute top-0 left-0 z-10 flex h-full w-full items-center justify-center rounded-xl bg-gray-300 p-4 text-center text-6xl text-wrap opacity-90">
        Out of Stock
      </p>
    )}
    <div className="Product-imageContainer mx-auto mb-2 h-35 w-35 xl:h-45 xl:w-45">
      <img
        className="Product-image h-full w-full object-contain"
        src={product.image_url}
        alt={product.title}
        onError={(e) => {
          e.currentTarget.src = "/no-image-available.png";
        }}
      />
    </div>
    <p className="Product-brand text-sm font-medium text-gray-400">
      {product.brand}
    </p>
    <h2 className="Product-name text-primary text-md mb-4 line-clamp-3 font-semibold">
      {product.title}
    </h2>
    <p className="Product-price hidden text-sm font-semibold">
      ${product.price.toFixed(2)}
      <span className="font-normal text-gray-400 italic">
        /{product.amount_for_price}
      </span>
    </p>
  </div>
);

export default Product;
