import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { l as logo } from "./nutech-logo-DmqOvxTN.mjs";
import { D as DEPARTMENTS } from "./router-CB36hX9M.mjs";
import { a as ArrowRight, S as Sparkles, C as CodeXml, b as Award, B as BookOpen, G as GraduationCap, c as ShieldCheck, d as Building2, e as Cpu } from "../_libs/lucide-react.mjs";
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
const deptIcons = {
  "Computer Science": CodeXml,
  "Information Technology": Cpu,
  "Software Technology": Sparkles,
  "Civil Engineering": Building2,
  "Cyber Security": ShieldCheck
};
function Landing() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "sticky top-0 z-40 glass", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 h-16 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: logo, alt: "NUTECH logo", className: "h-10 w-10" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "leading-none", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-extrabold text-navy tracking-tight", children: "NUTECH" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] uppercase tracking-widest text-muted-foreground mt-1", children: "Nat'l Univ. of Tech" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "hidden md:flex items-center gap-8 text-sm font-medium text-navy/80", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#programs", className: "hover:text-primary", children: "Programs" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#departments", className: "hover:text-primary", children: "Departments" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#about", className: "hover:text-primary", children: "About" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#admissions", className: "hover:text-primary", children: "Admissions" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/login", className: "text-sm font-medium text-navy hover:text-primary", children: "Login" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "#admissions", className: "hidden sm:inline-flex items-center gap-2 bg-gradient-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-semibold shadow-elegant hover:opacity-95 transition", children: [
          "Apply Now ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden bg-gradient-hero", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: logo, alt: "", "aria-hidden": true, className: "absolute right-[-6%] top-1/2 -translate-y-1/2 w-[720px] max-w-[80vw] opacity-[0.06] pointer-events-none select-none animate-float" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,oklch(0.45_0.12_162/0.08),transparent_50%)]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-7xl mx-auto px-6 py-24 md:py-32 grid md:grid-cols-2 gap-12 items-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1.5 rounded-full text-xs font-semibold mb-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-3.5 w-3.5" }),
            " Admissions Open • Fall 2026"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-5xl md:text-6xl lg:text-7xl font-extrabold text-navy leading-[1.05] tracking-tight", children: [
            "Shape Your Future ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            "with ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-primary", children: "Technology" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed", children: "National University of Technology — Excellence in Education, Innovation, and Research. Join a community building tomorrow's engineers, scientists, and digital leaders." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 flex flex-wrap gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "#admissions", className: "inline-flex items-center gap-2 bg-gradient-primary text-primary-foreground px-7 py-3.5 rounded-xl font-semibold shadow-elegant hover:scale-[1.02] transition", children: [
              "Apply Now ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#programs", className: "inline-flex items-center gap-2 glass text-navy px-7 py-3.5 rounded-xl font-semibold hover:bg-white transition", children: "Explore Programs" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 grid grid-cols-3 gap-6 max-w-md", children: [{
            v: "12k+",
            l: "Students"
          }, {
            v: "300+",
            l: "Faculty"
          }, {
            v: "95%",
            l: "Placement"
          }].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-3xl font-bold text-navy", children: s.v }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground uppercase tracking-wider mt-1", children: s.l })
          ] }, s.l)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative hidden md:block", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative glass rounded-3xl p-8 shadow-elegant", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: logo, alt: "NUTECH", className: "h-24 w-24 mx-auto mb-6" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3", children: [{
              i: CodeXml,
              t: "Modern Curriculum"
            }, {
              i: Award,
              t: "Top Ranked"
            }, {
              i: BookOpen,
              t: "Research Labs"
            }, {
              i: GraduationCap,
              t: "Future Careers"
            }].map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white/60 rounded-xl p-4 border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(c.i, { className: "h-6 w-6 text-primary mb-2" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold text-navy", children: c.t })
            ] }, c.t)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute -top-6 -right-6 bg-gradient-gold rounded-2xl px-4 py-3 shadow-elegant rotate-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-navy/70 font-semibold", children: "HEC Ranked" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-lg font-bold text-navy", children: "⭐ W-Category" })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "departments", className: "py-24 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-14", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-widest text-primary font-bold mb-3", children: "Academic Departments" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-4xl md:text-5xl font-bold text-navy", children: "Explore Our Disciplines" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-muted-foreground max-w-2xl mx-auto", children: "Industry-aligned programs designed to launch your career in the most in-demand fields." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-6", children: DEPARTMENTS.map((d, i) => {
        const Icon = deptIcons[d] || CodeXml;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "group bg-card border rounded-2xl p-7 hover:shadow-elegant hover:-translate-y-1 transition-all", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-xl bg-gradient-primary text-primary-foreground flex items-center justify-center mb-5 group-hover:scale-110 transition", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-6 w-6" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs font-bold text-accent uppercase tracking-wider", children: [
            "Dept. 0",
            i + 1
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-bold text-navy mt-1", children: d }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-3 leading-relaxed", children: "Hands-on labs, modern curriculum, and faculty drawn from leading research institutions." })
        ] }, d);
      }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "programs", className: "py-24 bg-secondary", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-widest text-primary font-bold mb-3", children: "Why NUTECH" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-4xl font-bold text-navy", children: "Where ambition meets opportunity." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-muted-foreground leading-relaxed", children: "We blend rigorous academics with industry exposure — from AI research labs to civil engineering studios — preparing graduates who lead, not follow." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-8 space-y-4", children: ["Industry-linked internships", "HEC-recognized degrees", "Modern smart classrooms", "Active research culture"].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 w-2 rounded-full bg-accent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-navy", children: t })
        ] }, t)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4", children: [{
        v: "8",
        l: "Semesters",
        c: "bg-gradient-primary text-primary-foreground"
      }, {
        v: "11",
        l: "Core Courses",
        c: "bg-gradient-gold text-navy"
      }, {
        v: "5",
        l: "Departments",
        c: "bg-card text-navy border"
      }, {
        v: "24/7",
        l: "Lab Access",
        c: "bg-navy text-white"
      }].map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `${b.c} rounded-2xl p-8 shadow-glass`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-5xl font-extrabold", children: b.v }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium opacity-80 mt-2", children: b.l })
      ] }, b.l)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "admissions", className: "py-24 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-5xl mx-auto px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden rounded-3xl bg-gradient-primary p-12 md:p-16 text-center shadow-elegant", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: logo, alt: "", "aria-hidden": true, className: "absolute -right-12 -bottom-12 w-80 opacity-10" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-4xl md:text-5xl font-bold text-primary-foreground", children: "Begin your NUTECH journey today." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-primary-foreground/80 max-w-xl mx-auto", children: "Applications for the upcoming intake are now open. Take the next step." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-wrap justify-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#", className: "bg-gradient-gold text-navy px-7 py-3.5 rounded-xl font-bold shadow-elegant hover:scale-[1.02] transition", children: "Apply Now" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/login", className: "glass text-white border-white/30 px-7 py-3.5 rounded-xl font-semibold hover:bg-white/10 transition", children: "Portal Login" })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { id: "about", className: "bg-navy text-white/80 py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: logo, alt: "NUTECH", className: "h-9 w-9" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-bold text-white", children: "NUTECH" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-white/50", children: "National University of Technology" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm", children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " NUTECH. All rights reserved."
      ] })
    ] }) })
  ] });
}
export {
  Landing as component
};
