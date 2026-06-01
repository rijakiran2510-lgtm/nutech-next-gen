import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { e as useRouterState, O as Outlet, L as Link } from "../_libs/tanstack__react-router.mjs";
import { D as DashboardShell, P as PageHeader } from "./DashboardShell-BHi-UvTL.mjs";
import { C as COURSES } from "./router-CB36hX9M.mjs";
import { B as BookOpen } from "../_libs/lucide-react.mjs";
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
import "./nutech-logo-DmqOvxTN.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
function Attendance() {
  const path = useRouterState({
    select: (s) => s.location.pathname
  });
  const isIndex = path === "/dashboard/attendance" || path === "/dashboard/attendance/";
  if (!isIndex) return /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {});
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(DashboardShell, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { title: "Attendance", description: "Pick a course to view and mark attendance." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-4", children: COURSES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/dashboard/attendance/$course", params: {
      course: c
    }, className: "group bg-card border rounded-2xl p-6 hover:shadow-elegant hover:-translate-y-0.5 transition flex items-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-xl bg-gradient-primary text-primary-foreground flex items-center justify-center group-hover:scale-110 transition", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-5 w-5" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-navy", children: c }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "View enrolled students" })
      ] })
    ] }, c)) })
  ] });
}
export {
  Attendance as component
};
