import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import logo from "@/assets/nutech-logo.svg";
import { store, setLoggedIn } from "@/lib/nutech-store";
import { Lock, ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Login — NUTECH" }] }),
  component: Login,
});

function Login() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const s = store.get();
    if (password === s.auth.password) {
      setLoggedIn(true);
      navigate({ to: "/dashboard" });
    } else {
      setError("Incorrect password. Default is admin123.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-6 relative overflow-hidden">
      <img src={logo} alt="" aria-hidden className="absolute -right-20 -bottom-20 w-[600px] opacity-[0.05]" />
      <Link to="/" className="absolute top-6 left-6 inline-flex items-center gap-2 text-navy/70 hover:text-navy text-sm">
        <ArrowLeft className="h-4 w-4" /> Back home
      </Link>
      <div className="w-full max-w-md glass rounded-3xl p-8 shadow-elegant">
        <div className="flex flex-col items-center mb-8">
          <img src={logo} alt="NUTECH" className="h-16 w-16" />
          <h1 className="mt-4 text-2xl font-bold text-navy">Welcome to NUTECH</h1>
          <p className="text-sm text-muted-foreground mt-1">Sign in to access the tracking portal</p>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-navy">Password</label>
            <div className="relative mt-1.5">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="password"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(""); }}
                placeholder="Enter password"
                className="w-full pl-10 pr-4 py-3 bg-white border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                autoFocus
              />
            </div>
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <button type="submit" className="w-full bg-gradient-primary text-primary-foreground py-3 rounded-lg font-semibold shadow-elegant hover:opacity-95 transition">
            Sign In
          </button>
          <div className="flex items-center justify-between text-sm pt-2">
            <Link to="/forgot-password" className="text-primary hover:underline">Forgot password?</Link>
            <span className="text-muted-foreground text-xs">Default: admin123</span>
          </div>
        </form>
      </div>
    </div>
  );
}
