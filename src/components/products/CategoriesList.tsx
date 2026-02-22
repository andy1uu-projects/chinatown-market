"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Category, categories } from "@/types/products/Category";

const CategoriesList = ({ className }: { className?: string }) => {
  const router = useRouter();

  const handleChangeCategory = (category: Category) => {
    router.push(`/products?category=${category.id}`);
  };

  return (
    <div
      className={
        className + " " + "flex-col rounded-xl border border-gray-300 shadow-md"
      }>
      {categories.map((category) => (
        <div
          key={category.id}
          className="hover:bg-primary flex h-16 w-full cursor-pointer border-b border-gray-300 px-4 first:rounded-t-xl last:rounded-b-xl last:border-0 hover:text-white"
          onClick={() => handleChangeCategory(category)}>
          <p className="my-auto">{category.label}</p>
        </div>
      ))}
    </div>
  );
};

export default CategoriesList;
