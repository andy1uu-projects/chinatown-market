import chinatownMarketBaseAPI from "../api";

const getProducts = async () =>
  await chinatownMarketBaseAPI
    .from("products")
    .select("upc, title, brand, inventory (*), product_images (*)")
    .limit(1, { foreignTable: "product_images" });

const ProductsAPI = {
  getProducts,
};

export default ProductsAPI;
