import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { D as DashboardShell, P as PageHeader } from "./DashboardShell-BHi-UvTL.mjs";
import { u as useStore, S as SEMESTERS, D as DEPARTMENTS, C as COURSES } from "./router-CB36hX9M.mjs";
import { P as Plus, T as Trash2, X } from "../_libs/lucide-react.mjs";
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
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
function Students() {
  const [s, setS] = useStore();
  const [open, setOpen] = reactExports.useState(false);
  const [form, setForm] = reactExports.useState({
    studentId: "",
    fullName: "",
    email: "",
    department: DEPARTMENTS[0],
    semester: SEMESTERS[0],
    courses: []
  });
  const [err, setErr] = reactExports.useState("");
  const add = (e) => {
    e.preventDefault();
    if (!form.studentId.trim()) {
      setErr("Student ID is mandatory.");
      return;
    }
    if (!form.fullName.trim()) {
      setErr("Full name is required.");
      return;
    }
    if (s.students.some((x) => x.studentId === form.studentId)) {
      setErr("A student with this ID already exists.");
      return;
    }
    setS((curr) => ({
      ...curr,
      students: [...curr.students, form]
    }));
    setOpen(false);
    setForm({
      studentId: "",
      fullName: "",
      email: "",
      department: DEPARTMENTS[0],
      semester: SEMESTERS[0],
      courses: []
    });
    setErr("");
  };
  const remove = (id) => {
    if (!confirm("Delete this student?")) return;
    setS((curr) => ({
      ...curr,
      students: curr.students.filter((x) => x.studentId !== id)
    }));
  };
  const toggleCourse = (c) => {
    setForm((f) => ({
      ...f,
      courses: f.courses.includes(c) ? f.courses.filter((x) => x !== c) : [...f.courses, c]
    }));
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(DashboardShell, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { title: "Students", description: "Manage student records. Student ID is required.", action: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setOpen(true), className: "bg-gradient-primary text-primary-foreground px-4 py-2.5 rounded-lg font-semibold inline-flex items-center gap-2 shadow-elegant", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
      " Add Student"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border rounded-2xl overflow-hidden shadow-glass", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-secondary text-navy", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-4 font-semibold", children: "Student ID" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-4 font-semibold", children: "Name" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-4 font-semibold", children: "Department" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-4 font-semibold", children: "Semester" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-4 font-semibold", children: "Courses" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-4" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
        s.students.map((st) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t hover:bg-secondary/50", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-4 font-mono text-primary font-semibold", children: st.studentId }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-4 text-navy", children: st.fullName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-4 text-muted-foreground", children: st.department }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-4 text-muted-foreground", children: st.semester }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1", children: st.courses.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full", children: c }, c)) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-4 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => remove(st.studentId), className: "text-destructive hover:bg-destructive/10 p-2 rounded", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" }) }) })
        ] }, st.studentId)),
        s.students.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 6, className: "p-8 text-center text-muted-foreground", children: 'No students yet. Click "Add Student" to begin.' }) })
      ] })
    ] }) }),
    open && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 bg-navy/50 backdrop-blur-sm flex items-center justify-center p-4 z-50", onClick: () => setOpen(false), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl p-6 w-full max-w-lg shadow-elegant", onClick: (e) => e.stopPropagation(), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold text-navy", children: "Add Student" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setOpen(false), children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-5 w-5 text-muted-foreground" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: add, className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-sm font-medium text-navy", children: "Student ID *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: form.studentId, onChange: (e) => setForm({
            ...form,
            studentId: e.target.value
          }), placeholder: "e.g. NU-2024-010", className: "mt-1 w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-sm font-medium text-navy", children: "Full Name *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: form.fullName, onChange: (e) => setForm({
            ...form,
            fullName: e.target.value
          }), className: "mt-1 w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-sm font-medium text-navy", children: "Email" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "email", value: form.email, onChange: (e) => setForm({
            ...form,
            email: e.target.value
          }), className: "mt-1 w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-sm font-medium text-navy", children: "Department" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: form.department, onChange: (e) => setForm({
              ...form,
              department: e.target.value
            }), className: "mt-1 w-full px-3 py-2 border rounded-lg bg-white", children: DEPARTMENTS.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: d }, d)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-sm font-medium text-navy", children: "Semester" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: form.semester, onChange: (e) => setForm({
              ...form,
              semester: e.target.value
            }), className: "mt-1 w-full px-3 py-2 border rounded-lg bg-white", children: SEMESTERS.map((s2) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: s2 }, s2)) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-sm font-medium text-navy", children: "Courses" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 flex flex-wrap gap-2 max-h-40 overflow-y-auto", children: COURSES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => toggleCourse(c), className: `text-xs px-3 py-1.5 rounded-full border transition ${form.courses.includes(c) ? "bg-primary text-primary-foreground border-primary" : "bg-white text-navy hover:border-primary"}`, children: c }, c)) })
        ] }),
        err && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-destructive", children: err }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "w-full bg-gradient-primary text-primary-foreground py-2.5 rounded-lg font-semibold mt-2", children: "Save Student" })
      ] })
    ] }) })
  ] });
}
export {
  Students as component
};
