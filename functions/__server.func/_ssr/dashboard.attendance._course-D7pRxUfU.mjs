import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { D as DashboardShell, P as PageHeader } from "./DashboardShell-BHi-UvTL.mjs";
import { R as Route, u as useStore, m as monthDates, b as attendanceKey } from "./router-CB36hX9M.mjs";
import { A as ArrowLeft } from "../_libs/lucide-react.mjs";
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
function CourseAttendance() {
  const {
    course
  } = Route.useParams();
  const [s, setS] = useStore();
  const enrolled = s.students.filter((st) => st.courses.includes(course));
  const dates = monthDates();
  const toggle = (studentId, date) => {
    const k = attendanceKey(course, studentId, date);
    const curr = s.attendance[k];
    const next = curr === "P" ? "A" : curr === "A" ? void 0 : "P";
    setS((store) => {
      const att = {
        ...store.attendance
      };
      if (next === void 0) delete att[k];
      else att[k] = next;
      return {
        ...store,
        attendance: att
      };
    });
  };
  const fmt = (d) => {
    const date = new Date(d);
    return {
      day: date.getDate(),
      month: date.toLocaleDateString("en", {
        month: "short"
      })
    };
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(DashboardShell, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { title: `${course} — Attendance`, description: `${enrolled.length} students enrolled • 30-day window. Click a cell to toggle Present / Absent / Clear.`, action: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/dashboard/attendance", className: "inline-flex items-center gap-2 text-sm text-navy hover:text-primary", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
      " All courses"
    ] }) }),
    enrolled.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border rounded-2xl p-12 text-center text-muted-foreground", children: "No students are enrolled in this course yet. Add students and assign this course on the Students page." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border rounded-2xl shadow-glass overflow-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "min-w-full text-xs", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-secondary text-navy sticky top-0 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-3 font-semibold sticky left-0 bg-secondary z-20 min-w-[180px]", children: "Student ID" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-3 font-semibold sticky left-[180px] bg-secondary z-20 min-w-[180px]", children: "Name" }),
        dates.map((d) => {
          const f = fmt(d);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("th", { className: "p-1 font-semibold text-center w-10 border-l", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] text-muted-foreground", children: f.month }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: f.day })
          ] }, d);
        })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: enrolled.map((st) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 font-mono text-primary font-semibold sticky left-0 bg-card", children: st.studentId }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 text-navy sticky left-[180px] bg-card whitespace-nowrap", children: st.fullName }),
        dates.map((d) => {
          const v = s.attendance[attendanceKey(course, st.studentId, d)];
          return /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-1 text-center border-l", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => toggle(st.studentId, d), title: `${st.fullName} — ${d}`, className: `h-7 w-7 rounded font-bold text-[11px] transition ${v === "P" ? "bg-primary text-primary-foreground" : v === "A" ? "bg-destructive text-destructive-foreground" : "bg-secondary text-muted-foreground hover:bg-secondary/70"}`, children: v ?? "·" }) }, d);
        })
      ] }, st.studentId)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex items-center gap-6 text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-4 w-4 rounded bg-primary inline-block" }),
        " Present"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-4 w-4 rounded bg-destructive inline-block" }),
        " Absent"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-4 w-4 rounded bg-secondary border inline-block" }),
        " Not marked"
      ] })
    ] })
  ] });
}
export {
  CourseAttendance as component
};
