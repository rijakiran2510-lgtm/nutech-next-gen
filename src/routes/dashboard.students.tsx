import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { DashboardShell, PageHeader } from "@/components/DashboardShell";
import { useStore, DEPARTMENTS, SEMESTERS, COURSES, type Student } from "@/lib/nutech-store";
import { Plus, Trash2, X } from "lucide-react";

export const Route = createFileRoute("/dashboard/students")({
  head: () => ({ meta: [{ title: "Students — NUTECH" }] }),
  component: Students,
});

function Students() {
  const [s, setS] = useStore();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<Student>({
    studentId: "", fullName: "", email: "",
    department: DEPARTMENTS[0], semester: SEMESTERS[0], courses: [],
  });
  const [err, setErr] = useState("");

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.studentId.trim()) { setErr("Student ID is mandatory."); return; }
    if (!form.fullName.trim()) { setErr("Full name is required."); return; }
    if (s.students.some((x) => x.studentId === form.studentId)) {
      setErr("A student with this ID already exists."); return;
    }
    setS((curr) => ({ ...curr, students: [...curr.students, form] }));
    setOpen(false);
    setForm({ studentId: "", fullName: "", email: "", department: DEPARTMENTS[0], semester: SEMESTERS[0], courses: [] });
    setErr("");
  };

  const remove = (id: string) => {
    if (!confirm("Delete this student?")) return;
    setS((curr) => ({ ...curr, students: curr.students.filter((x) => x.studentId !== id) }));
  };

  const toggleCourse = (c: string) => {
    setForm((f) => ({
      ...f,
      courses: f.courses.includes(c) ? f.courses.filter((x) => x !== c) : [...f.courses, c],
    }));
  };

  return (
    <DashboardShell>
      <PageHeader
        title="Students"
        description="Manage student records. Student ID is required."
        action={
          <button onClick={() => setOpen(true)} className="bg-gradient-primary text-primary-foreground px-4 py-2.5 rounded-lg font-semibold inline-flex items-center gap-2 shadow-elegant">
            <Plus className="h-4 w-4" /> Add Student
          </button>
        }
      />

      <div className="bg-card border rounded-2xl overflow-hidden shadow-glass">
        <table className="w-full text-sm">
          <thead className="bg-secondary text-navy">
            <tr>
              <th className="text-left p-4 font-semibold">Student ID</th>
              <th className="text-left p-4 font-semibold">Name</th>
              <th className="text-left p-4 font-semibold">Department</th>
              <th className="text-left p-4 font-semibold">Semester</th>
              <th className="text-left p-4 font-semibold">Courses</th>
              <th className="p-4"></th>
            </tr>
          </thead>
          <tbody>
            {s.students.map((st) => (
              <tr key={st.studentId} className="border-t hover:bg-secondary/50">
                <td className="p-4 font-mono text-primary font-semibold">{st.studentId}</td>
                <td className="p-4 text-navy">{st.fullName}</td>
                <td className="p-4 text-muted-foreground">{st.department}</td>
                <td className="p-4 text-muted-foreground">{st.semester}</td>
                <td className="p-4">
                  <div className="flex flex-wrap gap-1">
                    {st.courses.map((c) => (
                      <span key={c} className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full">{c}</span>
                    ))}
                  </div>
                </td>
                <td className="p-4 text-right">
                  <button onClick={() => remove(st.studentId)} className="text-destructive hover:bg-destructive/10 p-2 rounded">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
            {s.students.length === 0 && (
              <tr><td colSpan={6} className="p-8 text-center text-muted-foreground">No students yet. Click "Add Student" to begin.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 bg-navy/50 backdrop-blur-sm flex items-center justify-center p-4 z-50" onClick={() => setOpen(false)}>
          <div className="bg-card rounded-2xl p-6 w-full max-w-lg shadow-elegant" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-navy">Add Student</h2>
              <button onClick={() => setOpen(false)}><X className="h-5 w-5 text-muted-foreground" /></button>
            </div>
            <form onSubmit={add} className="space-y-3">
              <div>
                <label className="text-sm font-medium text-navy">Student ID *</label>
                <input value={form.studentId} onChange={(e) => setForm({ ...form, studentId: e.target.value })}
                  placeholder="e.g. NU-2024-010" className="mt-1 w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none" />
              </div>
              <div>
                <label className="text-sm font-medium text-navy">Full Name *</label>
                <input value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="mt-1 w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none" />
              </div>
              <div>
                <label className="text-sm font-medium text-navy">Email</label>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-1 w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium text-navy">Department</label>
                  <select value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })}
                    className="mt-1 w-full px-3 py-2 border rounded-lg bg-white">
                    {DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-navy">Semester</label>
                  <select value={form.semester} onChange={(e) => setForm({ ...form, semester: e.target.value })}
                    className="mt-1 w-full px-3 py-2 border rounded-lg bg-white">
                    {SEMESTERS.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-navy">Courses</label>
                <div className="mt-2 flex flex-wrap gap-2 max-h-40 overflow-y-auto">
                  {COURSES.map((c) => (
                    <button key={c} type="button" onClick={() => toggleCourse(c)}
                      className={`text-xs px-3 py-1.5 rounded-full border transition ${
                        form.courses.includes(c) ? "bg-primary text-primary-foreground border-primary" : "bg-white text-navy hover:border-primary"
                      }`}>
                      {c}
                    </button>
                  ))}
                </div>
              </div>
              {err && <p className="text-sm text-destructive">{err}</p>}
              <button type="submit" className="w-full bg-gradient-primary text-primary-foreground py-2.5 rounded-lg font-semibold mt-2">
                Save Student
              </button>
            </form>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
