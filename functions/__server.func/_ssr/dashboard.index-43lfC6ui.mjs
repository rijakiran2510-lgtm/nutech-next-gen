import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { D as DashboardShell, P as PageHeader, S as StatCard } from "./DashboardShell-BHi-UvTL.mjs";
import { u as useStore, C as COURSES, T as TEACHERS, D as DEPARTMENTS } from "./router-CB36hX9M.mjs";
import { U as Users, B as BookOpen, G as GraduationCap, f as ClipboardCheck, a as ArrowRight } from "../_libs/lucide-react.mjs";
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
function Overview() {
  const [s] = useStore();
  const attCount = Object.keys(s.attendance).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(DashboardShell, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { title: "Overview", description: "NUTECH tracking system at a glance." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Students", value: s.students.length, icon: Users }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Courses", value: COURSES.length, icon: BookOpen }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Teachers", value: TEACHERS.length, icon: GraduationCap }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Attendance Records", value: attCount, icon: ClipboardCheck })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-6 mt-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border rounded-2xl p-6 shadow-glass", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-navy mb-4", children: "Quick Actions" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/dashboard/students", className: "flex items-center justify-between p-3 rounded-lg hover:bg-secondary text-navy", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Add a new student" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/dashboard/attendance", className: "flex items-center justify-between p-3 rounded-lg hover:bg-secondary text-navy", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Mark attendance" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/dashboard/reports", className: "flex items-center justify-between p-3 rounded-lg hover:bg-secondary text-navy", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "View reports" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border rounded-2xl p-6 shadow-glass", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-navy mb-4", children: "Departments" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: DEPARTMENTS.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center justify-between text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-navy", children: d }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
            s.students.filter((st) => st.department === d).length,
            " students"
          ] })
        ] }, d)) })
      ] })
    ] })
  ] });
}
export {
  Overview as component
};
