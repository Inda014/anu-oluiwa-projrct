import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "@/src/context/CartContext";
import { useAuth } from "@/src/context/AuthContext";
import { createOrder } from "@/src/lib/orders";
import { Trash2, ShoppingBag, Plus, Minus, ArrowRight, ShieldCheck, CreditCard, ChevronLeft } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart, cartTotal } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [checkoutStep, setCheckoutStep] = useState<"cart" | "shipping" | "confirm">("cart");
  const [shippingDetails, setShippingDetails] = useState({
    fullName: user?.displayName || "",
    address: "",
    city: "",
    phone: ""
  });
  const [submitting, setSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setShippingDetails(s => ({ ...s, [name]: value }));
  };

  const handlePlaceOrder = async () => {
    if (!user) {
      toast.error("Please log in to complete checkout.");
      setCheckoutStep("cart");
      return;
    }
    if (!shippingDetails.fullName || !shippingDetails.address || !shippingDetails.city || !shippingDetails.phone) {
      toast.error("Please fill in all delivery information");
      return;
    }

    setSubmitting(true);
    try {
      // Creates active order using our dual sync manager
      const order = await createOrder(
        user.uid,
        cart,
        cartTotal,
        shippingDetails
      );
      
      toast.success(`Order ${order.id} placed successfully!`);
      clearCart();
      navigate("/dashboard");
    } catch (err) {
      console.error("Failed to place order:", err);
      toast.error("Failed to complete order checkout.");
    } finally {
      setSubmitting(false);
    }
  };

  if (cart.length === 0 && checkoutStep === "cart") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-24 pb-12 bg-[#FAFAFA] px-6 text-center space-y-6">
        <div className="w-20 h-20 bg-pink-100 rounded-full flex items-center justify-center text-pink-500 animate-bounce">
          <ShoppingBag size={36} />
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-display font-bold">Your cart is empty</h2>
          <p className="text-gray-500 max-w-sm">
            It looks like you haven't added any products to your basket yet.
          </p>
        </div>
        <Link to="/shop">
          <button className="bg-pink-500 hover:bg-pink-600 text-white rounded-2xl h-14 px-8 font-bold shadow-lg shadow-pink-100 flex items-center gap-2 transition-all">
            Continue Shopping
            <ArrowRight size={18} />
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 min-h-screen bg-gray-50/50">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Step Indicator Header */}
        <div className="mb-12 flex items-center justify-between">
          <h1 className="text-4xl font-display font-bold text-gray-900">
            {checkoutStep === "cart" && "Shopping Cart"}
            {checkoutStep === "shipping" && "Delivery Details"}
            {checkoutStep === "confirm" && "Order Summary"}
          </h1>
          
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400">
            <span className={checkoutStep === "cart" ? "text-pink-500" : ""}>Cart</span>
            <span>/</span>
            <span className={checkoutStep === "shipping" ? "text-pink-500" : ""}>Shipping</span>
            <span>/</span>
            <span className={checkoutStep === "confirm" ? "text-pink-500" : ""}>Confirm</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Main content pane */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence mode="wait">
              {checkoutStep === "cart" && (
                <motion.div
                  key="cart"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white rounded-[2rem] border border-gray-100 p-8 shadow-sm space-y-6"
                >
                  <div className="divide-y divide-gray-100">
                    {cart.map((item) => (
                      <div key={item.id} className="py-6 flex gap-6 first:pt-0 last:pb-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-24 h-24 object-cover rounded-2xl border border-gray-100 bg-gray-50"
                        />
                        <div className="flex-grow flex flex-col justify-between">
                          <div>
                            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{item.category}</span>
                            <h3 className="font-bold text-gray-900 text-lg">{item.name}</h3>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center bg-gray-100 rounded-xl h-10 px-3 gap-3">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="text-gray-400 hover:text-pink-500"
                              >
                                <Minus size={14} />
                              </button>
                              <span className="font-bold text-sm min-w-[15px] text-center">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="text-gray-400 hover:text-pink-500"
                              >
                                <Plus size={14} />
                              </button>
                            </div>
                            
                            <span className="font-bold text-gray-900">₦{(item.price * item.quantity).toLocaleString()}</span>
                          </div>
                        </div>

                        <div>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-gray-400 hover:text-red-500 p-2 rounded-xl hover:bg-red-50 transition-colors"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-6 border-t border-gray-100 flex justify-between items-center text-sm text-gray-500">
                    <span>Double check item quantities before moving to delivery billing.</span>
                    <button
                      onClick={() => setCheckoutStep("shipping")}
                      className="bg-gray-900 hover:bg-pink-500 text-white rounded-xl h-12 px-6 font-bold flex items-center gap-2 transition-all"
                    >
                      Shipping Address
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </motion.div>
              )}

              {checkoutStep === "shipping" && (
                <motion.div
                  key="shipping"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white rounded-[2rem] border border-gray-100 p-8 shadow-sm space-y-6"
                >
                  <button
                    onClick={() => setCheckoutStep("cart")}
                    className="text-sm font-bold text-gray-500 hover:text-pink-500 flex items-center gap-1"
                  >
                    <ChevronLeft size={16} /> Backward to Cart
                  </button>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Full Name</label>
                      <input
                        type="text"
                        name="fullName"
                        value={shippingDetails.fullName}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="w-full h-14 px-5 bg-gray-50 rounded-2xl border border-gray-150 focus:border-pink-500 focus:outline-none transition-all font-medium"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={shippingDetails.phone}
                        onChange={handleInputChange}
                        placeholder="+234 803 123 4567"
                        className="w-full h-14 px-5 bg-gray-50 rounded-2xl border border-gray-150 focus:border-pink-500 focus:outline-none transition-all font-medium"
                      />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Street Address</label>
                      <input
                        type="text"
                        name="address"
                        value={shippingDetails.address}
                        onChange={handleInputChange}
                        placeholder="No. 12, Babiesnest Avenue"
                        className="w-full h-14 px-5 bg-gray-50 rounded-2xl border border-gray-150 focus:border-pink-500 focus:outline-none transition-all font-medium"
                      />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">City / State</label>
                      <input
                        type="text"
                        name="city"
                        value={shippingDetails.city}
                        onChange={handleInputChange}
                        placeholder="Lagos, Nigeria"
                        className="w-full h-14 px-5 bg-gray-50 rounded-2xl border border-gray-150 focus:border-pink-500 focus:outline-none transition-all font-medium"
                      />
                    </div>
                  </div>

                  <div className="pt-6 border-t border-gray-100 flex justify-end">
                    <button
                      onClick={() => setCheckoutStep("confirm")}
                      className="bg-gray-900 hover:bg-pink-500 text-white rounded-xl h-12 px-6 font-bold flex items-center gap-2 transition-all"
                    >
                      View Order Receipt
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </motion.div>
              )}

              {checkoutStep === "confirm" && (
                <motion.div
                  key="confirm"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white rounded-[2rem] border border-gray-100 p-8 shadow-sm space-y-6"
                >
                  <button
                    onClick={() => setCheckoutStep("shipping")}
                    className="text-sm font-bold text-gray-500 hover:text-pink-500 flex items-center gap-1"
                  >
                    <ChevronLeft size={16} /> Backward to Shipping
                  </button>

                  <div className="bg-[#FFF5F7] p-6 rounded-3xl border border-pink-100/30 space-y-3">
                    <h3 className="font-bold text-gray-900">Delivery Information</h3>
                    <div className="text-sm text-gray-600 space-y-1">
                      <p><span className="font-medium text-gray-500">Addressee:</span> {shippingDetails.fullName}</p>
                      <p><span className="font-medium text-gray-500">Phone:</span> {shippingDetails.phone}</p>
                      <p><span className="font-medium text-gray-500">Destination:</span> {shippingDetails.address}, {shippingDetails.city}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-bold text-gray-900">Items Ordered</h3>
                    <div className="max-h-60 overflow-y-auto pr-2 divide-y divide-gray-100">
                      {cart.map(item => (
                        <div key={item.id} className="py-3 flex justify-between text-sm">
                          <span className="text-gray-600">{item.name} <strong className="text-gray-900">x{item.quantity}</strong></span>
                          <span className="font-bold text-gray-900">${item.price * item.quantity}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {!user ? (
                    <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 text-amber-800 text-xs text-center space-y-3">
                      <p className="font-medium">You need to log in to place orders and track shipment histories.</p>
                      <Link to="/login">
                        <button className="bg-amber-600 hover:bg-amber-700 text-white rounded-xl h-10 px-4 text-xs font-bold transition-all">
                          Authenticate Account
                        </button>
                      </Link>
                    </div>
                  ) : (
                    <button
                      onClick={handlePlaceOrder}
                      disabled={submitting}
                      className="w-full h-14 bg-pink-500 hover:bg-pink-600 text-white rounded-xl font-bold font-display shadow-lg shadow-pink-100 flex items-center justify-center gap-2 transition-all"
                    >
                      {submitting ? (
                        <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <CreditCard size={18} />
                          Place Order (₦{cartTotal.toLocaleString()})
                        </>
                      )}
                    </button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Pricing summary widget */}
          <div className="bg-white rounded-[2rem] border border-gray-100 p-8 shadow-sm space-y-6">
            <h2 className="text-2xl font-display font-bold text-gray-900">Receipt Details</h2>
            
            <div className="space-y-4 border-b border-gray-100 pb-6 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Cart Subtotal</span>
                <span className="font-bold text-gray-900">₦{cartTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping fee</span>
                <span className="text-green-500 font-bold">FREE</span>
              </div>
              <div className="flex justify-between">
                <span>Tax charge (0%)</span>
                <span>₦0</span>
              </div>
            </div>

            <div className="flex justify-between text-base font-bold text-gray-900">
              <span>Total Price</span>
              <span className="text-2xl text-pink-500 font-display">₦{cartTotal.toLocaleString()}</span>
            </div>

            <div className="bg-gray-50 rounded-2xl p-4 flex gap-3 text-xs text-gray-500">
              <ShieldCheck size={20} className="text-pink-400 shrink-0" />
              <span>Full-scale SSL transactional layer active. Safe delivery process guaranteed.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
