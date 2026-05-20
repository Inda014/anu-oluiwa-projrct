import { useState } from "react";
import { useAuth } from "@/src/context/AuthContext";
import { Navigate, useNavigate } from "react-router-dom";
import { LogIn, AlertCircle, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { auth } from "@/src/lib/firebase";
import { signInAnonymously } from "firebase/auth";

export default function Login() {
  const { user, loginWithGoogle } = useAuth();
  const [loading, setLoading] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);
  const navigate = useNavigate();

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      await loginWithGoogle();
      toast.success("Successfully logged in!");
      navigate("/dashboard");
    } catch (err: any) {
      console.error("Google Auth Error:", err);
      toast.error("Google Login failed. Try Demo Login if Firebase terms are not yet accepted.");
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setDemoLoading(true);
    try {
      // Attempt anonymous auth as high-quality fallback, or mockauth
      await signInAnonymously(auth);
      toast.success("Logged in with Demo Account!");
      navigate("/dashboard");
    } catch (err) {
      console.warn("Firebase Auth is disabled or unconfigured. Proceeding with browser demo session.");
      // Soft local-storage fallback login
      localStorage.setItem("anuoluwa_demo_session", JSON.stringify({
        uid: "demo-user-123",
        email: "demo.user@babiesnest.com",
        displayName: "Valued Parent",
        role: "user",
        createdAt: new Date().toISOString()
      }));
      // Manually trigger simple page reload so context gets it
      toast.success("Logged in with Local Demo Session!");
      window.location.href = "/dashboard";
    } finally {
      setDemoLoading(false);
    }
  };

  const handleDemoAdminLogin = () => {
    setDemoLoading(true);
    // Setup a local storage admin mock session
    localStorage.setItem("anuoluwa_demo_session", JSON.stringify({
      uid: "demo-admin-789",
      email: "iabdulafeez69@gmail.com",
      displayName: "Demo System Admin",
      role: "admin",
      createdAt: new Date().toISOString()
    }));
    toast.success("Logged in with Local Demo Admin Session!");
    window.location.href = "/admin";
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-24 pb-12 bg-gradient-to-tr from-[#FFF5F7] via-white to-pink-50/30 px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full bg-white rounded-[2.5rem] p-10 shadow-2xl shadow-pink-100/40 border border-gray-100 space-y-8"
      >
        <div className="text-center space-y-3">
          <div className="mx-auto w-12 h-12 bg-pink-100 rounded-2xl flex items-center justify-center mb-4">
            <span className="text-pink-500 font-extrabold text-2xl">A</span>
          </div>
          <h1 className="text-3xl font-display font-bold text-gray-900 tracking-tight">
            Welcome to <span className="text-pink-400">Babiesnest</span>
          </h1>
          <p className="text-sm text-gray-500">
            Sign in to access your personalized recommendations and order tracking.
          </p>
        </div>

        <div className="space-y-4">
          <button
            onClick={handleGoogleLogin}
            disabled={loading || demoLoading}
            className="w-full h-14 bg-white hover:bg-gray-50 text-gray-700 font-bold border border-gray-200 rounded-2xl flex items-center justify-center gap-3 transition-all active:scale-[0.98] disabled:opacity-50"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-pink-500 border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="#EA4335"
                    d="M12 5.04c1.66 0 3.2.57 4.38 1.69l3.27-3.27C17.67 1.47 14.98 1 12 1 7.35 1 3.4 3.65 1.5 7.5l3.86 3C6.35 7.57 8.93 5.04 12 5.04z"
                  />
                  <path
                    fill="#4285F4"
                    d="M23.49 12.27c0-.81-.07-1.59-.2-2.34H12v4.44h6.44c-.28 1.44-1.09 2.66-2.31 3.48l3.6 2.79c2.1-1.94 3.76-4.8 3.76-8.37z"
                  />
                  <path
                    fill="#34A853"
                    d="M5.36 10.5C5.12 11.24 5 12.01 5 12.8s.12 1.56.36 2.3l-3.86 3C.54 16.43 0 14.68 0 12.8s.54-3.63 1.5-5.3l3.86 3z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M12 20.76c-3.07 0-5.65-2.53-6.64-5.46l-3.35 2.6c1.9 3.85 5.85 6.5 10.49 6.5 3.12 0 5.95-1.05 8.08-2.87l-3.6-2.79c-1.12.75-2.56 1.12-4.13 1.12z"
                  />
                </svg>
                Continue with Google
              </>
            )}
          </button>

          <div className="relative my-6 flex py-2 items-center">
            <div className="flex-grow border-t border-gray-100"></div>
            <span className="flex-shrink mx-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Or Quick Sandbox</span>
            <div className="flex-grow border-t border-gray-100"></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={handleDemoLogin}
              disabled={loading || demoLoading}
              className="h-14 bg-gray-900 hover:bg-pink-500 text-white font-bold rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-50 text-sm"
            >
              <LogIn size={16} />
              Demo Parent
            </button>

            <button
              onClick={handleDemoAdminLogin}
              disabled={loading || demoLoading}
              className="h-14 bg-pink-100 hover:bg-pink-200 text-pink-700 font-bold rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-50 text-sm border border-pink-200"
            >
              <ShieldCheck size={16} />
              Demo Admin
            </button>
          </div>
        </div>

        <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 flex gap-3 text-amber-800 text-xs leading-relaxed">
          <AlertCircle size={28} className="text-amber-500 shrink-0" />
          <div>
            <span className="font-bold block mb-1">Testing & Admin Notes:</span>
            Google login under email <strong className="text-gray-900">iabdulafeez69@gmail.com</strong> will automatically grant you secure database admin privileges. Otherwise, you can use the **Demo Admin** button to instantly access the administration dashboard!
          </div>
        </div>

        <div className="text-center">
          <p className="text-[11px] text-gray-400 inline-flex items-center gap-1">
            <ShieldCheck size={12} className="text-pink-400" />
            Fortress security via Google Firebase Auth
          </p>
        </div>
      </motion.div>
    </div>
  );
}
