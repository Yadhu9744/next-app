import ProductDetailClient from "@/app/components/ProductDetailClient";
import { getProductById } from "@/app/service/product-service";


interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  rating?: number;
  thumbnail?: string;
}


interface PageProps {
  params: {
    id: string;
  };
}


export default async function ProductDetailPage({ params }: PageProps) {
  const product: Product = await getProductById(params.id);
  return <ProductDetailClient product={product} />;
}
