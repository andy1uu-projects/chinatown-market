"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { categories, Category } from "@/types/products/Category";
import { PiCaretDownBold } from "react-icons/pi";

const CategoriesDropdown = ({
  className,
  categorySearchParam,
}: {
  className?: string;
  categorySearchParam: string | string[] | undefined;
}) => {
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [currentCategory, setCurrentCategory] = useState(
    categories.find((category) => category.id === categorySearchParam) ||
      categories[0],
  );

  const handleChangeCategory = (category: Category) => {
    setCurrentCategory(category);
    setOpen(false);
    router.push(`/products?category=${category.id}`);
  };

  return (
    <div className={className + " " + "relative h-12 w-full cursor-pointer"}>
      <div
        className="justify mb-4 flex h-12 w-full justify-between rounded-xl border border-gray-300 px-4 shadow-md"
        onClick={() => setOpen(!open)}>
        <p className="text-md my-auto">{currentCategory.label}</p>

        <PiCaretDownBold
          className={
            "my-auto transition-all duration-150" + " " + (open && "rotate-180")
          }
          size={20}
        />
      </div>
      {open && (
        <ul className="bg-light absolute left-0 z-50 w-full rounded-xl border border-gray-300 shadow-md">
          {categories.map((category) => (
            <li
              key={category.id}
              className="hover:bg-primary flex h-12 hover:rounded-xl hover:text-white"
              onClick={() => handleChangeCategory(category)}>
              <p className="text-md mx-3 my-auto">{category.label}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CategoriesDropdown;
