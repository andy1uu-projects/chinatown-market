import React from "react";
import ProductsAPI from "../api/products/api";

const Products = async () => {
  const { data: products, error } = await ProductsAPI.getProducts();

  return (
    <section className="Products flex grow lg:mx-auto lg:w-4/5 2xl:w-7/10">
      <div className="Products-container l:text-2xl flex h-fit w-full flex-wrap p-4 text-lg lg:text-xl">
        {error ? (
          <h2 className="Product-errorMessage text-primary mx-auto text-center text-4xl font-semibold">
            There has been an error loading the products.
          </h2>
        ) : (
          products?.map((product, index) => (
            <div
              key={index}
              className="Product flex w-1/2 flex-col border border-gray-200 p-4 shadow-md sm:w-1/3 md:w-1/4 xl:w-1/5">
              <img
                className="Product-image mx-auto mb-2 aspect-square w-35 xl:w-45"
                src={product.product_images?.[0]?.image_url}
                alt={product.title}
              />
              <p className="Product-brand text-sm font-medium text-gray-500">
                {product.brand}
              </p>
              <h2 className="Product-name text-primary text-md mb-4 line-clamp-2 font-semibold">
                {product.title}
              </h2>
              <p className="Product-price text-sm font-semibold">
                ${product.inventory?.[0]?.price.toFixed(2)}
              </p>
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default Products;
