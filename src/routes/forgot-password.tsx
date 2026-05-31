import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import logo from "@/assets/nutech-logo.png";
import { store } from "@/lib/nutech-store";
import { ArrowLeft, KeyRound } from "lucide-react";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({ meta: [{ title: "Reset Password — NUTECH" }] }),
  component: Forgot,
});

function Forgot() {
  const navigate = useNavigate();
  const [oldPwd, setOldPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [confirm, setConfirm] = useState("");
  const [msg, setMsg] = useState<{ kind: "ok" | "err"; text: string } | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const s = store.get();
    if (oldPwd !== s.auth.password) {
      setMsg({ kind: "err", text: "Old password is required and must be correct." });
      return;
    }
    if (newPwd.length < 6) {
      setMsg({ kind: "err", text: "New password must be at least 6 characters." });
      return;
    }
    if (newPwd !== confirm) {
      setMsg({ kind: "err", text: "Passwords do not match." });
      return;
    }
    store.set((curr) => ({ ...curr, auth: { ...curr.auth, password: newPwd } }));
    setMsg({ kind: "ok", text: "Password updated. Redirecting to login..." });
    setTimeout(() => navigate({ to: "/login" }), 1200);
  };

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-6 relative overflow-hidden">
      <img src={logo} alt="" aria-hidden className="absolute -left-20 -top-20 w-[600px] opacity-[0.05]" />
      <Link to="/login" className="absolute top-6 left-6 inline-flex items-center gap-2 text-navy/70 hover:text-navy text-sm">
        <ArrowLeft className="h-4 w-4" /> Back to login
      </Link>
      <div className="w-full max-w-md glass rounded-3xl p-8 shadow-elegant">
        <div className="flex flex-col items-center mb-6">
          <div className="h-14 w-14 rounded-2xl bg-gradient-primary text-primary-foreground flex items-center justify-center">
            <KeyRound className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-navy">Reset Password</h1>
          <p className="text-sm text-muted-foreground mt-1 text-center">
            For security, you must enter your old password to set a new one.
          </p>
        </div>
        <form onSubmit={submit} className="space-y-3">
          {[
            { label: "Old Password (required)", v: oldPwd, set: setOldPwd },
            { label: "New Password", v: newPwd, set: setNewPwd },
            { label: "Confirm New Password", v: confirm, set: setConfirm },
          ].map((f) => (
            <div key={f.label}>
              <label className="text-sm font-medium text-navy">{f.label}</label>
              <input
                type="password"
                value={f.v}
                onChange={(e) => { f.set(e.target.value); setMsg(null); }}
                className="mt-1.5 w-full px-4 py-3 bg-white border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          ))}
          {msg && (
            <p className={`text-sm ${msg.kind === "ok" ? "text-primary" : "text-destructive"}`}>{msg.text}</p>
          )}
          <button type="submit" className="w-full bg-gradient-primary text-primary-foreground py-3 rounded-lg font-semibold shadow-elegant mt-2">
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
}
