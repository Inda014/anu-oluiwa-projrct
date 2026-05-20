import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  ShieldAlert, 
  X, 
  Smartphone, 
  Bell, 
  Award, 
  Clock, 
  Flame
} from "lucide-react";
import { Link } from "react-router-dom";
import RecommendedProducts from "@/src/components/Product/RecommendedProducts";
import { useProducts } from "@/src/context/ProductContext";
import ProductCard from "@/src/components/Product/ProductCard";
import { toast } from "sonner";

export default function Home() {
  const { products } = useProducts();
  
  // Interactive section states
  const [activeTab, setActiveTab] = useState<"bestsellers" | "five_star" | "new_in">("bestsellers");
  const [isSecurityVisible, setIsSecurityVisible] = useState(true);
  
  // App simulated modal state
  const [isAppSimOpen, setIsAppSimOpen] = useState(false);
  const [simAlertMessage, setSimAlertMessage] = useState("");
  const [simAlertType, setSimAlertType] = useState<"price" | "stock" | "coupon">("price");

  // Filter lists based on tab selection
  const bestSellers = products.slice(0, 4); // Slices top items as best
  const fiveStarRated = products.filter((p) => p.rating === 5).slice(0, 4);
  const newInProducts = [...products].reverse().slice(0, 4);

  const getFilteredProducts = () => {
    switch (activeTab) {
      case "bestsellers":
        return bestSellers;
      case "five_star":
        return fiveStarRated;
      case "new_in":
        return newInProducts;
      default:
        return bestSellers;
    }
  };

  // Run simulated push updates
  const triggerSimulation = (type: "price" | "stock" | "coupon") => {
    setSimAlertType(type);
    if (type === "price") {
      setSimAlertMessage("🔔 APP ALERT: Price Drop! Your saved Memory foam baby seat adjusted down by ₦12,500. Tap to claim!");
    } else if (type === "stock") {
      setSimAlertMessage("⚠️ LOW STOCK NOTIFICATION: Only 2 swaddle blankets left in Category 'Baby Care'. Checkout now to avoid waiting list!");
    } else {
      setSimAlertMessage("🎉 CONGRATULATIONS! High-value voucher worth ₦5,000 babiesnest credit added to your account key. Code: BABYAPP5G");
    }
    setIsAppSimOpen(true);
    toast.success("Simulation update dispatched to virtual device!");
  };

  return (
    <div className="space-y-24 pb-24 relative overflow-hidden">
      
      {/* Absolute Header Background Accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-radial from-pink-50/20 to-transparent pointer-events-none z-0" />

      {/* Hero section */}
      <section className="relative pt-36 pb-20 overflow-hidden bg-[#FFF5F7] z-10 rounded-b-[4rem] border-b border-pink-100/30">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-md px-4 py-2 rounded-full border border-pink-100 text-pink-500 text-xs font-bold uppercase tracking-widest shadow-sm">
              <Sparkles size={14} className="fill-pink-500 animate-spin" />
              Smart Recommendations Active
            </div>
            <h1 className="text-5xl lg:text-7xl font-display font-black text-gray-900 leading-[1.05] tracking-tight">
              Curated with love<br />
              for your <span className="text-pink-400 font-serif italic">baby's journey.</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-lg leading-relaxed">
              Anuoluwa Babiesnest utilizes state-of-the-art recommendation indicators to match your little one's rapid development stage. No guess work, just premium parent support.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link to="/shop">
                <button className="bg-pink-500 hover:bg-pink-600 text-white rounded-2xl h-16 px-10 text-base font-bold shadow-lg shadow-pink-200 hover:shadow-pink-300 flex items-center gap-2 transition-all active:scale-[0.98]">
                  Start Exploring
                </button>
              </Link>
              <a href="#app_download">
                <button className="bg-white hover:bg-gray-50 text-gray-800 border border-gray-150 rounded-2xl h-16 px-8 text-sm font-bold flex items-center gap-2 transition-all active:scale-[0.98]">
                  <Smartphone size={16} /> Get the Mobile App
                </button>
              </a>
            </div>
          </motion.div>

          <div className="relative aspect-square max-w-md mx-auto hidden lg:block">
            <div className="absolute inset-0 bg-pink-200 rounded-[3rem] rotate-6 transform scale-95 opacity-50 blur-lg" />
            <img
              src="https://images.unsplash.com/photo-1544126592-807daf21565c?auto=format&fit=crop&q=80&w=800"
              alt="Baby smiling playing with parenting toys"
              className="w-full h-full object-cover rounded-[3rem] shadow-2xl rotate-2 relative z-10 border-4 border-white"
            />
          </div>
        </div>
      </section>

      {/* Security Phishing Reminder Section */}
      {isSecurityVisible && (
        <div className="container mx-auto px-6 z-20 relative -mt-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-amber-50/90 border border-amber-200/80 backdrop-blur-md rounded-3xl p-5 md:p-6 flex items-start justify-between gap-6 shadow-sm"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-600 shrink-0 shadow-xs">
                <ShieldAlert size={20} className="stroke-[2.5]" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-amber-950 text-sm flex items-center gap-2">
                  Security reminder & Fraud Awareness Notice
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-ping" />
                </h4>
                <p className="text-xs text-amber-900 leading-relaxed max-w-4xl">
                  Please be wary of scam messages, fake SMS notifications and suspicious links. Anuoluwa Babiesnest will <strong>never ask for extra shipping fees, credit balance updates, or secret card pins</strong> via email or text messages. Direct all payment operations solely through our secure online gateway.
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                setIsSecurityVisible(false);
                toast.info("Security alert dismissed. Stay safe!");
              }}
              className="w-8 h-8 rounded-full hover:bg-amber-100 text-amber-800 flex items-center justify-center transition-all shrink-0"
              title="Acknowledge safety update"
            >
              <X size={15} />
            </button>
          </motion.div>
        </div>
      )}

      {/* Personalized Recommendations */}
      <div className="container mx-auto px-6">
        <RecommendedProducts title="Recommended for You" limit={4} />
      </div>

      {/* Why Choose Us - Corporate trust indicator badge row */}
      <section className="container mx-auto px-6 pt-4">
        <div className="bg-white rounded-[2.5rem] p-8 md:p-10 border border-gray-150 shadow-xs grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          <div className="space-y-2">
            <span className="text-3xl">🛡️</span>
            <h4 className="font-bold text-gray-900 text-sm">Secure privacy</h4>
            <p className="text-[11px] text-gray-400">No profile harvesting</p>
          </div>
          <div className="space-y-2">
            <span className="text-3xl">💳</span>
            <h4 className="font-bold text-gray-900 text-sm">Safe payments</h4>
            <p className="text-[11px] text-gray-400">PCI DSS gateway</p>
          </div>
          <div className="space-y-2">
            <span className="text-3xl">🚚</span>
            <h4 className="font-bold text-gray-900 text-sm">Delivery guarantee</h4>
            <p className="text-[11px] text-gray-400">Delayed package refunds</p>
          </div>
          <div className="space-y-2">
            <span className="text-3xl">✨</span>
            <h4 className="font-bold text-gray-900 text-sm">90-Day Returns</h4>
            <p className="text-[11px] text-gray-400">Hassle-free infant size swaps</p>
          </div>
        </div>
      </section>

      {/* Dynamic Tab Filter Section: Best-Sellers, 5-Star Rated, New In */}
      <section className="container mx-auto px-6 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-gray-100">
          <div className="space-y-1">
            <span className="text-[10px] text-pink-500 font-extrabold uppercase tracking-widest block font-display">Anuoluwa Premium Selects</span>
            <h2 className="text-4xl font-display font-bold">Curated <span className="text-pink-400">E-Commerce Tabs</span></h2>
          </div>

          {/* Interactive Toggle Pill Button Bar */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-gray-100 rounded-3xl border border-gray-200/50 w-max">
            <button
              onClick={() => setActiveTab("bestsellers")}
              className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === "bestsellers"
                  ? "bg-white text-gray-900 shadow-sm border border-gray-200"
                  : "text-gray-500 hover:text-gray-900"
              }`}
            >
              <Flame size={12} className={activeTab === "bestsellers" ? "text-orange-500 fill-orange-500 animate-pulse" : ""} />
              Best-Selling Items
            </button>
            <button
              onClick={() => setActiveTab("five_star")}
              className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === "five_star"
                  ? "bg-white text-gray-900 shadow-sm border border-gray-200"
                  : "text-gray-500 hover:text-gray-900"
              }`}
            >
              <Award size={12} className={activeTab === "five_star" ? "text-yellow-500 fill-yellow-500" : ""} />
              5-Star Rated
            </button>
            <button
              onClick={() => setActiveTab("new_in")}
              className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === "new_in"
                  ? "bg-white text-gray-900 shadow-sm border border-gray-200"
                  : "text-gray-500 hover:text-gray-900"
              }`}
            >
              <Clock size={12} className={activeTab === "new_in" ? "text-blue-500" : ""} />
              New In List
            </button>
          </div>
        </div>

        {/* Selected Tab Grid Listing */}
        <AnimatePresence mode="popLayout">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {getFilteredProducts().map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-6 space-y-12">
        <h2 className="text-4xl font-display font-bold">Browse by <span className="text-pink-400">Category</span></h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {["Maternity", "Baby Care", "Toys", "Feeding", "Baby Fashion", "Pregnancy Care"].map((cat) => (
            <Link 
              key={cat} 
              to={`/shop?category=${cat}`}
              className="bg-white p-8 rounded-3xl border border-gray-100 text-center hover:border-pink-200 hover:bg-pink-50/30 transition-all group shadow-xs"
            >
              <h3 className="font-bold text-gray-700 group-hover:text-pink-500 transition-colors uppercase text-xs tracking-widest">{cat}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* App Download Center Promotion Banner (Get the App) */}
      <section id="app_download" className="container mx-auto px-6 z-10 relative">
        <div className="bg-[#FFFDFE] border border-pink-150/50 rounded-[3rem] p-8 md:p-12 lg:p-16 shadow-lg overflow-hidden relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="absolute top-0 right-0 w-96 h-96 bg-pink-100/30 rounded-full blur-3xl pointer-events-none" />
          
          <div className="lg:col-span-7 space-y-8 relative z-10">
            <span className="text-[10px] text-pink-600 font-extrabold uppercase tracking-widest bg-pink-50/80 border border-pink-200 px-3 py-1 rounded-full w-max flex items-center gap-1.5">
              <Smartphone size={13} /> Secure Parenting App
            </span>
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 leading-tight">
                Get the <span className="text-pink-400">Babiesnest App</span>
              </h2>
              <p className="text-sm text-gray-500 leading-relaxed max-w-xl">
                Stay updated on-the-go with custom alarms tailored for busy parents! Bind your active account and enjoy instant price drop alerts, live tracking updates and exclusive coupons.
              </p>
            </div>

            {/* Feature List of App Alerts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl text-xs font-semibold text-gray-700">
              <div className="flex items-center gap-2.5 p-3.5 bg-white border border-gray-150 rounded-2xl">
                <div className="w-7 h-7 rounded-xl bg-pink-100/50 flex items-center justify-center text-pink-500 shrink-0">📉</div>
                <span>Price-drop alerts instantly</span>
              </div>
              <div className="flex items-center gap-2.5 p-3.5 bg-white border border-gray-150 rounded-2xl">
                <div className="w-7 h-7 rounded-xl bg-pink-100/50 flex items-center justify-center text-pink-500 shrink-0">📦</div>
                <span>Track infant bundle status</span>
              </div>
              <div className="flex items-center gap-2.5 p-3.5 bg-white border border-gray-150 rounded-2xl">
                <div className="w-7 h-7 rounded-xl bg-pink-100/50 flex items-center justify-center text-pink-500 shrink-0">🔒</div>
                <span>Faster & secure 1-tap checkout</span>
              </div>
              <div className="flex items-center gap-2.5 p-3.5 bg-white border border-gray-150 rounded-2xl">
                <div className="w-7 h-7 rounded-xl bg-pink-100/50 flex items-center justify-center text-pink-500 shrink-0">⚠️</div>
                <span>Low stock items alerts</span>
              </div>
              <div className="flex items-center gap-2.5 p-3.5 bg-white border border-gray-150 rounded-2xl">
                <div className="w-7 h-7 rounded-xl bg-pink-100/50 flex items-center justify-center text-pink-500 shrink-0">🎟️</div>
                <span>Coupons & voucher alerts</span>
              </div>
              <div className="flex items-center gap-2.5 p-3.5 bg-white border border-gray-150 rounded-2xl">
                <div className="w-7 h-7 rounded-xl bg-pink-100/50 flex items-center justify-center text-pink-500 shrink-0">📱</div>
                <span>Exclusive offers and free gifts</span>
              </div>
            </div>

            {/* Interactive simulator controls */}
            <div className="p-5 bg-pink-50/40 rounded-3xl border border-pink-100/40 space-y-4">
              <h4 className="text-xs font-extrabold text-pink-600 uppercase tracking-wider">Try App Alarm Simulation sandbox:</h4>
              <div className="flex flex-wrap gap-2.5">
                <button 
                  onClick={() => triggerSimulation("price")}
                  className="px-3.5 py-2 bg-white hover:bg-pink-100/50 border border-pink-100 rounded-xl text-[11px] font-bold text-gray-700 transition-colors"
                >
                  📉 Price Drop Trigger
                </button>
                <button 
                  onClick={() => triggerSimulation("stock")}
                  className="px-3.5 py-2 bg-white hover:bg-pink-100/50 border border-pink-100 rounded-xl text-[11px] font-bold text-gray-700 transition-colors"
                >
                  ⚠️ Low Stock Warn
                </button>
                <button 
                  onClick={() => triggerSimulation("coupon")}
                  className="px-3.5 py-2 bg-white hover:bg-pink-100/50 border border-pink-100 rounded-xl text-[11px] font-bold text-gray-700 transition-colors"
                >
                  🎟️ Coupon Drop Alert
                </button>
              </div>
            </div>
          </div>

          {/* Graphics App Panel Display */}
          <div className="lg:col-span-5 flex justify-center relative">
            <div className="w-64 h-[450px] bg-gray-900 rounded-[2.5rem] p-3 shadow-2xl border-4 border-gray-800 relative select-none">
              <div className="w-24 h-4 bg-gray-800 rounded-b-xl absolute top-0 left-1/2 -translate-x-1/2 z-20 flex items-center justify-around px-1">
                <span className="w-1.5 h-1.5 bg-gray-900 rounded-full" />
                <span className="w-4 h-1 bg-gray-900 rounded-full" />
              </div>
              
              {/* Inner screen simulated content */}
              <div className="w-full h-full bg-pink-50/60 rounded-[2rem] overflow-hidden relative flex flex-col justify-between p-4 pt-6">
                
                {/* Simulated notifications space */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[9px] text-gray-400 font-bold px-1 font-mono">
                    <span>Babiesnest Mobile</span>
                    <span>12:00 PM</span>
                  </div>

                  <div className="bg-white/90 backdrop-blur-md p-2.5 rounded-xl border border-pink-200/50 shadow-sm text-[10px] space-y-1">
                    <span className="font-bold text-pink-500 uppercase text-[8px] tracking-wider block">Exclusive Deal Dropped!</span>
                    <p className="text-gray-700">🚚 Free Shipping fully active on your stroller checkout basket.</p>
                  </div>

                  <div className="bg-white/90 backdrop-blur-md p-2.5 rounded-xl border border-pink-200/50 shadow-sm text-[10px] space-y-1">
                    <span className="font-bold text-pink-500 uppercase text-[8px] tracking-wider block font-sans">Security Check</span>
                    <p className="text-gray-700">🔒 Bio-ID Authenticated. Safety protocol validated.</p>
                  </div>
                </div>

                {/* Handheld mockup buttons */}
                <div className="space-y-2">
                  <div className="p-3 bg-pink-500 text-white rounded-xl text-center text-xs font-bold shadow-md shadow-pink-100">
                    Get App Coupons
                  </div>
                  <div className="flex gap-1.5">
                    <div className="flex-1 py-1 px-1 bg-gray-900 text-white rounded-lg text-center text-[7px] font-mono leading-none flex flex-col items-center justify-center">
                      <span>Apple iOS</span>
                      <strong className="text-[8px]">App Store</strong>
                    </div>
                    <div className="flex-1 py-1 px-1 bg-gray-900 text-white rounded-lg text-center text-[7px] font-mono leading-none flex flex-col items-center justify-center">
                      <span>Android OS</span>
                      <strong className="text-[8px]">Google Play</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Dynamic Simulated Notification Modal Overlay */}
      <AnimatePresence>
        {isAppSimOpen && (
          <div className="fixed inset-0 z-[110] flex items-end sm:items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAppSimOpen(false)}
              className="fixed inset-0 bg-gray-900/60 backdrop-blur-xs"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="bg-gray-900 text-white w-full max-w-sm rounded-[2rem] border border-gray-800 shadow-2xl p-6 z-10 space-y-6 select-none relative"
            >
              <div className="flex items-center justify-between border-b border-gray-800 pb-3">
                <div className="flex items-center gap-2 text-xs text-pink-400 font-bold uppercase tracking-wider">
                  <Bell size={13} className="animate-bounce" />
                  <span>Push Alert Simulator</span>
                </div>
                <button
                  onClick={() => setIsAppSimOpen(false)}
                  className="w-7 h-7 rounded-full bg-gray-800 text-gray-400 hover:text-white flex items-center justify-center transition-colors"
                >
                  <X size={14} />
                </button>
              </div>

              {/* Handheld simulator screen graphics representation */}
              <div className="p-5 bg-gray-950 rounded-2xl border border-gray-800 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-pink-500/10 rounded-xl flex items-center justify-center text-pink-400 shrink-0">
                    {simAlertType === "price" && "📉"}
                    {simAlertType === "stock" && "⚠️"}
                    {simAlertType === "coupon" && "🎉"}
                  </div>
                  <div>
                    <h5 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest leading-none">Anuoluwa Babiesnest</h5>
                    <strong className="text-xs text-white">Live App notification</strong>
                  </div>
                </div>
                <p className="text-xs font-medium text-gray-100 leading-relaxed font-sans bg-gray-900 p-3.5 rounded-xl border border-gray-800">
                  {simAlertMessage}
                </p>
              </div>

              <div className="space-y-2">
                <button
                  onClick={() => {
                    setIsAppSimOpen(false);
                    toast.success("Navigated to target simulator promo successfully!");
                  }}
                  className="w-full h-11 bg-pink-500 hover:bg-pink-600 text-white text-xs font-bold rounded-xl transition-all"
                >
                  Acknowledge and View Deal Info
                </button>
                <button
                  onClick={() => setIsAppSimOpen(false)}
                  className="w-full h-11 bg-gray-800 hover:bg-gray-750 text-gray-300 text-xs font-bold rounded-xl transition-all"
                >
                  Dismiss Alarm
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
