import type { Metadata } from "next";
import ProductsPage from "./ProductsPage";

export const metadata: Metadata = {
  title: "Products | Drift Cosmetics",
  description: "Shop the full Drift Cosmetics botanical beauty collection.",
};

export default function Page() {
  return <ProductsPage />;
}
