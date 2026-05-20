import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, User, Heart, Search, Menu, ShieldCheck, X, Sparkles, ArrowRight } from "lucide-react";
import { useCart } from "@/src/context/CartContext";
import { useAuth } from "@/src/context/AuthContext";
import { useWishlist } from "@/src/context/WishlistContext";
import { useProducts } from "@/src/context/ProductContext";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const { cartCount } = useCart();
  const { user, isAdmin } = useAuth();
  const { wishlist } = useWishlist();
  const { products } = useProducts();
  const navigate = useNavigate();

  // Dialog state managers
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Clean lookup results
  const filteredResults = searchQuery.trim() === "" 
    ? []
    : products.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      );

  // Close menus on path transition
  useEffect(() => {
    setIsMenuOpen(false);
    setIsSearchOpen(false);
    setSearchQuery("");
  }, [window.location.pathname]);

  return (
    <>
      <nav className="fixed top-9 left-0 right-0 bg-white/80 backdrop-blur-md z-40 border-b border-gray-100 font-sans">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="text-pink-500 font-bold text-xl">A</span>
            </div>
            <span className="font-bold text-xl tracking-tight text-gray-900">
              ANUOLUWA <span className="text-pink-400">BABIESNEST</span>
            </span>
          </Link>

          {/* Large desktop category links */}
          <div className="hidden lg:flex items-center gap-8">
            <Link to="/shop" className="text-sm font-bold text-gray-550 hover:text-pink-500 transition-colors uppercase tracking-wider text-[11px]">Shop All</Link>
            <Link to="/shop?category=maternity" className="text-sm font-bold text-gray-655 hover:text-pink-500 transition-colors uppercase tracking-wider text-[11px]">Maternity</Link>
            <Link to="/shop?category=baby" className="text-sm font-bold text-gray-550 hover:text-pink-500 transition-colors uppercase tracking-wider text-[11px]">Baby Care</Link>
            <Link to="/shop?category=toys" className="text-sm font-bold text-gray-550 hover:text-pink-500 transition-colors uppercase tracking-wider text-[11px]">Toys</Link>
            <Link to="/shop?category=feeding" className="text-sm font-bold text-gray-550 hover:text-pink-500 transition-colors uppercase tracking-wider text-[11px]">Feeding</Link>
          </div>

          <div className="flex items-center gap-4 sm:gap-5">
            {/* Live Search Trigger */}
            <button 
              onClick={() => setIsSearchOpen(true)}
              className="text-gray-500 hover:text-pink-500 transition-colors h-10 w-10 flex items-center justify-center rounded-full hover:bg-gray-55"
              title="Search baby products catalog"
            >
              <Search size={21} />
            </button>

            {/* Wishlist Indicators with dynamic counters */}
            <Link 
              to="/wishlist" 
              className="text-gray-500 hover:text-pink-500 transition-colors relative h-10 w-10 flex items-center justify-center rounded-full hover:bg-gray-55"
              title="View saved favourites list"
            >
              <Heart size={21} className={wishlist.length > 0 ? "text-pink-500 fill-pink-500" : ""} />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 bg-pink-500 text-white text-[9px] font-extrabold w-4 h-4 flex items-center justify-center rounded-full shadow-sm">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Basket Cart with count overlays */}
            <Link 
              to="/cart" 
              className="text-gray-500 hover:text-pink-500 transition-colors relative h-10 w-10 flex items-center justify-center rounded-full hover:bg-gray-55"
              title="View my bag cart"
            >
              <ShoppingCart size={21} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Admin Action Badge */}
            {isAdmin && (
              <Link 
                to="/admin" 
                className="hidden sm:flex text-pink-500 hover:text-pink-600 bg-pink-50 px-3 h-9 rounded-full items-center gap-1.5 text-[11px] font-extrabold tracking-wide uppercase transition-all hover:scale-105 border border-pink-100"
              >
                <ShieldCheck size={14} className="shrink-0" /> Admin
              </Link>
            )}

            {/* Customer dashboard icon */}
            <Link 
              to={user ? "/dashboard" : "/login"} 
              className="text-gray-500 hover:text-pink-500 transition-colors h-10 w-10 flex items-center justify-center rounded-full hover:bg-gray-50"
              title="Logged user profile"
            >
              <User size={21} />
            </Link>

            {/* Mobile Hamburger menu */}
            <button 
              onClick={() => setIsMenuOpen(true)}
              className="lg:hidden text-gray-901 h-10 w-10 flex items-center justify-center rounded-full hover:bg-gray-50 transition-all"
              title="Show sidebar directories dropdown"
            >
              <Menu size={23} />
            </button>
          </div>
        </div>
      </nav>

      {/* RENDER DYNAMIC LIVE SEARCH MODAL */}
      <AnimatePresence>
        {isSearchOpen && (
          <div className="fixed inset-0 z-[120] flex items-start justify-center pt-24 px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSearchOpen(false)}
              className="fixed inset-0 bg-gray-900/70 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl border border-gray-150 overflow-hidden z-10 p-6 md:p-8 space-y-6"
            >
              <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-pink-500 flex items-center gap-1">
                  <Sparkles size={11} className="fill-pink-500" /> Real-Time Search Registry
                </span>
                <button 
                  onClick={() => setIsSearchOpen(false)}
                  className="w-8 h-8 rounded-full bg-gray-50 hover:bg-red-50 text-gray-400 hover:text-red-500 flex items-center justify-center transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  autoFocus
                  placeholder="Type to search newborn onesies, monitors, toys, or maternity gear..."
                  className="w-full h-14 bg-gray-50 border border-gray-100 rounded-2xl pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500/20 focus:bg-white text-gray-900 font-medium"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Render dynamic inline listings */}
              <div className="max-h-80 overflow-y-auto divide-y divide-gray-100 pr-1 select-none">
                {searchQuery.trim() === "" ? (
                  <div className="py-12 text-center text-gray-400 space-y-2">
                    <Search size={32} className="mx-auto text-gray-300 stroke-[1.5]" />
                    <p className="text-xs font-semibold">Ready to find anything for parent & child.</p>
                  </div>
                ) : filteredResults.length === 0 ? (
                  <div className="py-12 text-center text-gray-400 space-y-1">
                    <p className="text-xs font-bold text-gray-800">No baby products matched "{searchQuery}"</p>
                    <p className="text-[11px]">Modify spelling or try category words like "Fashion" or "Toys".</p>
                  </div>
                ) : (
                  filteredResults.map(p => (
                    <div 
                      key={p.id}
                      onClick={() => {
                        setIsSearchOpen(false);
                        navigate(`/product/${p.id}`);
                      }}
                      className="py-3 flex items-center justify-between gap-4 group cursor-pointer hover:bg-gray-55 rounded-xl px-3 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <img src={p.image} className="w-11 h-11 object-cover rounded-xl border border-gray-150" alt={p.name} />
                        <div>
                          <h4 className="font-bold text-sm text-gray-900 group-hover:text-pink-500 transition-colors">{p.name}</h4>
                          <span className="text-[9px] uppercase tracking-wider text-pink-500 font-extrabold">{p.category}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <strong className="text-sm font-extrabold text-gray-900">₦{p.price.toLocaleString()}</strong>
                        <span className="text-[10px] text-gray-400 block font-bold flex items-center justify-end gap-1">
                          View <ArrowRight size={10} />
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* RENDER MOBILE DRAWER MENU OVERLAY */}
      <AnimatePresence>
        {isMenuOpen && (
          <div className="fixed inset-0 z-[150] flex justify-end">
            {/* Dark backdrops */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-gray-900/60 backdrop-blur-xs"
            />

            {/* Sliding menu rails */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="relative bg-white w-full max-w-sm h-full shadow-2xl p-8 flex flex-col justify-between overflow-y-auto"
            >
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <span className="text-pink-500 font-extrabold font-display text-sm tracking-widest uppercase">Directories</span>
                  <button 
                    onClick={() => setIsMenuOpen(false)}
                    className="w-10 h-10 rounded-full bg-gray-55 hover:bg-red-50 text-gray-400 hover:text-red-500 flex items-center justify-center transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="space-y-4">
                  <Link 
                    to="/shop" 
                    className="block text-xl font-bold text-gray-900 hover:text-pink-500 py-2 border-b border-gray-50"
                  >
                    Shop All Baby Products
                  </Link>
                  <Link 
                    to="/shop?category=maternity" 
                    className="block text-lg font-bold text-gray-600 hover:text-pink-500 py-1"
                  >
                    Maternity Gear
                  </Link>
                  <Link 
                    to="/shop?category=baby" 
                    className="block text-lg font-bold text-gray-600 hover:text-pink-500 py-1"
                  >
                    Baby Care Essentials
                  </Link>
                  <Link 
                    to="/shop?category=toys" 
                    className="block text-lg font-bold text-gray-600 hover:text-pink-500 py-1"
                  >
                    Educational Toys
                  </Link>
                  <Link 
                    to="/shop?category=feeding" 
                    className="block text-lg font-bold text-gray-600 hover:text-pink-500 py-1"
                  >
                    Silicone Feeding
                  </Link>
                  <Link 
                    to="/wishlist" 
                    className="block text-lg font-bold text-gray-600 hover:text-pink-500 py-1 flex items-center justify-between"
                  >
                    Wishlist/Favourites
                    {wishlist.length > 0 && <span className="bg-pink-100 text-pink-650 rounded-md text-xs font-bold px-2 py-0.5">{wishlist.length}</span>}
                  </Link>
                </div>
              </div>

              {/* Drawer footer panel status */}
              <div className="border-t border-gray-100 pt-6 space-y-4 font-sans">
                {isAdmin && (
                  <Link 
                    to="/admin" 
                    className="flex text-pink-600 hover:text-white hover:bg-pink-500 border border-pink-200 justify-center font-bold px-4 py-3 bg-pink-50 rounded-xl text-xs tracking-widest uppercase transition-all"
                  >
                    <ShieldCheck size={16} className="mr-2 animate-pulse" /> Admin Dashboard Active
                  </Link>
                )}

                <Link 
                  to={user ? "/dashboard" : "/login"} 
                  className="flex text-white justify-center font-bold px-4 py-3 bg-gray-955 hover:bg-pink-500 rounded-xl text-xs tracking-widest uppercase transition-all"
                >
                  <User size={16} className="mr-2" /> {user ? "My Dashboard" : "Customer Login"}
                </Link>

                <p className="text-[10px] text-gray-400 font-medium text-center">ANUOLUWA BABIESNEST © 2026</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
