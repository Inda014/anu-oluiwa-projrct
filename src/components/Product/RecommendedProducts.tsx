import { useEffect, useState } from "react";
import { getRecommendedProducts } from "@/src/lib/recommendations";
import { Product } from "@/src/lib/products";
import { useProducts } from "@/src/context/ProductContext";
import ProductCard from "./ProductCard";
import { motion } from "motion/react";

interface RecommendedProductsProps {
  title?: string;
  limit?: number;
  excludeId?: string;
}

export default function RecommendedProducts({ 
  title = "Just for You", 
  limit = 4,
  excludeId 
}: RecommendedProductsProps) {
  const { products: allProducts } = useProducts();
  const [recommendations, setRecommendations] = useState<Product[]>([]);

  useEffect(() => {
    const products = getRecommendedProducts(limit + 1, allProducts);
    setRecommendations(products.filter(p => p.id !== excludeId).slice(0, limit));
  }, [limit, excludeId, allProducts]);

  if (recommendations.length === 0) return null;

  return (
    <section className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-display font-bold text-gray-900 italic">
          {title}
          <span className="inline-block ml-2 w-2 h-2 bg-pink-400 rounded-full animate-pulse" />
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {recommendations.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
