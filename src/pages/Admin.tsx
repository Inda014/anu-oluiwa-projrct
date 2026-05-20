import { useEffect, useState, useRef } from "react";
import { useAuth } from "@/src/context/AuthContext";
import { useProducts } from "@/src/context/ProductContext";
import { useNavigate, Navigate } from "react-router-dom";
import { getAllOrdersAdmin, updateOrderStatusAdmin, Order } from "@/src/lib/orders";
import { 
  ShieldCheck, 
  Calendar, 
  MapPin, 
  Package, 
  ChevronDown, 
  RefreshCcw, 
  LogOut, 
  Lock, 
  ArrowLeft, 
  Plus, 
  Trash2, 
  UploadCloud, 
  Sparkles
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";

export default function Admin() {
  const { user, isAdmin, logout } = useAuth();
  const { products, addProduct, deleteProduct, resetProducts } = useProducts();
  const navigate = useNavigate();

  // Selected tab State
  const [activeTab, setActiveTab] = useState<"orders" | "products">("orders");

  // Orders State
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<Order["status"] | "All">("All");

  // Add Product Form States
  const [newProdName, setNewProdName] = useState("");
  const [newProdCategory, setNewProdCategory] = useState("Baby Care");
  const [newProdPrice, setNewProdPrice] = useState("");
  const [newProdDesc, setNewProdDesc] = useState("");
  const [newProdTags, setNewProdTags] = useState("");
  const [newProdImage, setNewProdImage] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isAdmin) return;
    async function loadAllOrders() {
      setLoading(true);
      try {
        const list = await getAllOrdersAdmin();
        setOrders(list);
      } catch (err) {
        toast.error("Failed to load systems order checklist");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadAllOrders();
  }, [isAdmin]);

  const handleStatusChange = async (orderId: string, newStatus: Order["status"]) => {
    try {
      const success = await updateOrderStatusAdmin(orderId, newStatus);
      if (success) {
        setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
        toast.success(`Order status updated to ${newStatus}`);
      } else {
        toast.error("Failed to update status");
      }
    } catch {
      toast.error("Operation failed");
    }
  };

  const calculateStats = () => {
    const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
    const pendingCount = orders.filter(o => o.status === "Pending").length;
    const processingCount = orders.filter(o => o.status === "Processing").length;
    const shippedCount = orders.filter(o => o.status === "Shipped").length;
    const deliveredCount = orders.filter(o => o.status === "Delivered").length;
    return { totalRevenue, pendingCount, processingCount, shippedCount, deliveredCount, count: orders.length };
  };

  // Handle uploaded picture as Base64 string for direct catalog visualization
  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        toast.error("Picture is too large. Choose an image under 2MB.");
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewProdImage(reader.result as string);
        toast.success("Product picture loaded successfully!");
      };
      reader.onerror = () => {
        toast.error("Failed to read image file");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName || !newProdPrice || !newProdDesc) {
      toast.error("Please fill in Name, Price, and Description fields!");
      return;
    }

    const parsedPrice = parseFloat(newProdPrice);
    if (isNaN(parsedPrice) || parsedPrice <= 0) {
      toast.error("Please provide a valid numerical price.");
      return;
    }

    // Default premium background if no image was provided
    const finalImage = newProdImage || "https://images.unsplash.com/photo-1515488764276-beab7607c1e6?auto=format&fit=crop&q=80&w=300";

    const tagList = newProdTags ? newProdTags.split(",").map(t => t.trim().toLowerCase()).filter(Boolean) : ["baby-care"];

    addProduct({
      name: newProdName,
      category: newProdCategory,
      price: parsedPrice,
      description: newProdDesc,
      image: finalImage,
      tags: tagList,
    });

    toast.success(`${newProdName} added completely to store lists!`);
    
    // Clear form inputs
    setNewProdName("");
    setNewProdPrice("");
    setNewProdDesc("");
    setNewProdTags("");
    setNewProdImage("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Restricted Access View
  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24 pb-12 bg-gray-50/50 px-6 font-sans">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white rounded-[2.5rem] p-10 shadow-xl border border-gray-100 text-center space-y-6"
        >
          <div className="mx-auto w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center text-red-500">
            <Lock size={30} />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-display font-bold text-gray-900">Access Restricted</h1>
            <p className="text-sm text-gray-500 leading-relaxed">
              Your logged-in account does not possess the administrator role necessary to view user sales.
            </p>
          </div>

          <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 text-left text-xs text-amber-900 space-y-2">
            <p className="font-bold">How to access this page:</p>
            <ul className="list-disc leading-relaxed ml-4 space-y-1">
              <li>Log in using Google OAuth with authorized admin developer email <strong className="text-gray-950 underline">iabdulafeez69@gmail.com</strong>.</li>
              <li>Or click the quick **Demo Admin** sandbox button on the login screen to instantly bypass the rule check database.</li>
            </ul>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => navigate("/login")}
              className="flex-1 h-12 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-xl text-sm transition-all"
            >
              Back to Login
            </button>
            <button
              onClick={() => navigate("/")}
              className="flex-1 h-12 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl text-sm transition-all"
            >
              Go to Home
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  const stats = calculateStats();
  const filteredOrders = filter === "All" ? orders : orders.filter(o => o.status === filter);

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#FCFCFD] font-sans">
      <div className="container mx-auto px-6 max-w-6xl space-y-12">
        {/* Admin Header Card */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[2.5rem] border border-gray-100 p-8 md:p-10 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] text-pink-600 font-extrabold uppercase tracking-widest bg-pink-50 px-3 py-1 rounded-full flex items-center gap-1">
                <ShieldCheck size={12} /> Root Administration Active
              </span>
            </div>
            <h1 className="text-3xl font-display font-bold text-gray-900 tracking-tight">System Management Hub</h1>
            <p className="text-sm text-gray-400 font-medium">Control infant products catalog registry and process incoming shipments.</p>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                resetProducts();
                toast.success("Standard product list restored");
              }}
              className="text-xs font-extrabold text-pink-500 hover:bg-pink-50 border border-pink-100 bg-white px-4 h-11 rounded-xl uppercase tracking-wider"
              title="Reset item catalog to standard preset default"
            >
              Reset Goods Catalog
            </button>
            <button
              onClick={() => navigate("/shop")}
              className="flex items-center gap-2 text-xs font-extrabold text-gray-600 hover:text-pink-500 px-4 h-11 rounded-xl bg-gray-50 hover:bg-pink-50 transition-all border border-gray-150"
            >
              <ArrowLeft size={14} /> Shop
            </button>
            <button
              onClick={async () => {
                await logout();
                toast.success("Log out completed");
                navigate("/");
              }}
              className="flex items-center gap-2 text-xs font-extrabold text-gray-500 hover:text-red-500 px-4 h-11 rounded-xl bg-gray-50 hover:bg-red-50/20 transition-all border border-gray-150"
            >
              <LogOut size={14} /> End Ops
            </button>
          </div>
        </motion.div>

        {/* Tab Selection Switches */}
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setActiveTab("orders")}
            className={`pb-4 px-6 text-sm font-extrabold uppercase tracking-widest transition-all ${
              activeTab === "orders"
                ? "border-b-2 border-pink-500 text-pink-500"
                : "text-gray-400 hover:text-gray-900"
            }`}
          >
            Fulfill Orders ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab("products")}
            className={`pb-4 px-6 text-sm font-extrabold uppercase tracking-widest transition-all ${
              activeTab === "products"
                ? "border-b-2 border-pink-500 text-pink-500"
                : "text-gray-400 hover:text-gray-900"
            }`}
          >
            Manage Baby Products ({products.length})
          </button>
        </div>

        {/* RENDER MASTER ORDERS FULFILLMENT PANEL TAB */}
        {activeTab === "orders" && (
          <div className="space-y-12">
            {/* Sales Metric Grid Section */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-2">
                <span className="text-[10px] uppercase font-extrabold text-gray-400 tracking-wider block">Gross Sales Volume</span>
                <div className="flex items-baseline justify-between">
                  <strong className="text-3xl font-display font-bold text-gray-900">₦{stats.totalRevenue.toLocaleString()}</strong>
                  <span className="text-xs text-green-500 font-bold bg-green-50 px-2 py-0.5 rounded-md">Live</span>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-2">
                <span className="text-[10px] uppercase font-extrabold text-gray-400 tracking-wider block">Pending Processing</span>
                <div className="flex items-baseline justify-between">
                  <strong className="text-3xl font-display font-bold text-amber-500">{stats.pendingCount}</strong>
                  <span className="text-xs text-amber-500 font-bold bg-amber-50 px-2 py-0.5 rounded-md">Waiting</span>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-2">
                <span className="text-[10px] uppercase font-extrabold text-gray-400 tracking-wider block">Active Shipments</span>
                <div className="flex items-baseline justify-between">
                  <strong className="text-3xl font-display font-bold text-blue-500">{stats.processingCount + stats.shippedCount}</strong>
                  <span className="text-xs text-blue-500 font-bold bg-blue-50 px-2 py-0.5 rounded-md">Transit</span>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-2">
                <span className="text-[10px] uppercase font-extrabold text-gray-400 tracking-wider block">Delivered Orders</span>
                <div className="flex items-baseline justify-between">
                  <strong className="text-3xl font-display font-bold text-green-500">{stats.deliveredCount}</strong>
                  <span className="text-xs text-green-500 font-bold bg-green-50 px-2 py-0.5 rounded-md">Complete</span>
                </div>
              </div>
            </div>

            {/* Filtration Header Bar */}
            <div className="flex flex-col md:flex-row gap-6 md:items-center justify-between border-t border-gray-100 pt-8">
              <div className="space-y-1">
                <h2 className="text-2xl font-display font-bold italic flex items-center gap-2">
                  Order Database Listings
                  <span className="w-2.5 h-2.5 bg-pink-400 rounded-full inline-block" />
                </h2>
                <p className="text-xs text-gray-400 font-medium">Filter, sort, and transition order shipments.</p>
              </div>

              <div className="flex flex-wrap items-center gap-2 bg-gray-100 p-1.5 rounded-2xl border border-gray-150 w-max">
                {(["All", "Pending", "Processing", "Shipped", "Delivered"] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => setFilter(s)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                      filter === s
                        ? "bg-white text-gray-900 shadow-sm border border-gray-200"
                        : "text-gray-500 hover:text-gray-900 hover:bg-gray-200"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Master Listings Area */}
            {loading ? (
              <div className="h-96 flex items-center justify-center bg-white rounded-[2.5rem] border border-gray-100">
                <div className="flex flex-col items-center gap-3">
                  <RefreshCcw className="animate-spin text-pink-400" size={32} />
                  <span className="text-xs font-bold text-gray-400">Loading master sales registry...</span>
                </div>
              </div>
            ) : filteredOrders.length === 0 ? (
              <div className="h-[25rem] bg-white border border-gray-100 rounded-[2.5rem] flex flex-col items-center justify-center text-center p-8 space-y-4 shadow-sm">
                <div className="w-16 h-16 bg-pink-50 rounded-full flex items-center justify-center text-pink-400 animate-pulse">
                  <Package size={28} />
                </div>
                <h3 className="text-2xl font-display font-bold text-gray-900 font-sans">No matching segment files</h3>
                <p className="text-xs text-gray-400 max-w-sm leading-relaxed">
                  No parent orders registry entries currently populate this category drawer.
                </p>
              </div>
            ) : (
              <div className="space-y-8">
                <AnimatePresence mode="popLayout">
                  {filteredOrders.map((order, orderIdx) => (
                    <motion.div
                      key={order.id}
                      layout
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ delay: orderIdx * 0.05 }}
                      className="bg-white rounded-[2.5rem] border border-gray-150 shadow-sm overflow-hidden"
                    >
                      {/* Order Administrative Bar */}
                      <div className="bg-gray-50/60 px-8 py-5 border-b border-gray-100 flex flex-wrap justify-between items-center gap-6">
                        <div className="space-y-1">
                          <div className="flex items-center gap-3 text-xs text-gray-400 font-bold">
                            <span>Ref ID: <strong className="text-gray-950 font-mono text-[11px]">{order.id}</strong></span>
                            <span>•</span>
                            <div className="flex items-center gap-1 font-medium text-gray-500">
                              <Calendar size={13} />
                              {new Date(order.createdAt).toLocaleDateString()}
                            </div>
                          </div>
                          
                          {/* Customer Summary */}
                          <div className="flex items-center gap-2 text-sm font-sans">
                            <span className="font-bold text-gray-900">{order.shippingAddress.fullName}</span>
                            <span className="text-gray-300">|</span>
                            <span className="text-xs font-bold text-pink-500 font-mono">{order.shippingAddress.phone}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-6">
                          <div className="text-right">
                            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Gross Sales</span>
                            <strong className="text-xl font-display font-bold text-pink-500">₦{order.total.toLocaleString()}</strong>
                          </div>

                          {/* Dropdown status switcher */}
                          <div className="relative group/select">
                            <select
                              value={order.status}
                              onChange={(e) => handleStatusChange(order.id, e.target.value as Order["status"])}
                              className={`appearance-none h-11 pl-4 pr-10 border rounded-xl text-xs font-bold font-display uppercase tracking-wider focus:outline-none focus:ring-2 focus:ring-pink-500/30 transition-all cursor-pointer ${
                                order.status === "Pending" ? "bg-amber-50 text-amber-800 border-amber-200" :
                                order.status === "Processing" ? "bg-blue-50 text-blue-800 border-blue-200" :
                                order.status === "Shipped" ? "bg-pink-50 text-pink-800 border-pink-200" :
                                "bg-green-50 text-green-800 border-green-200"
                              }`}
                            >
                              <option value="Pending">Pending</option>
                              <option value="Processing">Processing</option>
                              <option value="Shipped">Shipped</option>
                              <option value="Delivered">Delivered</option>
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-400">
                              <ChevronDown size={14} />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Body Content */}
                      <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                        
                        {/* Item list */}
                        <div className="md:col-span-2 space-y-4">
                          <span className="text-[10px] text-gray-400 uppercase tracking-widest font-extrabold block">Ordered Items</span>
                          <div className="divide-y divide-gray-100 font-sans">
                            {order.items.map(item => (
                              <div key={item.id} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                                <div className="flex items-center gap-3">
                                  <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-10 h-10 object-cover rounded-lg border border-gray-100"
                                  />
                                  <div>
                                    <h4 className="font-bold text-gray-900 text-sm leading-snug">{item.name}</h4>
                                    <span className="text-[10px] text-pink-500 font-extrabold uppercase tracking-wide bg-pink-50 px-2 py-0.5 rounded-md min-w-[50px] inline-block text-center mt-1">
                                      {item.category}
                                    </span>
                                  </div>
                                </div>

                                <div className="text-right text-xs">
                                  <span className="font-medium text-gray-400 block">Qty: <strong className="text-gray-900">{item.quantity}</strong></span>
                                  <span className="font-bold text-gray-900">₦{(item.price * item.quantity).toLocaleString()}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Fulfill Address visualizer */}
                        <div className="bg-gray-50/50 rounded-2xl p-6 border border-gray-100 space-y-4 h-full flex flex-col justify-between font-sans">
                          <div className="space-y-3">
                            <span className="text-[10px] text-gray-400 uppercase tracking-widest font-extrabold block">Fulfillment Target</span>
                            <div className="text-xs text-gray-600 leading-relaxed space-y-1">
                              <p><span className="font-medium text-gray-400">Shipping Name:</span> {order.shippingAddress.fullName}</p>
                              <p className="flex items-center gap-1 font-semibold">
                                <MapPin size={12} className="text-pink-400 shrink-0" />
                                {order.shippingAddress.address}, {order.shippingAddress.city}
                              </p>
                            </div>
                          </div>

                          {/* Micro progress graph */}
                          <div className="space-y-2">
                            <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
                              <div
                                className={`h-full transition-all duration-500 ${
                                  order.status === "Pending" ? "w-1/4 bg-amber-400" :
                                  order.status === "Processing" ? "w-2/4 bg-blue-400" :
                                  order.status === "Shipped" ? "w-3/4 bg-pink-400" :
                                  "w-full bg-green-500"
                                }`}
                              />
                            </div>
                            <div className="flex justify-between text-[10px] text-gray-400 font-extrabold uppercase tracking-wider">
                              <span className={order.status === "Pending" ? "text-amber-500" : ""}>Pending</span>
                              <span className={order.status === "Shipped" ? "text-pink-500" : ""}>Shipped</span>
                              <span className={order.status === "Delivered" ? "text-green-500" : ""}>Delivered</span>
                            </div>
                          </div>
                        </div>

                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        )}

        {/* RENDER MASTER PRODUCT CATALOG EDITOR TAB */}
        {activeTab === "products" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start font-sans">
            {/* ADD PRODUCT FORM */}
            <div className="bg-white rounded-[2.5rem] border border-gray-100 p-8 shadow-sm space-y-6">
              <div className="space-y-2 pb-4 border-b border-gray-100">
                <span className="text-[10px] text-pink-600 font-extrabold uppercase tracking-widest bg-pink-50 px-3 py-1 rounded-full flex items-center gap-1 w-max">
                  <Plus size={12} /> Add New Item
                </span>
                <h3 className="text-xl font-display font-medium text-gray-900">Baby Goods Creator</h3>
                <p className="text-xs text-gray-400 leading-relaxed">Expand catalog by inputting specs and uploading high-res product photos instantly.</p>
              </div>

              <form onSubmit={handleAddProductSubmit} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500">Product Name</label>
                  <input
                    type="text"
                    className="w-full h-11 bg-gray-50 border border-gray-100 rounded-xl px-4 text-xs focus:outline-none focus:ring-2 focus:ring-pink-500/20 focus:bg-white text-gray-900 font-medium"
                    placeholder="e.g. Memory foam baby seat"
                    value={newProdName}
                    onChange={(e) => setNewProdName(e.target.value)}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500">Category</label>
                    <div className="relative">
                      <select
                        className="w-full h-11 bg-gray-50 border border-gray-100 rounded-xl pr-10 pl-3 text-xs focus:outline-none focus:ring-2 focus:ring-pink-500/20 focus:bg-white text-gray-900 font-medium appearance-none"
                        value={newProdCategory}
                        onChange={(e) => setNewProdCategory(e.target.value)}
                      >
                        <option value="Maternity">Maternity</option>
                        <option value="Baby Care">Baby Care</option>
                        <option value="Toys">Toys</option>
                        <option value="Feeding">Feeding</option>
                        <option value="Baby Fashion">Baby Fashion</option>
                        <option value="Pregnancy Care">Pregnancy Care</option>
                      </select>
                      <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500">Price (₦)</label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-xs font-bold font-sans">₦</span>
                      <input
                        type="number"
                        min="1"
                        step="0.01"
                        className="w-full h-11 bg-gray-50 border border-gray-100 rounded-xl pl-8 pr-4 text-xs focus:outline-none focus:ring-2 focus:ring-pink-500/20 focus:bg-white text-gray-900 font-mono font-medium"
                        placeholder="Price"
                        value={newProdPrice}
                        onChange={(e) => setNewProdPrice(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500">Tags (comma-separated)</label>
                  <input
                    type="text"
                    className="w-full h-11 bg-gray-50 border border-gray-100 rounded-xl px-4 text-xs focus:outline-none focus:ring-2 focus:ring-pink-500/20 focus:bg-white text-gray-900 font-medium"
                    placeholder="organic, swaddle, travel, soft"
                    value={newProdTags}
                    onChange={(e) => setNewProdTags(e.target.value)}
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500">Short Description</label>
                  <textarea
                    rows={3}
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl p-4 text-xs focus:outline-none focus:ring-2 focus:ring-pink-500/20 focus:bg-white text-gray-900 font-medium resize-none"
                    placeholder="Enter goods details, sizing bounds, color, safety standards..."
                    value={newProdDesc}
                    onChange={(e) => setNewProdDesc(e.target.value)}
                    required
                  />
                </div>

                {/* IMAGE FILE PICKER UPLOAD & BASE64 PARSER */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 block">Upload Product Picture</label>
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-gray-200 hover:border-pink-300 rounded-[1.5rem] bg-gray-50 hover:bg-pink-50/10 p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all gap-2 group/upload"
                  >
                    {newProdImage ? (
                      <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-gray-100">
                        <img src={newProdImage} className="w-full h-full object-cover" alt="Uploaded preview" />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover/upload:opacity-100 transition-opacity">
                          <span className="text-[10px] text-white font-extrabold uppercase">Toggle Pick New</span>
                        </div>
                      </div>
                    ) : (
                      <>
                        <UploadCloud size={30} className="text-gray-400 group-hover/upload:text-pink-500 transition-colors" />
                        <div>
                          <strong className="text-xs font-bold text-gray-700 block">Choose image file</strong>
                          <span className="text-[10px] text-gray-400">PNG, JPG or WebP (Max 2MB)</span>
                        </div>
                      </>
                    )}
                    <input
                      type="file"
                      ref={fileInputRef}
                      className="hidden"
                      accept="image/*"
                      onChange={handleImageFileChange}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full h-12 bg-pink-500 hover:bg-pink-600 text-white font-extrabold rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all mt-4"
                >
                  <Sparkles size={14} className="fill-current animate-pulse" /> Create Product Record
                </button>
              </form>
            </div>

            {/* LIST ALL ACTIVE PRODUCTS FOR CATALOG REMOVAL */}
            <div className="lg:col-span-2 bg-white rounded-[2.5rem] border border-gray-100 p-8 shadow-sm space-y-6">
              <div className="space-y-1 pb-4 border-b border-gray-100">
                <h3 className="text-xl font-display font-medium text-gray-900">Current Catalog Registry ({products.length} Items)</h3>
                <p className="text-xs text-gray-400">Listed baby products visible to clients. Use the delete option to retrieve any outdated stock items.</p>
              </div>

              <div className="space-y-4 max-h-[35rem] overflow-y-auto pr-2 divide-y divide-gray-50">
                {products.map((p) => (
                  <div key={p.id} className="pt-4 first:pt-0 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <img src={p.image} className="w-14 h-14 object-cover rounded-2xl border border-gray-150 shrink-0" alt={p.name} />
                      <div className="min-w-0">
                        <h4 className="font-bold text-gray-950 text-sm truncate">{p.name}</h4>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-[10px] uppercase tracking-wider text-pink-500 font-bold bg-pink-50 px-2 py-0.5 rounded-md">{p.category}</span>
                          <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Ref: {p.id}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 shrink-0 font-sans">
                      <strong className="text-sm font-extrabold text-gray-900">₦{p.price.toLocaleString()}</strong>
                      <button
                        onClick={() => {
                          if (confirm(`Are you sure you want to completely delete "${p.name}"?`)) {
                            deleteProduct(p.id);
                            toast.error(`${p.name} removed from catalog`);
                          }
                        }}
                        className="w-9 h-9 rounded-xl bg-red-50 hover:bg-red-500 text-red-500 hover:text-white flex items-center justify-center transition-all border border-red-100/50"
                        title="Delete product immediately from database"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
