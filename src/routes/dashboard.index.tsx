import { createFileRoute, Link } from "@tanstack/react-router";
import { DashboardShell, PageHeader, StatCard } from "@/components/DashboardShell";
import { useStore, COURSES, TEACHERS, DEPARTMENTS } from "@/lib/nutech-store";
import { Users, BookOpen, GraduationCap, ClipboardCheck, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/dashboard/")({
  head: () => ({ meta: [{ title: "Dashboard — NUTECH" }] }),
  component: Overview,
});

function Overview() {
  const [s] = useStore();
  const attCount = Object.keys(s.attendance).length;
  return (
    <DashboardShell>
      <PageHeader title="Overview" description="NUTECH tracking system at a glance." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Students" value={s.students.length} icon={Users} />
        <StatCard label="Courses" value={COURSES.length} icon={BookOpen} />
        <StatCard label="Teachers" value={TEACHERS.length} icon={GraduationCap} />
        <StatCard label="Attendance Records" value={attCount} icon={ClipboardCheck} />
      </div>

      <div className="grid md:grid-cols-2 gap-6 mt-8">
        <div className="bg-card border rounded-2xl p-6 shadow-glass">
          <h3 className="font-bold text-navy mb-4">Quick Actions</h3>
          <div className="space-y-2">
            <Link to="/dashboard/students" className="flex items-center justify-between p-3 rounded-lg hover:bg-secondary text-navy">
              <span>Add a new student</span><ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/dashboard/attendance" className="flex items-center justify-between p-3 rounded-lg hover:bg-secondary text-navy">
              <span>Mark attendance</span><ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/dashboard/reports" className="flex items-center justify-between p-3 rounded-lg hover:bg-secondary text-navy">
              <span>View reports</span><ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
        <div className="bg-card border rounded-2xl p-6 shadow-glass">
          <h3 className="font-bold text-navy mb-4">Departments</h3>
          <ul className="space-y-2">
            {DEPARTMENTS.map((d) => (
              <li key={d} className="flex items-center justify-between text-sm">
                <span className="text-navy">{d}</span>
                <span className="text-muted-foreground">
                  {s.students.filter((st) => st.department === d).length} students
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </DashboardShell>
  );
}
