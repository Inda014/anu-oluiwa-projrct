import { useEffect, useState } from "react";
import { useAuth } from "@/src/context/AuthContext";
import { Navigate, useNavigate } from "react-router-dom";
import { getUserOrders, Order } from "@/src/lib/orders";
import RecommendedProducts from "@/src/components/Product/RecommendedProducts";
import { LogOut, Calendar, Package, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  useEffect(() => {
    if (!user) return;
    async function loadOrders() {
      try {
        const orderList = await getUserOrders(user?.uid || "");
        setOrders(orderList);
      } catch (err) {
        console.error("Failed to fetch user orders:", err);
      } finally {
        setLoading(false);
      }
    }
    loadOrders();
  }, [user?.uid]);

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Signed out successfully");
      navigate("/");
    } catch {
      toast.error("Logout failed");
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pending":
        return "bg-amber-100 text-amber-800 border-amber-200";
      case "Processing":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "Shipped":
        return "bg-pink-100 text-pink-800 border-pink-200";
      case "Delivered":
        return "bg-green-100 text-green-800 border-green-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-gray-50/50">
      <div className="container mx-auto px-6 max-w-6xl space-y-16">
        {/* Profile Card Header */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-[2.5rem] border border-gray-100 p-8 md:p-12 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
        >
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 bg-pink-100 rounded-2xl flex items-center justify-center font-bold text-pink-500 text-2xl font-display">
              {user.displayName ? user.displayName.charAt(0).toUpperCase() : "U"}
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-pink-500 font-extrabold uppercase tracking-widest bg-pink-50 px-3 py-1 rounded-full">Active parent account</span>
              <h1 className="text-3xl font-display font-bold text-gray-900">{user.displayName || "Valued Customer"}</h1>
              <p className="text-sm text-gray-400 font-medium">{user.email}</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-red-500 px-5 py-3 rounded-2xl bg-gray-50 hover:bg-red-50/30 transition-all border border-gray-100"
          >
            <LogOut size={16} /> Sign Out
          </button>
        </motion.div>

        {/* Order History */}
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-display font-bold italic">
              Order Histories
              <span className="inline-block ml-2 w-2 h-2 bg-pink-400 rounded-full" />
            </h2>
            <span className="text-xs font-bold text-gray-400 bg-white border border-gray-150 px-4 py-2 rounded-xl">
              {orders.length} {orders.length === 1 ? "order" : "orders"} tracked
            </span>
          </div>

          {loading ? (
            <div className="h-64 flex items-center justify-center bg-white rounded-[2.5rem] border border-gray-150">
              <div className="w-8 h-8 border-4 border-pink-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : orders.length === 0 ? (
            <div className="h-80 flex flex-col items-center justify-center bg-white rounded-[2.5rem] border border-gray-100 p-8 text-center space-y-4 shadow-sm">
              <div className="w-16 h-16 bg-pink-50 rounded-full flex items-center justify-center text-pink-400">
                <Package size={28} />
              </div>
              <h3 className="text-2xl font-display font-bold">No orders placed yet</h3>
              <p className="text-gray-400 text-sm max-w-sm leading-relaxed">
                Purchase history tracks shipments as they transition from pending verification to delivery.
              </p>
              <button
                onClick={() => navigate("/shop")}
                className="bg-pink-500 hover:bg-pink-600 text-white rounded-xl h-12 px-6 text-sm font-bold transition-all"
              >
                Go to Shop
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map((order, index) => (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden"
                >
                  {/* Order header information */}
                  <div className="bg-gray-50 px-8 py-5 border-b border-gray-100 flex flex-wrap justify-between items-center gap-4">
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-gray-500 font-medium">
                      <div className="flex items-center gap-1">
                        <Calendar size={14} className="text-gray-400" />
                        <span>Date: {new Date(order.createdAt).toLocaleDateString()}</span>
                      </div>
                      <div>
                        Order Ref: <span className="font-bold text-gray-900">{order.id}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin size={14} className="text-gray-400" />
                        <span>{order.shippingAddress.city}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="text-sm text-gray-400">Total:</span>
                      <strong className="text-lg text-pink-500 font-bold font-display">₦{order.total.toLocaleString()}</strong>
                      <span className={`text-xs px-3 py-1 font-bold rounded-lg border uppercase tracking-wider ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </div>
                  </div>

                  {/* Order Items list */}
                  <div className="p-8 divide-y divide-gray-100">
                    {order.items.map((item) => (
                      <div key={item.id} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-6">
                        <div className="flex items-center gap-4">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-16 h-16 object-cover rounded-xl border border-gray-100"
                          />
                          <div>
                            <h4 className="font-bold text-gray-900 text-base">{item.name}</h4>
                            <p className="text-xs text-gray-400 uppercase tracking-widest">{item.category} • x{item.quantity}</p>
                          </div>
                        </div>

                        <div className="text-right">
                          <span className="font-bold text-gray-900">₦{(item.price * item.quantity).toLocaleString()}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Dynamic Context-Aware Recommendations */}
        <div className="pt-6 border-t border-gray-150">
          <RecommendedProducts title="Recommended for your next stage" limit={4} />
        </div>
      </div>
    </div>
  );
}
