import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { D as DashboardShell, P as PageHeader } from "./DashboardShell-BHi-UvTL.mjs";
import { u as useStore, m as monthDates, C as COURSES, b as attendanceKey } from "./router-CB36hX9M.mjs";
import "../_libs/tanstack__react-router.mjs";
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
import "../_libs/lucide-react.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
function Reports() {
  const [s] = useStore();
  const [tab, setTab] = reactExports.useState("course");
  const dates = monthDates();
  const courseSummary = reactExports.useMemo(() => {
    return COURSES.map((c) => {
      const enrolled = s.students.filter((st) => st.courses.includes(c));
      let p = 0, a = 0;
      for (const st of enrolled) for (const d of dates) {
        const v = s.attendance[attendanceKey(c, st.studentId, d)];
        if (v === "P") p++;
        else if (v === "A") a++;
      }
      const total = p + a;
      const pct = total ? Math.round(p / total * 100) : 0;
      return {
        course: c,
        enrolled: enrolled.length,
        p,
        a,
        pct
      };
    });
  }, [s, dates]);
  const studentSummary = reactExports.useMemo(() => {
    return s.students.map((st) => {
      let p = 0, a = 0;
      for (const c of st.courses) for (const d of dates) {
        const v = s.attendance[attendanceKey(c, st.studentId, d)];
        if (v === "P") p++;
        else if (v === "A") a++;
      }
      const total = p + a;
      const pct = total ? Math.round(p / total * 100) : 0;
      return {
        ...st,
        p,
        a,
        pct
      };
    });
  }, [s, dates]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(DashboardShell, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { title: "Attendance Reports", description: "Course-wise and student-wise summaries for the last 30 days." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex bg-secondary rounded-lg p-1 mb-6", children: ["course", "student"].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setTab(t), className: `px-4 py-2 rounded-md text-sm font-semibold capitalize transition ${tab === t ? "bg-card text-navy shadow-glass" : "text-muted-foreground hover:text-navy"}`, children: [
      t,
      "-wise"
    ] }, t)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border rounded-2xl overflow-hidden shadow-glass", children: tab === "course" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-secondary text-navy", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-4", children: "Course" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-4", children: "Enrolled" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-4", children: "Present" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-4", children: "Absent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-4", children: "Attendance %" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: courseSummary.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-4 font-semibold text-navy", children: r.course }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-4", children: r.enrolled }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-4 text-primary font-semibold", children: r.p }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-4 text-destructive font-semibold", children: r.a }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 max-w-[160px] h-2 bg-secondary rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full bg-gradient-primary", style: {
            width: `${r.pct}%`
          } }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-navy w-12", children: [
            r.pct,
            "%"
          ] })
        ] }) })
      ] }, r.course)) })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-secondary text-navy", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-4", children: "Student ID" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-4", children: "Name" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-4", children: "Department" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-4", children: "Present" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-4", children: "Absent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-4", children: "Attendance %" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: studentSummary.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-4 font-mono text-primary font-semibold", children: r.studentId }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-4 text-navy", children: r.fullName }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-4 text-muted-foreground", children: r.department }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-4 text-primary font-semibold", children: r.p }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-4 text-destructive font-semibold", children: r.a }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 max-w-[160px] h-2 bg-secondary rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full bg-gradient-primary", style: {
            width: `${r.pct}%`
          } }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-navy w-12", children: [
            r.pct,
            "%"
          ] })
        ] }) })
      ] }, r.studentId)) })
    ] }) })
  ] });
}
export {
  Reports as component
};
