import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { d as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { l as logo } from "./nutech-logo-DmqOvxTN.mjs";
import { s as store } from "./router-CB36hX9M.mjs";
import { A as ArrowLeft, K as KeyRound } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
function Forgot() {
  const navigate = useNavigate();
  const [oldPwd, setOldPwd] = reactExports.useState("");
  const [newPwd, setNewPwd] = reactExports.useState("");
  const [confirm, setConfirm] = reactExports.useState("");
  const [msg, setMsg] = reactExports.useState(null);
  const submit = (e) => {
    e.preventDefault();
    const s = store.get();
    if (oldPwd !== s.auth.password) {
      setMsg({
        kind: "err",
        text: "Old password is required and must be correct."
      });
      return;
    }
    if (newPwd.length < 6) {
      setMsg({
        kind: "err",
        text: "New password must be at least 6 characters."
      });
      return;
    }
    if (newPwd !== confirm) {
      setMsg({
        kind: "err",
        text: "Passwords do not match."
      });
      return;
    }
    store.set((curr) => ({
      ...curr,
      auth: {
        ...curr.auth,
        password: newPwd
      }
    }));
    setMsg({
      kind: "ok",
      text: "Password updated. Redirecting to login..."
    });
    setTimeout(() => navigate({
      to: "/login"
    }), 1200);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-gradient-hero flex items-center justify-center p-6 relative overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: logo, alt: "", "aria-hidden": true, className: "absolute -left-20 -top-20 w-[600px] opacity-[0.05]" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/login", className: "absolute top-6 left-6 inline-flex items-center gap-2 text-navy/70 hover:text-navy text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
      " Back to login"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-md glass rounded-3xl p-8 shadow-elegant", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-14 w-14 rounded-2xl bg-gradient-primary text-primary-foreground flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(KeyRound, { className: "h-6 w-6" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-4 text-2xl font-bold text-navy", children: "Reset Password" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1 text-center", children: "For security, you must enter your old password to set a new one." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: submit, className: "space-y-3", children: [
        [{
          label: "Old Password (required)",
          v: oldPwd,
          set: setOldPwd
        }, {
          label: "New Password",
          v: newPwd,
          set: setNewPwd
        }, {
          label: "Confirm New Password",
          v: confirm,
          set: setConfirm
        }].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-sm font-medium text-navy", children: f.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "password", value: f.v, onChange: (e) => {
            f.set(e.target.value);
            setMsg(null);
          }, className: "mt-1.5 w-full px-4 py-3 bg-white border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" })
        ] }, f.label)),
        msg && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-sm ${msg.kind === "ok" ? "text-primary" : "text-destructive"}`, children: msg.text }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "w-full bg-gradient-primary text-primary-foreground py-3 rounded-lg font-semibold shadow-elegant mt-2", children: "Update Password" })
      ] })
    ] })
  ] });
}
export {
  Forgot as component
};
