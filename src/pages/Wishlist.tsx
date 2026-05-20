import { useWishlist } from "@/src/context/WishlistContext";
import { Heart, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import ProductCard from "@/src/components/Product/ProductCard";
import { motion } from "motion/react";

export default function Wishlist() {
  const { wishlist } = useWishlist();

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#FCFCFD]">
      <div className="container mx-auto px-6 max-w-6xl space-y-12">
        {/* Wishlist Header Card */}
        <div className="bg-white rounded-[2.5rem] border border-gray-100 p-8 md:p-10 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] text-pink-600 font-extrabold uppercase tracking-widest bg-pink-50 px-3 py-1 rounded-full flex items-center gap-1">
                <Heart size={12} className="fill-pink-500 text-pink-500" /> Saved Favourites
              </span>
            </div>
            <h1 className="text-3xl font-display font-bold text-gray-900 tracking-tight">Your Baby Shopping List</h1>
            <p className="text-sm text-gray-400 font-medium">Keep track of your favorite items for your bundle of joy.</p>
          </div>

          <Link to="/shop">
            <button className="flex items-center gap-2 text-sm font-bold text-white bg-pink-500 hover:bg-pink-600 px-6 h-14 rounded-2xl transition-all shadow-md shadow-pink-100">
              Continue Shopping <ArrowRight size={16} />
            </button>
          </Link>
        </div>

        {wishlist.length === 0 ? (
          <div className="h-96 bg-white border border-gray-100 rounded-[2.5rem] flex flex-col items-center justify-center text-center p-8 space-y-4 shadow-sm">
            <div className="w-16 h-16 bg-pink-50 rounded-full flex items-center justify-center text-pink-400">
              <Heart size={28} />
            </div>
            <h3 className="text-2xl font-display font-bold text-gray-900">Your Favourites list is empty</h3>
            <p className="text-xs text-gray-400 max-w-sm leading-relaxed">
              When exploring our baby shop, tap the heart button on items you admire to keep them safe here!
            </p>
            <Link to="/shop">
              <button className="h-12 bg-gray-950 hover:bg-pink-500 text-white font-bold rounded-xl px-6 text-sm transition-all">
                Explore Baby Products
              </button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {wishlist.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                layout
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
