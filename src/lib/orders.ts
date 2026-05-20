import { db } from "./firebase";
import { collection, addDoc, getDocs, query, where, orderBy, doc, updateDoc } from "firebase/firestore";
import { CartItem } from "@/src/context/CartContext";

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  shippingAddress: {
    fullName: string;
    address: string;
    city: string;
    phone: string;
  };
  status: "Pending" | "Processing" | "Shipped" | "Delivered";
  createdAt: string;
}

const LOCAL_ORDERS_KEY = "babynest_local_orders";

/**
 * Persists an order to either Firestore or LocalStorage depending on Firebase availability
 */
export async function createOrder(
  userId: string,
  items: CartItem[],
  total: number,
  shippingAddress: { fullName: string; address: string; city: string; phone: string }
): Promise<Order> {
  const newOrder: Omit<Order, "id"> = {
    userId,
    items,
    total,
    shippingAddress,
    status: "Pending",
    createdAt: new Date().toISOString()
  };

  try {
    // Check if Firebase is configured / not dummy
    const isMock = db.app.options.apiKey === "dummy-key-to-be-replaced" || db.app.options.apiKey === "dummy-key";
    if (!isMock) {
      const docRef = await addDoc(collection(db, "orders"), newOrder);
      const createdOrder: Order = { id: docRef.id, ...newOrder };
      
      // Also cache locally for redundant access or transition mode
      saveLocalOrder(createdOrder);
      return createdOrder;
    }
  } catch (err) {
    console.warn("Firestore error during order creation. Storing locally as safe fallback.", err);
  }

  // Local-only Fallback
  const localOrder: Order = {
    id: `ord_${Math.random().toString(36).substr(2, 9)}`,
    ...newOrder
  };
  saveLocalOrder(localOrder);
  return localOrder;
}

/**
 * Gets orders for a specific user
 */
export async function getUserOrders(userId: string): Promise<Order[]> {
  try {
    const isMock = db.app.options.apiKey === "dummy-key-to-be-replaced" || db.app.options.apiKey === "dummy-key";
    if (!isMock) {
      const q = query(
        collection(db, "orders"),
        where("userId", "==", userId),
        orderBy("createdAt", "desc")
      );
      const snap = await getDocs(q);
      const remoteOrders: Order[] = [];
      snap.forEach((d) => {
        remoteOrders.push({ id: d.id, ...d.data() } as Order);
      });
      
      // If we got remote orders, merge with local ones for a seamless view
      const local = getLocalOrders(userId);
      const merged = [...remoteOrders];
      local.forEach(lo => {
        if (!merged.find(ro => ro.id === lo.id)) {
          merged.push(lo);
        }
      });
      return merged.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    }
  } catch (err) {
    console.warn("Firestore collection fetch failed. Displaying local order database.", err);
  }

  return getLocalOrders(userId);
}

// Local Storage helpers
function getLocalOrders(userId: string): Order[] {
  try {
    const saved = localStorage.getItem(LOCAL_ORDERS_KEY);
    if (!saved) return [];
    const list: Order[] = JSON.parse(saved);
    return list.filter(o => o.userId === userId);
  } catch {
    return [];
  }
}

function saveLocalOrder(order: Order) {
  try {
    const saved = localStorage.getItem(LOCAL_ORDERS_KEY);
    const list: Order[] = saved ? JSON.parse(saved) : [];
    const updated = [order, ...list];
    localStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error("Failed to write order backup to browser storage", e);
  }
}

/**
 * Gets all orders in the system for administrative view
 */
export async function getAllOrdersAdmin(): Promise<Order[]> {
  try {
    const isMock = db.app.options.apiKey === "dummy-key-to-be-replaced" || db.app.options.apiKey === "dummy-key";
    if (!isMock) {
      const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));
      const snap = await getDocs(q);
      const remoteOrders: Order[] = [];
      snap.forEach((d) => {
        remoteOrders.push({ id: d.id, ...d.data() } as Order);
      });
      return remoteOrders;
    }
  } catch (err) {
    console.warn("Firestore error fetching all orders for admin. Using local storage.", err);
  }

  // Fallback to all local storage orders
  try {
    const saved = localStorage.getItem(LOCAL_ORDERS_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

/**
 * Updates status of an order
 */
export async function updateOrderStatusAdmin(
  orderId: string,
  status: Order["status"]
): Promise<boolean> {
  try {
    const isMock = db.app.options.apiKey === "dummy-key-to-be-replaced" || db.app.options.apiKey === "dummy-key";
    if (!isMock && !orderId.startsWith("ord_")) {
      const docRef = doc(db, "orders", orderId);
      await updateDoc(docRef, { status });
    }
  } catch (err) {
    console.error("Failed to update status in Firestore:", err);
  }

  // Update in localStorage as well for consistency
  try {
    const saved = localStorage.getItem(LOCAL_ORDERS_KEY);
    if (saved) {
      const list: Order[] = JSON.parse(saved);
      const updated = list.map((o) => (o.id === orderId ? { ...o, status } : o));
      localStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify(updated));
    }
    return true;
  } catch (err) {
    console.error("Local storage sync error:", err);
    return false;
  }
}
