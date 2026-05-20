import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Truck, ShieldCheck, RefreshCw, BadgePercent } from "lucide-react";

const PROMOS = [
  {
    icon: <Truck size={13} className="text-pink-400" />,
    text: "Free shipping on all orders",
    badge: "Limited-time offer"
  },
  {
    icon: <ShieldCheck size={13} className="text-pink-400" />,
    text: "Delivery guarantee",
    badge: "Refund for any issues"
  },
  {
    icon: <RefreshCw size={13} className="text-pink-400" />,
    text: "Return within 90 days",
    badge: "From purchase date"
  },
  {
    icon: <BadgePercent size={13} className="text-pink-400" />,
    text: "Price adjustment guarantee",
    badge: "Within 30 days"
  }
];

export default function TopPromoBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % PROMOS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-9 bg-gray-900 text-white z-50 flex items-center justify-between px-6 border-b border-gray-800 text-[11px] font-sans">
      {/* Desktop view: display all promos neatly spacedout */}
      <div className="hidden md:flex items-center justify-around w-full max-w-6xl mx-auto font-medium">
        {PROMOS.map((item, idx) => (
          <div key={idx} className="flex items-center gap-2 text-gray-300">
            {item.icon}
            <span>{item.text}</span>
            <span className="text-[9px] bg-pink-500/20 text-pink-400 px-1.5 py-0.5 rounded-md font-bold uppercase tracking-wider scale-90">
              {item.badge}
            </span>
          </div>
        ))}
      </div>

      {/* Mobile view: faded animated dynamic ticker */}
      <div className="flex md:hidden items-center justify-center w-full h-full relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-2 font-medium"
          >
            {PROMOS[index].icon}
            <span className="text-gray-200">{PROMOS[index].text}</span>
            <span className="text-[8px] bg-pink-500/20 text-pink-400 px-1.5 py-0.5 rounded font-extrabold uppercase">
              {PROMOS[index].badge}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
