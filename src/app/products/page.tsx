import React from "react";
const testProductsData = [
  {
    name: "Test Product",
    brand: "Test Brand",
    imageUrl:
      "https://i5.walmartimages.com/asr/bf0853f5-ea29-4763-9bdf-1e098bd9a216.51307ba7f2fb22943cf3aa73586eef21.jpeg?odnHeight=450&odnWidth=450&odnBg=ffffff",
    price: 9.99,
  },
  {
    name: "Test Product",
    brand: "Test Brand",
    imageUrl:
      "https://i5.walmartimages.com/asr/bf0853f5-ea29-4763-9bdf-1e098bd9a216.51307ba7f2fb22943cf3aa73586eef21.jpeg?odnHeight=450&odnWidth=450&odnBg=ffffff",
    price: 9.99,
  },
    {
    name: "Test Product",
    brand: "Test Brand",
    imageUrl:
      "https://i5.walmartimages.com/asr/bf0853f5-ea29-4763-9bdf-1e098bd9a216.51307ba7f2fb22943cf3aa73586eef21.jpeg?odnHeight=450&odnWidth=450&odnBg=ffffff",
    price: 9.99,
  },  {
    name: "Test Product",
    brand: "Test Brand",
    imageUrl:
      "https://i5.walmartimages.com/asr/bf0853f5-ea29-4763-9bdf-1e098bd9a216.51307ba7f2fb22943cf3aa73586eef21.jpeg?odnHeight=450&odnWidth=450&odnBg=ffffff",
    price: 9.99,
  },  {
    name: "Test Product",
    brand: "Test Brand",
    imageUrl:
      "https://i5.walmartimages.com/asr/bf0853f5-ea29-4763-9bdf-1e098bd9a216.51307ba7f2fb22943cf3aa73586eef21.jpeg?odnHeight=450&odnWidth=450&odnBg=ffffff",
    price: 9.99,
  },  {
    name: "Test Product",
    brand: "Test Brand",
    imageUrl:
      "https://i5.walmartimages.com/asr/bf0853f5-ea29-4763-9bdf-1e098bd9a216.51307ba7f2fb22943cf3aa73586eef21.jpeg?odnHeight=450&odnWidth=450&odnBg=ffffff",
    price: 9.99,
  },  {
    name: "Test Product",
    brand: "Test Brand",
    imageUrl:
      "https://i5.walmartimages.com/asr/bf0853f5-ea29-4763-9bdf-1e098bd9a216.51307ba7f2fb22943cf3aa73586eef21.jpeg?odnHeight=450&odnWidth=450&odnBg=ffffff",
    price: 9.99,
  },  {
    name: "Test Product",
    brand: "Test Brand",
    imageUrl:
      "https://i5.walmartimages.com/asr/bf0853f5-ea29-4763-9bdf-1e098bd9a216.51307ba7f2fb22943cf3aa73586eef21.jpeg?odnHeight=450&odnWidth=450&odnBg=ffffff",
    price: 9.99,
  },  {
    name: "Test Product",
    brand: "Test Brand",
    imageUrl:
      "https://i5.walmartimages.com/asr/bf0853f5-ea29-4763-9bdf-1e098bd9a216.51307ba7f2fb22943cf3aa73586eef21.jpeg?odnHeight=450&odnWidth=450&odnBg=ffffff",
    price: 9.99,
  },  {
    name: "Test Product",
    brand: "Test Brand",
    imageUrl:
      "https://i5.walmartimages.com/asr/bf0853f5-ea29-4763-9bdf-1e098bd9a216.51307ba7f2fb22943cf3aa73586eef21.jpeg?odnHeight=450&odnWidth=450&odnBg=ffffff",
    price: 9.99,
  },  {
    name: "Test Product",
    brand: "Test Brand",
    imageUrl:
      "https://i5.walmartimages.com/asr/bf0853f5-ea29-4763-9bdf-1e098bd9a216.51307ba7f2fb22943cf3aa73586eef21.jpeg?odnHeight=450&odnWidth=450&odnBg=ffffff",
    price: 9.99,
  },  {
    name: "Test Product",
    brand: "Test Brand",
    imageUrl:
      "https://i5.walmartimages.com/asr/bf0853f5-ea29-4763-9bdf-1e098bd9a216.51307ba7f2fb22943cf3aa73586eef21.jpeg?odnHeight=450&odnWidth=450&odnBg=ffffff",
    price: 9.99,
  },  {
    name: "Test Product",
    brand: "Test Brand",
    imageUrl:
      "https://i5.walmartimages.com/asr/bf0853f5-ea29-4763-9bdf-1e098bd9a216.51307ba7f2fb22943cf3aa73586eef21.jpeg?odnHeight=450&odnWidth=450&odnBg=ffffff",
    price: 9.99,
  },  {
    name: "Test Product",
    brand: "Test Brand",
    imageUrl:
      "https://i5.walmartimages.com/asr/bf0853f5-ea29-4763-9bdf-1e098bd9a216.51307ba7f2fb22943cf3aa73586eef21.jpeg?odnHeight=450&odnWidth=450&odnBg=ffffff",
    price: 9.99,
  },
];
const Products = () => (
  <section className="Products flex grow lg:mx-auto lg:w-4/5 2xl:w-7/10">
    <div className="Products-container l:text-2xl flex h-fit w-full flex-wrap p-4 text-lg lg:text-xl">
      {testProductsData.map((product, index) => (
        <div
          key={index}
          className="Product flex w-1/2 flex-col gap-1 border-2 p-4 sm:w-1/3 md:w-1/4 lg:w-1/5 xl:w-1/6">
          <img
            className="Product-image mx-auto aspect-square w-35 rounded-xl shadow-xl"
            src={product.imageUrl}
            alt={product.name}
          />
          <p className="Product-brand text-sm font-medium text-gray-500">
            {product.brand}
          </p>
          <h2 className="Product-name text-primary text-md font-semibold">
            {product.name}
          </h2>
          <p className="Product-price text-sm font-semibold">
            ${product.price.toFixed(2)}
          </p>
        </div>
      ))}
    </div>
  </section>
);

export default Products;
