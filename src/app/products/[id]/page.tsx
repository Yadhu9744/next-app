

import ProductDetailClient from "@/app/components/ProductDetailClient";
import { getProductById } from "@/app/service/product-service";

export default async function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = await getProductById(params.id);
  return <ProductDetailClient product={product} />;
}






  