import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { DashboardShell, PageHeader } from "@/components/DashboardShell";
import { COURSES } from "@/lib/nutech-store";
import { BookOpen } from "lucide-react";

export const Route = createFileRoute("/dashboard/attendance")({
  head: () => ({ meta: [{ title: "Attendance — NUTECH" }] }),
  component: Attendance,
});

function Attendance() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const isIndex = path === "/dashboard/attendance" || path === "/dashboard/attendance/";

  if (!isIndex) return <Outlet />;

  return (
    <DashboardShell>
      <PageHeader title="Attendance" description="Pick a course to view and mark attendance." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {COURSES.map((c) => (
          <Link
            key={c}
            to="/dashboard/attendance/$course"
            params={{ course: c }}
            className="group bg-card border rounded-2xl p-6 hover:shadow-elegant hover:-translate-y-0.5 transition flex items-center gap-4"
          >
            <div className="h-12 w-12 rounded-xl bg-gradient-primary text-primary-foreground flex items-center justify-center group-hover:scale-110 transition">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <div className="font-semibold text-navy">{c}</div>
              <div className="text-xs text-muted-foreground">View enrolled students</div>
            </div>
          </Link>
        ))}
      </div>
    </DashboardShell>
  );
}
