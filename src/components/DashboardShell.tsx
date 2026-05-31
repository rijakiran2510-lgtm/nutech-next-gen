import { Link, useRouterState } from "@tanstack/react-router";
import { GraduationCap, LogOut, Users, ClipboardCheck, BarChart3, Home } from "lucide-react";
import logo from "@/assets/nutech-logo.svg";
import { setLoggedIn } from "@/lib/nutech-store";
import { useNavigate } from "@tanstack/react-router";

const nav = [
  { to: "/dashboard", label: "Overview", icon: Home },
  { to: "/dashboard/students", label: "Students", icon: Users },
  { to: "/dashboard/attendance", label: "Attendance", icon: ClipboardCheck },
  { to: "/dashboard/reports", label: "Reports", icon: BarChart3 },
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const path = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="min-h-screen bg-secondary">
      <aside className="fixed inset-y-0 left-0 w-64 bg-navy text-white p-6 hidden md:flex flex-col">
        <Link to="/" className="flex items-center gap-3 mb-10">
          <img src={logo} alt="NUTECH" className="h-10 w-10" />
          <div>
            <div className="font-bold text-lg leading-none">NUTECH</div>
            <div className="text-xs text-white/60 mt-1">Tracking System</div>
          </div>
        </Link>
        <nav className="space-y-1 flex-1">
          {nav.map((item) => {
            const active = path === item.to || (item.to !== "/dashboard" && path.startsWith(item.to));
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition ${
                  active ? "bg-primary text-primary-foreground" : "text-white/70 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <button
          onClick={() => { setLoggedIn(false); navigate({ to: "/login" }); }}
          className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-white/70 hover:bg-white/5 hover:text-white"
        >
          <LogOut className="h-4 w-4" /> Logout
        </button>
      </aside>
      <main className="md:ml-64 p-6 md:p-10">{children}</main>
    </div>
  );
}

export function PageHeader({ title, description, action }: { title: string; description?: string; action?: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between mb-8 gap-4">
      <div>
        <h1 className="text-3xl font-bold text-navy">{title}</h1>
        {description && <p className="text-muted-foreground mt-1">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function StatCard({ label, value, icon: Icon }: { label: string; value: string | number; icon: any }) {
  return (
    <div className="bg-card rounded-xl p-6 shadow-glass border">
      <div className="flex items-center gap-4">
        <div className="h-12 w-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
          <Icon className="h-6 w-6" />
        </div>
        <div>
          <div className="text-2xl font-bold text-navy">{value}</div>
          <div className="text-sm text-muted-foreground">{label}</div>
        </div>
      </div>
    </div>
  );
}
