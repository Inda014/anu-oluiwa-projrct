import { useProducts } from "@/src/context/ProductContext";
import ProductCard from "@/src/components/Product/ProductCard";
import { useSearchParams } from "react-router-dom";

export default function Shop() {
  const { products } = useProducts();
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");

  const filtered = category 
    ? products.filter(p => p.category.toLowerCase().includes(category.toLowerCase()))
    : products;

  return (
    <div className="pt-32 pb-24 container mx-auto px-6 space-y-12">
      <div className="space-y-4 font-sans">
        <h1 className="text-4xl font-display font-bold text-gray-900 capitalize">
          {category || "All Products"}
        </h1>
        <p className="text-gray-500">Discover everything for your little one.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
