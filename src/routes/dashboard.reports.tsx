import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { DashboardShell, PageHeader } from "@/components/DashboardShell";
import { useStore, COURSES, attendanceKey, monthDates } from "@/lib/nutech-store";

export const Route = createFileRoute("/dashboard/reports")({
  head: () => ({ meta: [{ title: "Reports — NUTECH" }] }),
  component: Reports,
});

function Reports() {
  const [s] = useStore();
  const [tab, setTab] = useState<"course" | "student">("course");
  const dates = monthDates();

  const courseSummary = useMemo(() => {
    return COURSES.map((c) => {
      const enrolled = s.students.filter((st) => st.courses.includes(c));
      let p = 0, a = 0;
      for (const st of enrolled) for (const d of dates) {
        const v = s.attendance[attendanceKey(c, st.studentId, d)];
        if (v === "P") p++; else if (v === "A") a++;
      }
      const total = p + a;
      const pct = total ? Math.round((p / total) * 100) : 0;
      return { course: c, enrolled: enrolled.length, p, a, pct };
    });
  }, [s, dates]);

  const studentSummary = useMemo(() => {
    return s.students.map((st) => {
      let p = 0, a = 0;
      for (const c of st.courses) for (const d of dates) {
        const v = s.attendance[attendanceKey(c, st.studentId, d)];
        if (v === "P") p++; else if (v === "A") a++;
      }
      const total = p + a;
      const pct = total ? Math.round((p / total) * 100) : 0;
      return { ...st, p, a, pct };
    });
  }, [s, dates]);

  return (
    <DashboardShell>
      <PageHeader title="Attendance Reports" description="Course-wise and student-wise summaries for the last 30 days." />

      <div className="inline-flex bg-secondary rounded-lg p-1 mb-6">
        {(["course", "student"] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-md text-sm font-semibold capitalize transition ${
              tab === t ? "bg-card text-navy shadow-glass" : "text-muted-foreground hover:text-navy"
            }`}>
            {t}-wise
          </button>
        ))}
      </div>

      <div className="bg-card border rounded-2xl overflow-hidden shadow-glass">
        {tab === "course" ? (
          <table className="w-full text-sm">
            <thead className="bg-secondary text-navy">
              <tr>
                <th className="text-left p-4">Course</th>
                <th className="text-left p-4">Enrolled</th>
                <th className="text-left p-4">Present</th>
                <th className="text-left p-4">Absent</th>
                <th className="text-left p-4">Attendance %</th>
              </tr>
            </thead>
            <tbody>
              {courseSummary.map((r) => (
                <tr key={r.course} className="border-t">
                  <td className="p-4 font-semibold text-navy">{r.course}</td>
                  <td className="p-4">{r.enrolled}</td>
                  <td className="p-4 text-primary font-semibold">{r.p}</td>
                  <td className="p-4 text-destructive font-semibold">{r.a}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 max-w-[160px] h-2 bg-secondary rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-primary" style={{ width: `${r.pct}%` }} />
                      </div>
                      <span className="font-semibold text-navy w-12">{r.pct}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-secondary text-navy">
              <tr>
                <th className="text-left p-4">Student ID</th>
                <th className="text-left p-4">Name</th>
                <th className="text-left p-4">Department</th>
                <th className="text-left p-4">Present</th>
                <th className="text-left p-4">Absent</th>
                <th className="text-left p-4">Attendance %</th>
              </tr>
            </thead>
            <tbody>
              {studentSummary.map((r) => (
                <tr key={r.studentId} className="border-t">
                  <td className="p-4 font-mono text-primary font-semibold">{r.studentId}</td>
                  <td className="p-4 text-navy">{r.fullName}</td>
                  <td className="p-4 text-muted-foreground">{r.department}</td>
                  <td className="p-4 text-primary font-semibold">{r.p}</td>
                  <td className="p-4 text-destructive font-semibold">{r.a}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 max-w-[160px] h-2 bg-secondary rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-primary" style={{ width: `${r.pct}%` }} />
                      </div>
                      <span className="font-semibold text-navy w-12">{r.pct}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </DashboardShell>
  );
}
