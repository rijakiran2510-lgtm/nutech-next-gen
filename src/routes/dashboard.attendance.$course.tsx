import { createFileRoute, Link } from "@tanstack/react-router";
import { DashboardShell, PageHeader } from "@/components/DashboardShell";
import { useStore, monthDates, attendanceKey } from "@/lib/nutech-store";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/dashboard/attendance/$course")({
  head: ({ params }) => ({ meta: [{ title: `${params.course} Attendance — NUTECH` }] }),
  component: CourseAttendance,
});

function CourseAttendance() {
  const { course } = Route.useParams();
  const [s, setS] = useStore();
  const enrolled = s.students.filter((st) => st.courses.includes(course));
  const dates = monthDates();

  const toggle = (studentId: string, date: string) => {
    const k = attendanceKey(course, studentId, date);
    const curr = s.attendance[k];
    const next = curr === "P" ? "A" : curr === "A" ? undefined : "P";
    setS((store) => {
      const att = { ...store.attendance };
      if (next === undefined) delete att[k];
      else att[k] = next;
      return { ...store, attendance: att };
    });
  };

  const fmt = (d: string) => {
    const date = new Date(d);
    return { day: date.getDate(), month: date.toLocaleDateString("en", { month: "short" }) };
  };

  return (
    <DashboardShell>
      <PageHeader
        title={`${course} — Attendance`}
        description={`${enrolled.length} students enrolled • 30-day window. Click a cell to toggle Present / Absent / Clear.`}
        action={
          <Link to="/dashboard/attendance" className="inline-flex items-center gap-2 text-sm text-navy hover:text-primary">
            <ArrowLeft className="h-4 w-4" /> All courses
          </Link>
        }
      />

      {enrolled.length === 0 ? (
        <div className="bg-card border rounded-2xl p-12 text-center text-muted-foreground">
          No students are enrolled in this course yet. Add students and assign this course on the Students page.
        </div>
      ) : (
        <div className="bg-card border rounded-2xl shadow-glass overflow-auto">
          <table className="min-w-full text-xs">
            <thead className="bg-secondary text-navy sticky top-0 z-10">
              <tr>
                <th className="text-left p-3 font-semibold sticky left-0 bg-secondary z-20 min-w-[180px]">Student ID</th>
                <th className="text-left p-3 font-semibold sticky left-[180px] bg-secondary z-20 min-w-[180px]">Name</th>
                {dates.map((d) => {
                  const f = fmt(d);
                  return (
                    <th key={d} className="p-1 font-semibold text-center w-10 border-l">
                      <div className="text-[10px] text-muted-foreground">{f.month}</div>
                      <div>{f.day}</div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {enrolled.map((st) => (
                <tr key={st.studentId} className="border-t">
                  <td className="p-3 font-mono text-primary font-semibold sticky left-0 bg-card">{st.studentId}</td>
                  <td className="p-3 text-navy sticky left-[180px] bg-card whitespace-nowrap">{st.fullName}</td>
                  {dates.map((d) => {
                    const v = s.attendance[attendanceKey(course, st.studentId, d)];
                    return (
                      <td key={d} className="p-1 text-center border-l">
                        <button
                          onClick={() => toggle(st.studentId, d)}
                          title={`${st.fullName} — ${d}`}
                          className={`h-7 w-7 rounded font-bold text-[11px] transition ${
                            v === "P" ? "bg-primary text-primary-foreground" :
                            v === "A" ? "bg-destructive text-destructive-foreground" :
                            "bg-secondary text-muted-foreground hover:bg-secondary/70"
                          }`}
                        >
                          {v ?? "·"}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="mt-4 flex items-center gap-6 text-sm">
        <div className="flex items-center gap-2"><span className="h-4 w-4 rounded bg-primary inline-block" /> Present</div>
        <div className="flex items-center gap-2"><span className="h-4 w-4 rounded bg-destructive inline-block" /> Absent</div>
        <div className="flex items-center gap-2"><span className="h-4 w-4 rounded bg-secondary border inline-block" /> Not marked</div>
      </div>
    </DashboardShell>
  );
}
