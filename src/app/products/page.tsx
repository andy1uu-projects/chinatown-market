import React from "react";
import chinatownMarketBaseAPI from "../api/api";
import CategoriesDropdown from "@/components/products/CategoriesDropdown";
import CategoriesList from "@/components/products/CategoriesList";
import ProductsSearchBar from "@/components/products/ProductsSearchBar";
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

  const { data: products, error } = await getProducts.order("title", { ascending: true });;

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
                    <div
                      key={index}
                      className="Product relative flex h-75 xl:h-85 w-[calc(50%-0.5rem)] flex-col rounded-xl border border-gray-300 p-4 shadow-md sm:w-[calc(33.33%-0.67rem)] md:w-[calc(25%-0.75rem)]">
                      {!product.in_stock && (
                        <p className="absolute top-0 left-0 z-10 flex h-full w-full items-center justify-center rounded-xl bg-gray-300 p-4 text-center text-6xl text-wrap opacity-90">
                          Out of Stock
                        </p>
                      )}
                      <div className="Product-imageContainer mx-auto mb-2 w-35 h-35 xl:w-45 xl:h-45">
                      <img
                        className="Product-image h-full w-full object-contain"
                        src={product.image_url}
                        alt={product.title}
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
