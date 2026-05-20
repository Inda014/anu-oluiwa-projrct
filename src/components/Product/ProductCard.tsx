import { Link } from "react-router-dom";
import { Star, ShoppingCart, Heart, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useCart } from "@/src/context/CartContext";
import { useWishlist } from "@/src/context/WishlistContext";
import { trackProductView } from "@/src/lib/recommendations";
import { Product } from "@/src/lib/products";
import { useState } from "react";
import InstantOrderModal from "../Order/InstantOrderModal";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);

  const handleProductClick = () => {
    trackProductView(product.id);
  };

  const isFav = isInWishlist(product.id);

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 group"
    >
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        <Link to={`/product/${product.id}`} onClick={handleProductClick}>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </Link>
        <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => toggleWishlist(product)}
            className={`w-10 h-10 rounded-full flex items-center justify-center shadow-sm transition-colors ${
              isFav ? "bg-pink-500 text-white" : "bg-white text-gray-400 hover:text-pink-500"
            }`}
          >
            <Heart size={20} className={isFav ? "fill-current" : ""} />
          </button>
        </div>
        {isFav && (
          <div className="absolute top-4 left-4 bg-pink-500 text-white text-[9px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-widest pointer-events-none shadow-sm">
            Saved
          </div>
        )}
      </div>

      <div className="p-6">
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={12} className={i < product.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-200"} />
          ))}
        </div>
        <Link to={`/product/${product.id}`} onClick={handleProductClick}>
          <h3 className="font-bold text-gray-900 mb-1 hover:text-pink-500 transition-colors line-clamp-1 text-sm">{product.name}</h3>
        </Link>
        <p className="text-[10px] text-gray-400 mb-4 uppercase tracking-wider">{product.category}</p>

        <div className="flex items-center justify-between gap-2 border-t border-gray-50 pt-4 mt-2">
          <div className="flex flex-col">
            <span className="text-[10px] text-gray-400 font-extrabold uppercase">Price</span>
            <span className="text-base font-bold text-gray-900">₦{product.price.toLocaleString()}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsBuyModalOpen(true)}
              className="px-3 h-10 bg-pink-50 hover:bg-pink-500 text-pink-600 hover:text-white font-bold rounded-xl text-[11px] uppercase tracking-wider flex items-center gap-1.5 transition-all"
              title="Instant direct checkout order"
            >
              <Zap size={12} className="fill-current" /> Buy Now
            </button>
            <button
              onClick={() => addToCart({ ...product, quantity: 1 })}
              className="bg-black hover:bg-pink-500 text-white rounded-xl h-10 w-10 flex items-center justify-center transition-all"
              title="Add to cart folder"
            >
              <ShoppingCart size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Instantly Place Order Modal */}
      <InstantOrderModal
        product={product}
        quantity={1}
        isOpen={isBuyModalOpen}
        onClose={() => setIsBuyModalOpen(false)}
      />
    </motion.div>
  );
}
