import { useState } from "react";
import { useAuth } from "@/src/context/AuthContext";
import { Product } from "@/src/lib/products";
import { createOrder } from "@/src/lib/orders";
import { X, CheckCircle2, ShieldCheck, MapPin, Phone, User, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";

interface InstantOrderModalProps {
  product: Product;
  quantity: number;
  isOpen: boolean;
  onClose: () => void;
}

export default function InstantOrderModal({
  product,
  quantity,
  isOpen,
  onClose,
}: InstantOrderModalProps) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Form states
  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !address || !city || !phone) {
      toast.error("Please fill in all directory shipping fields");
      return;
    }

    setLoading(true);
    try {
      // Create user id for guest if not logged in
      const finalUserId = user?.uid || "guest_" + Math.random().toString(36).substr(2, 9);
      
      const cartItem = {
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: quantity,
        image: product.image,
        category: product.category,
      };

      const finalTotal = product.price * quantity;

      await createOrder(finalUserId, [cartItem], finalTotal, {
        fullName,
        address,
        city,
        phone,
      });

      setSuccess(true);
      toast.success("Order Placed Successfully!");
    } catch (err) {
      toast.error("Failed to place your baby order checkout");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm"
        />

        {/* Modal panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl border border-gray-150 overflow-hidden z-10 p-8 md:p-10"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-gray-50 hover:bg-red-50 hover:text-red-500 flex items-center justify-center transition-colors text-gray-400"
          >
            <X size={18} />
          </button>

          {!success ? (
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-[10px] text-pink-600 font-extrabold uppercase tracking-widest bg-pink-50 px-3 py-1 rounded-full flex items-center gap-1 w-max">
                  <ShoppingBag size={12} /> Instant Baby Checkout
                </span>
                <h3 className="text-2xl font-display font-bold text-gray-900">Delivery Information</h3>
                <p className="text-xs text-gray-400 font-medium">Provide details below to immediately place your pending shipment.</p>
              </div>

              {/* Product summary card */}
              <div className="flex gap-4 p-4 bg-pink-50/40 rounded-3xl border border-pink-150/20">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-16 h-16 object-cover rounded-2xl border border-pink-100"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm truncate">{product.name}</h4>
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider">{product.category}</p>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-500 font-semibold font-mono">Qty: {quantity}</span>
                    <strong className="text-sm font-bold text-pink-500">₦{(product.price * quantity).toLocaleString()}</strong>
                  </div>
                </div>
              </div>

              {/* Order Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 block">Recipient Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <input
                      type="text"
                      className="w-full h-12 bg-gray-50 border border-gray-100 rounded-xl pl-11 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500/20 focus:bg-white text-gray-900 font-medium"
                      placeholder="e.g. Mary Jane"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 block">Shipping Address</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <input
                      type="text"
                      className="w-full h-12 bg-gray-50 border border-gray-100 rounded-xl pl-11 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500/20 focus:bg-white text-gray-900 font-medium"
                      placeholder="e.g. Flat 4, Nursery Lane"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 block">City</label>
                    <input
                      type="text"
                      className="w-full h-12 bg-gray-50 border border-gray-100 rounded-xl px-4 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500/20 focus:bg-white text-gray-900 font-medium"
                      placeholder="e.g. London"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 block">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                      <input
                        type="tel"
                        className="w-full h-12 bg-gray-50 border border-gray-100 rounded-xl pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500/20 focus:bg-white text-gray-900 font-mono"
                        placeholder="e.g. +44 791..."
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-14 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-50 mt-4 shadow-lg shadow-pink-100"
                >
                  {loading ? (
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <ShieldCheck size={18} />
                      Place This Order Instant
                    </>
                  )}
                </button>
              </form>
            </div>
          ) : (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="py-8 text-center space-y-6"
            >
              <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center text-green-500 mx-auto">
                <CheckCircle2 size={44} />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-display font-bold text-gray-900">Thank You!</h3>
                <p className="text-xs text-gray-400 leading-relaxed max-w-sm mx-auto">
                  Your direct order has been registered in the system checklist under status **Pending**. You can see your orders in the Customer Dashboard or log out anytime!
                </p>
              </div>
              <button
                onClick={onClose}
                className="h-12 bg-gray-950 hover:bg-gray-800 text-white font-bold rounded-xl px-8 text-sm transition-all shadow-sm"
              >
                Close Window
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
