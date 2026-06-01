import { Q as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { Q as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { c as createRouter, a as createRootRouteWithContext, u as useRouter, L as Link, O as Outlet, H as HeadContent, S as Scripts, b as createFileRoute, l as lazyRouteComponent } from "../_libs/tanstack__react-router.mjs";
import { H as redirect } from "../_libs/tanstack__router-core.mjs";
import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "node:stream";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
const appCss = "/assets/styles-Dq-IQ1-g.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-7xl font-bold text-foreground", children: "404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Page not found" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "The page you're looking for doesn't exist or has been moved." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: "Go home"
      }
    ) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router2 = useRouter();
  reactExports.useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold tracking-tight text-foreground", children: "This page didn't load" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Something went wrong on our end. You can try refreshing or head back home." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => {
            router2.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Go home"
        }
      )
    ] })
  ] }) });
}
const Route$9 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "NUTECH — National University of Technology" },
      { name: "description", content: "Shape your future with technology. Excellence in education, innovation and research." },
      { name: "author", content: "NUTECH" },
      { property: "og:title", content: "NUTECH — National University of Technology" },
      { property: "og:description", content: "Shape your future with technology. Excellence in education, innovation and research." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@Lovable" },
      { name: "twitter:title", content: "NUTECH — National University of Technology" },
      { name: "twitter:description", content: "Shape your future with technology. Excellence in education, innovation and research." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/fbdd1bb4-47a2-4201-a190-7054368cdc03/id-preview-b0d92df2--f6366902-0b86-4168-b644-303f99e38405.lovable.app-1780244539433.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/fbdd1bb4-47a2-4201-a190-7054368cdc03/id-preview-b0d92df2--f6366902-0b86-4168-b644-303f99e38405.lovable.app-1780244539433.png" }
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" },
      { rel: "stylesheet", href: appCss }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("head", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$9.useRouteContext();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) });
}
const $$splitComponentImporter$8 = () => import("./login-BzXEJ_kR.mjs");
const Route$8 = createFileRoute("/login")({
  head: () => ({
    meta: [{
      title: "Login — NUTECH"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
const $$splitComponentImporter$7 = () => import("./forgot-password-DgLmRshs.mjs");
const Route$7 = createFileRoute("/forgot-password")({
  head: () => ({
    meta: [{
      title: "Reset Password — NUTECH"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const DEPARTMENTS = [
  "Computer Science",
  "Information Technology",
  "Software Technology",
  "Civil Engineering",
  "Cyber Security"
];
const SEMESTERS = [
  "1st Semester",
  "2nd Semester",
  "3rd Semester",
  "4th Semester",
  "5th Semester",
  "6th Semester",
  "7th Semester",
  "8th Semester"
];
const COURSES = [
  "OOP",
  "OOP Lab",
  "Islamiat",
  "Database",
  "Database Lab",
  "DLD",
  "DLD Lab",
  "Calculus",
  "Probability",
  "MVC",
  "LA"
];
const TEACHERS = [
  "Faryal",
  "Zainab",
  "Hoorya",
  "Atta",
  "Maryum",
  "Attiya",
  "Tabinda",
  "Molvi Sahab"
];
const KEY = "nutech_store_v1";
const defaultStore = {
  students: [
    { studentId: "NU-2024-001", fullName: "Ali Khan", email: "ali@nutech.edu.pk", department: "Computer Science", semester: "3rd Semester", courses: ["OOP", "OOP Lab", "Database", "Calculus"] },
    { studentId: "NU-2024-002", fullName: "Sara Ahmed", email: "sara@nutech.edu.pk", department: "Cyber Security", semester: "5th Semester", courses: ["Database", "DLD", "Probability"] },
    { studentId: "NU-2024-003", fullName: "Bilal Hassan", email: "bilal@nutech.edu.pk", department: "Software Technology", semester: "3rd Semester", courses: ["OOP", "OOP Lab", "MVC", "LA"] }
  ],
  attendance: {},
  auth: { password: "admin123", resetRequiresOld: true },
  loggedIn: false
};
function read() {
  if (typeof window === "undefined") return defaultStore;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultStore;
    return { ...defaultStore, ...JSON.parse(raw) };
  } catch {
    return defaultStore;
  }
}
function write(s) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(s));
  window.dispatchEvent(new Event("nutech-store"));
}
const store = {
  get: read,
  set: (updater) => write(updater(read()))
};
function useStore() {
  const [s, setS] = reactExports.useState(() => read());
  reactExports.useEffect(() => {
    const sync = () => setS(read());
    window.addEventListener("nutech-store", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("nutech-store", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return [s, (u) => store.set(u)];
}
function isLoggedIn() {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem("nutech_logged_in") === "1";
}
function setLoggedIn(v) {
  if (typeof window === "undefined") return;
  if (v) sessionStorage.setItem("nutech_logged_in", "1");
  else sessionStorage.removeItem("nutech_logged_in");
  window.dispatchEvent(new Event("nutech-store"));
}
function monthDates() {
  const out = [];
  const today = /* @__PURE__ */ new Date();
  for (let i = 29; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    out.push(d.toISOString().slice(0, 10));
  }
  return out;
}
function attendanceKey(course, studentId, date) {
  return `${course}|${studentId}|${date}`;
}
const $$splitComponentImporter$6 = () => import("./dashboard-BFsOu0JM.mjs");
const Route$6 = createFileRoute("/dashboard")({
  beforeLoad: () => {
    if (typeof window !== "undefined" && !isLoggedIn()) {
      throw redirect({
        to: "/login"
      });
    }
  },
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./index-CMFxNcx-.mjs");
const Route$5 = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "NUTECH — National University of Technology"
    }, {
      name: "description",
      content: "Shape your future with technology. Excellence in Education, Innovation and Research at NUTECH."
    }, {
      property: "og:title",
      content: "NUTECH — Shape Your Future with Technology"
    }, {
      property: "og:description",
      content: "Premier technology university — Computer Science, Cyber Security, Software Tech, IT, Civil Engineering."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./dashboard.index-43lfC6ui.mjs");
const Route$4 = createFileRoute("/dashboard/")({
  head: () => ({
    meta: [{
      title: "Dashboard — NUTECH"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./dashboard.students-Ds3FHR4i.mjs");
const Route$3 = createFileRoute("/dashboard/students")({
  head: () => ({
    meta: [{
      title: "Students — NUTECH"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./dashboard.reports-CS3e8Mo4.mjs");
const Route$2 = createFileRoute("/dashboard/reports")({
  head: () => ({
    meta: [{
      title: "Reports — NUTECH"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./dashboard.attendance-DgAk8cbm.mjs");
const Route$1 = createFileRoute("/dashboard/attendance")({
  head: () => ({
    meta: [{
      title: "Attendance — NUTECH"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./dashboard.attendance._course-D7pRxUfU.mjs");
const Route = createFileRoute("/dashboard/attendance/$course")({
  head: ({
    params
  }) => ({
    meta: [{
      title: `${params.course} Attendance — NUTECH`
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const LoginRoute = Route$8.update({
  id: "/login",
  path: "/login",
  getParentRoute: () => Route$9
});
const ForgotPasswordRoute = Route$7.update({
  id: "/forgot-password",
  path: "/forgot-password",
  getParentRoute: () => Route$9
});
const DashboardRoute = Route$6.update({
  id: "/dashboard",
  path: "/dashboard",
  getParentRoute: () => Route$9
});
const IndexRoute = Route$5.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$9
});
const DashboardIndexRoute = Route$4.update({
  id: "/",
  path: "/",
  getParentRoute: () => DashboardRoute
});
const DashboardStudentsRoute = Route$3.update({
  id: "/students",
  path: "/students",
  getParentRoute: () => DashboardRoute
});
const DashboardReportsRoute = Route$2.update({
  id: "/reports",
  path: "/reports",
  getParentRoute: () => DashboardRoute
});
const DashboardAttendanceRoute = Route$1.update({
  id: "/attendance",
  path: "/attendance",
  getParentRoute: () => DashboardRoute
});
const DashboardAttendanceCourseRoute = Route.update({
  id: "/$course",
  path: "/$course",
  getParentRoute: () => DashboardAttendanceRoute
});
const DashboardAttendanceRouteChildren = {
  DashboardAttendanceCourseRoute
};
const DashboardAttendanceRouteWithChildren = DashboardAttendanceRoute._addFileChildren(DashboardAttendanceRouteChildren);
const DashboardRouteChildren = {
  DashboardAttendanceRoute: DashboardAttendanceRouteWithChildren,
  DashboardReportsRoute,
  DashboardStudentsRoute,
  DashboardIndexRoute
};
const DashboardRouteWithChildren = DashboardRoute._addFileChildren(
  DashboardRouteChildren
);
const rootRouteChildren = {
  IndexRoute,
  DashboardRoute: DashboardRouteWithChildren,
  ForgotPasswordRoute,
  LoginRoute
};
const routeTree = Route$9._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  COURSES as C,
  DEPARTMENTS as D,
  Route as R,
  SEMESTERS as S,
  TEACHERS as T,
  setLoggedIn as a,
  attendanceKey as b,
  monthDates as m,
  router as r,
  store as s,
  useStore as u
};
