import React from "react";
import chinatownMarketBaseAPI from "../api/api";
import CategoriesDropdown from "@/components/products/CategoriesDropdown";
import CategoriesList from "@/components/products/CategoriesList";
import ProductsSearchBar from "@/components/products/ProductsSearchBar";
import Product from "@/components/products/Product";
import { storeInfo } from "@/types/StoreInfo";

const Products = async ({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) => {
  const { category, title } = await searchParams;

  let getProducts = chinatownMarketBaseAPI.from("products").select("*");

  if (category) {
    getProducts = getProducts.eq("category", category);
  }

  if (title) {
    getProducts = getProducts.ilike("title", `%${title}%`);
  }

  const { data: products, error } = await getProducts.order("title", {
    ascending: true,
  });

  return (
    <section className="Products flex grow xl:mx-auto xl:w-4/5">
      {error ? (
        <h2 className="Product-errorMessage text-primary mx-auto text-center text-4xl font-semibold">
          There has been an error loading the products.
        </h2>
      ) : (
        <div className="Products-container flex w-full flex-col gap-4 p-4 pt-0 text-lg lg:text-xl">
          <div className="mx-auto text-center">
            More products are coming to the website soon! In the meantime, if
            you have any questions about products, please contact us at
            <a
              className="Homepage-phoneNumber ml-1 text-blue-600 underline"
              href={`tel:+1${storeInfo.phone.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer">
              {storeInfo.phone}
            </a>
            .
          </div>
          <ProductsSearchBar className="hidden lg:flex" category={category} />
          <div className="flex w-full flex-col gap-4 lg:flex-row lg:gap-4">
            <div className="flex w-full flex-col gap-4 lg:w-1/4">
              <CategoriesDropdown
                className="lg:hidden"
                categorySearchParam={category}
              />
              <ProductsSearchBar className="lg:hidden" category={category} />
              <CategoriesList className="hidden lg:flex" />
            </div>
            <div className="h-svh w-full overflow-y-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <div className="Products-list flex flex-wrap gap-4">
                {products.length === 0 ? (
                  <p className="Product-noResultsMessage text-primary mx-auto text-center text-xl font-semibold">
                    There are no products that match your search criteria.
                  </p>
                ) : (
                  products?.map((product, index) => (
                    <Product product={product} key={index} />
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Products;
