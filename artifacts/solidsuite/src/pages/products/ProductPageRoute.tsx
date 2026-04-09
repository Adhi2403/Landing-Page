"use client";

import ProductPage from "@/components/products/ProductPage";
import { getProductBySlug } from "@/content/products";
import NotFound from "@/pages/not-found";

type ProductPageRouteProps = {
  slug: string;
};

export default function ProductPageRoute({ slug }: ProductPageRouteProps) {
  const product = getProductBySlug(slug);

  if (!product) {
    return <NotFound />;
  }

  return <ProductPage product={product} />;
}
