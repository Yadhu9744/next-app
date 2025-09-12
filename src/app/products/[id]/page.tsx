import ProductDetailClient from "@/app/components/ProductDetailClient";
import { getProductById } from "@/app/service/product-service";

type PageProps = {
  params: Promise<{
    id: string;
  }>
}

export default async function ProductDetailPage({
  params
}: PageProps) {
  const id = (await params).id;
  const product = await getProductById(id);
  return <ProductDetailClient product={product} />;
}
