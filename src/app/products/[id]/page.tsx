import { notFound } from "next/navigation";
import { ProductDetails } from "@/features/products/components/ProductDetails";

type Params = {
  params: {
    id: string;
  };
};

export default function ProductPage({ params }: Params) {
  const productId = Number(params.id);

  if (Number.isNaN(productId)) {
    notFound();
  }

  return <ProductDetails productId={productId} />;
}

