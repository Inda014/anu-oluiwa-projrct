import { useParams } from "react-router-dom";
import { useProducts } from "@/src/context/ProductContext";
import { useCart } from "@/src/context/CartContext";
import { useWishlist } from "@/src/context/WishlistContext";
import RecommendedProducts from "@/src/components/Product/RecommendedProducts";
import { Star, ShoppingCart, ShieldCheck, Truck, Heart, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import InstantOrderModal from "@/src/components/Order/InstantOrderModal";

export default function ProductDetails() {
  const { id } = useParams();
  const { products } = useProducts();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [quantity, setQuantity] = useState(1);
  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);

  const product = products.find(p => p.id === id);
  if (!product) return <div className="pt-32 text-center text-gray-500 font-medium">Baby product not found in directories</div>;

  const isFav = isInWishlist(product.id);

  return (
    <div className="pt-32 pb-24 container mx-auto px-6 space-y-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="aspect-square rounded-[3rem] overflow-hidden bg-white border border-gray-100 shadow-sm relative"
        >
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          <button
            onClick={() => toggleWishlist(product)}
            className={`absolute top-6 right-6 w-14 h-14 rounded-full flex items-center justify-center shadow-md transition-all active:scale-95 ${
              isFav ? "bg-pink-500 text-white" : "bg-white text-gray-400 hover:text-pink-500"
            }`}
          >
            <Heart size={24} className={isFav ? "fill-current" : ""} />
          </button>
        </motion.div>

        <div className="space-y-8">
          <div className="space-y-4">
            <span className="bg-pink-100 text-pink-500 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">{product.category}</span>
            <h1 className="text-5xl font-display font-bold text-gray-900">{product.name}</h1>
            <div className="flex items-center gap-2">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill={i < product.rating ? "currentColor" : "none"} />)}
              </div>
              <span className="text-sm text-gray-400">(48 Reviews)</span>
            </div>
            <p className="text-3xl font-bold text-gray-900">₦{product.price.toLocaleString()}</p>
          </div>

          <p className="text-lg text-gray-500 leading-relaxed">{product.description}</p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <div className="flex items-center justify-between bg-gray-100 rounded-2xl h-16 px-6 gap-4">
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="text-gray-400 hover:text-pink-500 font-bold text-lg">-</button>
              <span className="font-bold text-xl min-w-[20px] text-center">{quantity}</span>
              <button onClick={() => setQuantity(q => q + 1)} className="text-gray-400 hover:text-pink-500 font-bold text-lg">+</button>
            </div>

            <button
              onClick={() => setIsBuyModalOpen(true)}
              className="flex-1 h-16 bg-pink-500 hover:bg-pink-600 text-white rounded-2xl text-base font-bold shadow-lg shadow-pink-100 flex items-center justify-center gap-2 transition-transform active:scale-95"
            >
              <Zap size={20} className="fill-current animate-pulse" />
              Buy Now Instant
            </button>

            <button
              onClick={() => addToCart({ ...product, quantity })}
              className="px-6 h-16 bg-gray-900 hover:bg-pink-500 text-white rounded-2xl text-base font-bold flex items-center justify-center gap-2 transition-colors active:scale-95"
              title="Add temporary folder basket"
            >
              <ShoppingCart size={20} />
              Cart
            </button>
          </div>

          <div className="pt-8 grid grid-cols-2 gap-4 border-t border-gray-100">
            <div className="flex items-center gap-3 text-gray-500 text-sm">
              <Truck size={18} className="text-pink-400" /> Fast Delivery
            </div>
            <div className="flex items-center gap-3 text-gray-500 text-sm">
              <ShieldCheck size={18} className="text-pink-400" /> Secure Checkout
            </div>
          </div>
        </div>
      </div>

      {/* Discovery Section (Recommendations) */}
      <RecommendedProducts title="Goes Well With" limit={4} excludeId={product.id} />

      {/* Instant Checkout Sheet */}
      <InstantOrderModal
        product={product}
        quantity={quantity}
        isOpen={isBuyModalOpen}
        onClose={() => setIsBuyModalOpen(false)}
      />
    </div>
  );
}
