import { createContext, useContext, useState, useEffect } from "react";
import { Product, PRODUCTS } from "@/src/lib/products";

interface ProductContextType {
  products: Product[];
  addProduct: (product: Omit<Product, "id" | "rating">) => void;
  deleteProduct: (id: string) => void;
  resetProducts: () => void;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export function ProductProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("babiesnest_custom_products");
    if (saved) {
      try {
        setProducts(JSON.parse(saved));
      } catch {
        setProducts(PRODUCTS);
      }
    } else {
      setProducts(PRODUCTS);
    }
  }, []);

  const addProduct = (p: Omit<Product, "id" | "rating">) => {
    const newProduct: Product = {
      ...p,
      id: "prod_" + Date.now(),
      rating: 5, // All new goods are highly rated initially!
    };
    setProducts((prev) => {
      const updated = [...prev, newProduct];
      localStorage.setItem("babiesnest_custom_products", JSON.stringify(updated));
      return updated;
    });
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => {
      const updated = prev.filter((p) => p.id !== id);
      localStorage.setItem("babiesnest_custom_products", JSON.stringify(updated));
      return updated;
    });
  };

  const resetProducts = () => {
    setProducts(PRODUCTS);
    localStorage.removeItem("babiesnest_custom_products");
  };

  return (
    <ProductContext.Provider value={{ products, addProduct, deleteProduct, resetProducts }}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);
  if (!context) throw new Error("useProducts must be used within ProductProvider");
  return context;
}
