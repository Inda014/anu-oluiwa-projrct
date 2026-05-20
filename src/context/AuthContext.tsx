import { createContext, useContext, useState, useEffect } from "react";
import { onAuthStateChanged, User, signOut, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth, db } from "@/src/lib/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAdmin: boolean;
  logout: () => Promise<void>;
  loginWithGoogle: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currUser) => {
      if (currUser) {
        setUser(currUser);
        try {
          const userDocRef = doc(db, "users", currUser.uid);
          const userDoc = await getDoc(userDocRef);
          
          const isBootstrappedAdmin = currUser.email === "iabdulafeez69@gmail.com";
          
          if (userDoc.exists()) {
            const currentRole = userDoc.data().role;
            if (isBootstrappedAdmin && currentRole !== "admin") {
              // Automatically upgrade db role for the bootstrap user
              await setDoc(userDocRef, { role: "admin" }, { merge: true });
              setIsAdmin(true);
            } else {
              setIsAdmin(currentRole === "admin");
            }
          } else {
            const targetRole = isBootstrappedAdmin ? "admin" : "user";
            await setDoc(userDocRef, {
              uid: currUser.uid,
              email: currUser.email,
              displayName: currUser.displayName,
              role: targetRole,
              createdAt: new Date().toISOString()
            });
            setIsAdmin(isBootstrappedAdmin);
          }
        } catch (error) {
          console.warn("Failed to check user profile in Firestore. This is normal if Firebase is still being provisioned.", error);
          // If Firestore call failed but this is the bootstrapped email, let them act as Admin client-side
          if (currUser.email === "iabdulafeez69@gmail.com") {
            setIsAdmin(true);
          }
        }
      } else {
        const savedDemo = localStorage.getItem("anuoluwa_demo_session");
        if (savedDemo) {
          try {
            const parsed = JSON.parse(savedDemo);
            setUser({
              uid: parsed.uid,
              email: parsed.email,
              displayName: parsed.displayName,
              isAnonymous: true,
              emailVerified: true
            } as any);
            setIsAdmin(parsed.role === "admin");
          } catch {
            setUser(null);
            setIsAdmin(false);
          }
        } else {
          setUser(null);
          setIsAdmin(false);
        }
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const logout = async () => {
    localStorage.removeItem("anuoluwa_demo_session");
    await signOut(auth);
  };
  const loginWithGoogle = async () => {
    await signInWithPopup(auth, new GoogleAuthProvider());
  };

  return (
    <AuthContext.Provider value={{ user, loading, isAdmin, logout, loginWithGoogle }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
