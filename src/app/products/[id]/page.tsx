import ProductDetailClient from "@/app/components/ProductDetailClient";
import { getProductById } from "@/app/service/product-service";

interface PageProps {
  params: { id: string }; 
}

export default async function ProductDetailPage({ params }: PageProps) {
  const product = await getProductById(params.id);
  return <ProductDetailClient product={product} />;
}
