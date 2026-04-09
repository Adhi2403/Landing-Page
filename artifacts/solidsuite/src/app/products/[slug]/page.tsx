import { notFound } from "next/navigation";
import ProductPage from "@/components/products/ProductPage";
import { getProductBySlug } from "@/content/products";

type ProductRoutePageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProductRoutePage({ params }: ProductRoutePageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return <ProductPage product={product} />;
}
