import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { 
  ShieldCheck, 
  CreditCard, 
  Truck, 
  ArrowUp, 
  Lock, 
  Leaf, 
  AlertTriangle,
  QrCode,
  CheckCircle
} from "lucide-react";

export default function Footer() {
  const [showScrollToTop, setShowScrollToTop] = useState(false);

  useEffect(() => {
    const checkScrollHeight = () => {
      if (window.scrollY > 400) {
        setShowScrollToTop(true);
      } else {
        setShowScrollToTop(false);
      }
    };
    window.addEventListener("scroll", checkScrollHeight);
    return () => window.removeEventListener("scroll", checkScrollHeight);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-gray-50 border-t border-gray-150 pt-16 pb-12 font-sans relative">
      <div className="container mx-auto px-6 max-w-6xl space-y-16">
        
        {/* Why Choose Us - Security Privacy Safe Payments Delivery Guarantee Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-gray-200">
          <div className="flex items-start gap-4 p-5 rounded-3xl bg-white border border-gray-100 shadow-xs hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-2xl bg-pink-50 flex items-center justify-center text-pink-500 shrink-0">
              <Lock size={20} />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-gray-900 text-sm">Secure Privacy Ensured</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                Your data security is our top policy priority. We encrypt all profile credentials and keep child metrics anonymous.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-5 rounded-3xl bg-white border border-gray-100 shadow-xs hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-2xl bg-pink-50 flex items-center justify-center text-pink-500 shrink-0">
              <CreditCard size={20} />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-gray-900 text-sm">100% Safe Payments</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                Checkout securely via encrypted cards or local instant transfer. Certified PCI-DSS gateway protection on baby goods.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-5 rounded-3xl bg-white border border-gray-100 shadow-xs hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-2xl bg-pink-50 flex items-center justify-center text-pink-500 shrink-0">
              <Truck size={20} />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-gray-900 text-sm">Fulfillment Guarantee</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                Full refund or replacement on any delayed cargo, misplaced custom orders, or transit baby bottle issues instantly.
              </p>
            </div>
          </div>
        </div>

        {/* Corporate Directories Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          
          {/* Column 1: Company Info */}
          <div className="space-y-4">
            <span className="text-[10px] uppercase tracking-widest font-extrabold text-pink-500 block">Company info</span>
            <ul className="space-y-2.5 text-xs text-gray-500 font-medium">
              <li><Link to="/shop" className="hover:text-pink-500 transition-colors">About Babiesnest Ltd</Link></li>
              <li className="flex items-center gap-1.5 grayscale hover:grayscale-0 transition-all cursor-pointer text-green-600 font-bold">
                <Leaf size={12} />
                <span>Tree Planting Program</span>
              </li>
              <li><a href="#press" className="hover:text-pink-500 transition-colors">Affiliate & Influencer Program</a></li>
              <li><a href="#careers" className="hover:text-pink-500 transition-colors">Careers & Internship</a></li>
              <li><a href="#about" className="hover:text-pink-500 transition-colors">Press Releases</a></li>
              <li><a href="#contact" className="hover:text-pink-500 transition-colors">Contact Corporate HQ</a></li>
            </ul>
          </div>

          {/* Column 2: Customer Service */}
          <div className="space-y-4">
            <span className="text-[10px] uppercase tracking-widest font-extrabold text-pink-500 block">Customer service</span>
            <ul className="space-y-2.5 text-xs text-gray-500 font-medium">
              <li><a href="#returns" className="hover:text-pink-500 transition-colors font-bold text-gray-800">Return and refund policy</a></li>
              <li><a href="#shipping" className="hover:text-pink-500 transition-colors">Shipping Information</a></li>
              <li><a href="#ip" className="hover:text-pink-500 transition-colors">Intellectual Property Policy</a></li>
              <li><a href="#scam" className="hover:text-pink-500 transition-colors text-amber-600 flex items-center gap-1 font-bold">
                <AlertTriangle size={12} /> Report Suspicious Activity
              </a></li>
              <li><a href="#help" className="hover:text-pink-500 transition-colors">Support Center & FAQ</a></li>
              <li><a href="#safety" className="hover:text-pink-500 transition-colors">Safety Center Hub</a></li>
              <li><a href="#protection" className="hover:text-pink-500 transition-colors">Babiesnest Purchase Protection</a></li>
            </ul>
          </div>

          {/* Column 3: Partner Info */}
          <div className="space-y-4">
            <span className="text-[10px] uppercase tracking-widest font-extrabold text-pink-500 block">Partner & Supply</span>
            <ul className="space-y-2.5 text-xs text-gray-500 font-medium">
              <li><a href="#partners" className="hover:text-pink-500 transition-colors">Sell on Babiesnest Market</a></li>
              <li><a href="#logistics" className="hover:text-pink-500 transition-colors">Express Logistics Partners</a></li>
              <li><a href="#wholesale" className="hover:text-pink-500 transition-colors">Wholesale Baby Products</a></li>
              <li><a href="#affiliate" className="hover:text-pink-500 transition-colors">Join Elite Brand Ambassador</a></li>
            </ul>
          </div>

          {/* Column 4: App Download Center QR Code */}
          <div className="space-y-4">
            <span className="text-[10px] uppercase tracking-widest font-extrabold text-pink-500 block">Babiesnest Mobile App</span>
            <div className="p-4 bg-white border border-gray-150 rounded-3xl space-y-3 shadow-xs">
              <div className="flex items-center gap-2">
                <div className="p-1 bg-pink-50 rounded-lg">
                  <QrCode size={28} className="text-pink-500" />
                </div>
                <div>
                  <h5 className="text-[11px] font-bold text-gray-800">Scan to Download</h5>
                  <p className="text-[9px] text-gray-400">Exclusive coupons alerts</p>
                </div>
              </div>
              <div className="flex gap-2">
                <span className="flex-1 py-1.5 bg-gray-900 text-white rounded-lg flex items-center justify-center text-[9px] font-bold font-mono">App Store</span>
                <span className="flex-1 py-1.5 bg-gray-900 text-white rounded-lg flex items-center justify-center text-[9px] font-bold font-mono">Google Play</span>
              </div>
            </div>
          </div>

        </div>

        {/* Accepted Payment badges (Verve, Visa, Mastercard, AMEX, Discover, Maestro, Diners Club, JCB, Apple Pay, Google Pay, OPay) */}
        <div className="space-y-6 pt-10 border-t border-gray-200">
          <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
            <div className="space-y-1.5">
              <span className="text-[10px] uppercase tracking-wider font-extrabold text-gray-400 block font-display">Payment methods supported</span>
              <div className="flex flex-wrap gap-2">
                {["Verve card", "Visa", "Mastercard", "AMEX", "Discover", "Maestro", "DC", "JCB", "Apple Pay", "Google Pay", "OPay transfer"].map((pay) => (
                  <span 
                    key={pay} 
                    className="px-2.5 py-1 text-[9px] font-bold text-gray-600 bg-white border border-gray-150 rounded-lg uppercase tracking-wider hover:bg-pink-50 hover:text-pink-600 hover:border-pink-200 cursor-default transition-all"
                  >
                    {pay}
                  </span>
                ))}
              </div>
            </div>

            {/* Security Certification badges */}
            <div className="space-y-1.5">
              <span className="text-[10px] uppercase tracking-wider font-extrabold text-gray-400 block font-display">Security certifications</span>
              <div className="flex flex-wrap gap-2">
                {["PCI DSS Certified", "Visa Secure", "Mastercard ID Check", "SafeKey Verify", "Discover Protect", "JCB J/Secure", "APWG Anti-Scam"].map((cert) => (
                  <span 
                    key={cert} 
                    className="px-2.5 py-1 text-[9px] font-extrabold text-green-700 bg-green-50/70 border border-green-200/50 rounded-lg uppercase tracking-wider hover:bg-green-100 transition-all flex items-center gap-1 cursor-default"
                  >
                    <CheckCircle size={10} className="stroke-[2.5]" /> {cert}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Legal links, dynamic alerts warning & legal copyright */}
        <div className="pt-10 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-6 text-[11px] text-gray-400 font-medium">
          <div className="flex flex-wrap justify-center md:justify-start gap-4 md:gap-6">
            <span>© 2022-2026 Whaleco Inc. & Anuoluwa Babiesnest Ltd.</span>
            <a href="#terms" className="hover:text-pink-500 transition-colors">Terms of use</a>
            <a href="#privacy" className="hover:text-pink-500 transition-colors">Privacy policy</a>
            <a href="#choices" className="hover:text-pink-500 transition-colors">Your privacy choices</a>
            <a href="#ad" className="hover:text-pink-500 transition-colors underline">Ad choices</a>
            <a href="#sitemap" className="hover:text-pink-500 transition-colors">Sitemap</a>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-amber-500 font-semibold bg-amber-50 px-3.5 py-1.5 border border-amber-200/60 rounded-full select-none">
            <ShieldCheck size={14} className="stroke-[2.5] text-amber-600 shrink-0" />
            <span>Anti-Scam Certified Gateway Active</span>
          </div>
        </div>

      </div>

      {/* Floating Scroll To Top button */}
      {showScrollToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 w-11 h-11 bg-pink-500 hover:bg-pink-600 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all z-40 animate-bounce active:scale-95 border border-pink-400"
          title="Scroll back to top"
        >
          <ArrowUp size={18} />
        </button>
      )}
    </footer>
  );
}
