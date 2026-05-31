import { createFileRoute, Link } from "@tanstack/react-router";
import logo from "@/assets/nutech-logo.svg";
import { DEPARTMENTS } from "@/lib/nutech-store";
import { ArrowRight, GraduationCap, Cpu, ShieldCheck, Code2, Building2, Award, Sparkles, BookOpen } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NUTECH — National University of Technology" },
      { name: "description", content: "Shape your future with technology. Excellence in Education, Innovation and Research at NUTECH." },
      { property: "og:title", content: "NUTECH — Shape Your Future with Technology" },
      { property: "og:description", content: "Premier technology university — Computer Science, Cyber Security, Software Tech, IT, Civil Engineering." },
    ],
  }),
  component: Landing,
});

const deptIcons: Record<string, any> = {
  "Computer Science": Code2,
  "Information Technology": Cpu,
  "Software Technology": Sparkles,
  "Civil Engineering": Building2,
  "Cyber Security": ShieldCheck,
};

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <header className="sticky top-0 z-40 glass">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="NUTECH logo" className="h-10 w-10" />
            <div className="leading-none">
              <div className="font-extrabold text-navy tracking-tight">NUTECH</div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground mt-1">Nat'l Univ. of Tech</div>
            </div>
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-navy/80">
            <a href="#programs" className="hover:text-primary">Programs</a>
            <a href="#departments" className="hover:text-primary">Departments</a>
            <a href="#about" className="hover:text-primary">About</a>
            <a href="#admissions" className="hover:text-primary">Admissions</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/login" className="text-sm font-medium text-navy hover:text-primary">Login</Link>
            <a href="#admissions" className="hidden sm:inline-flex items-center gap-2 bg-gradient-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-semibold shadow-elegant hover:opacity-95 transition">
              Apply Now <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-hero">
        {/* Watermark logo */}
        <img
          src={logo}
          alt=""
          aria-hidden
          className="absolute right-[-6%] top-1/2 -translate-y-1/2 w-[720px] max-w-[80vw] opacity-[0.06] pointer-events-none select-none animate-float"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,oklch(0.45_0.12_162/0.08),transparent_50%)]" />

        <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1.5 rounded-full text-xs font-semibold mb-6">
              <Sparkles className="h-3.5 w-3.5" /> Admissions Open • Fall 2026
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-navy leading-[1.05] tracking-tight">
              Shape Your Future <br />
              with <span className="text-gradient-primary">Technology</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
              National University of Technology — Excellence in Education,
              Innovation, and Research. Join a community building tomorrow's engineers,
              scientists, and digital leaders.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#admissions" className="inline-flex items-center gap-2 bg-gradient-primary text-primary-foreground px-7 py-3.5 rounded-xl font-semibold shadow-elegant hover:scale-[1.02] transition">
                Apply Now <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#programs" className="inline-flex items-center gap-2 glass text-navy px-7 py-3.5 rounded-xl font-semibold hover:bg-white transition">
                Explore Programs
              </a>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6 max-w-md">
              {[
                { v: "12k+", l: "Students" },
                { v: "300+", l: "Faculty" },
                { v: "95%", l: "Placement" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="text-3xl font-bold text-navy">{s.v}</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual card */}
          <div className="relative hidden md:block">
            <div className="relative glass rounded-3xl p-8 shadow-elegant">
              <img src={logo} alt="NUTECH" className="h-24 w-24 mx-auto mb-6" />
              <div className="grid grid-cols-2 gap-3">
                {[
                  { i: Code2, t: "Modern Curriculum" },
                  { i: Award, t: "Top Ranked" },
                  { i: BookOpen, t: "Research Labs" },
                  { i: GraduationCap, t: "Future Careers" },
                ].map((c) => (
                  <div key={c.t} className="bg-white/60 rounded-xl p-4 border">
                    <c.i className="h-6 w-6 text-primary mb-2" />
                    <div className="text-sm font-semibold text-navy">{c.t}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute -top-6 -right-6 bg-gradient-gold rounded-2xl px-4 py-3 shadow-elegant rotate-3">
              <div className="text-xs text-navy/70 font-semibold">HEC Ranked</div>
              <div className="text-lg font-bold text-navy">⭐ W-Category</div>
            </div>
          </div>
        </div>
      </section>

      {/* Departments */}
      <section id="departments" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="text-xs uppercase tracking-widest text-primary font-bold mb-3">Academic Departments</div>
            <h2 className="text-4xl md:text-5xl font-bold text-navy">Explore Our Disciplines</h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">Industry-aligned programs designed to launch your career in the most in-demand fields.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {DEPARTMENTS.map((d, i) => {
              const Icon = deptIcons[d] || Code2;
              return (
                <div key={d} className="group bg-card border rounded-2xl p-7 hover:shadow-elegant hover:-translate-y-1 transition-all">
                  <div className="h-12 w-12 rounded-xl bg-gradient-primary text-primary-foreground flex items-center justify-center mb-5 group-hover:scale-110 transition">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="text-xs font-bold text-accent uppercase tracking-wider">Dept. 0{i + 1}</div>
                  <h3 className="text-xl font-bold text-navy mt-1">{d}</h3>
                  <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                    Hands-on labs, modern curriculum, and faculty drawn from leading research institutions.
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Programs / why */}
      <section id="programs" className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-xs uppercase tracking-widest text-primary font-bold mb-3">Why NUTECH</div>
            <h2 className="text-4xl font-bold text-navy">Where ambition meets opportunity.</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              We blend rigorous academics with industry exposure — from AI research labs to civil
              engineering studios — preparing graduates who lead, not follow.
            </p>
            <ul className="mt-8 space-y-4">
              {["Industry-linked internships","HEC-recognized degrees","Modern smart classrooms","Active research culture"].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-accent" />
                  <span className="text-navy">{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { v: "8", l: "Semesters", c: "bg-gradient-primary text-primary-foreground" },
              { v: "11", l: "Core Courses", c: "bg-gradient-gold text-navy" },
              { v: "5", l: "Departments", c: "bg-card text-navy border" },
              { v: "24/7", l: "Lab Access", c: "bg-navy text-white" },
            ].map((b) => (
              <div key={b.l} className={`${b.c} rounded-2xl p-8 shadow-glass`}>
                <div className="text-5xl font-extrabold">{b.v}</div>
                <div className="text-sm font-medium opacity-80 mt-2">{b.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="admissions" className="py-24 bg-background">
        <div className="max-w-5xl mx-auto px-6">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-primary p-12 md:p-16 text-center shadow-elegant">
            <img src={logo} alt="" aria-hidden className="absolute -right-12 -bottom-12 w-80 opacity-10" />
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground">Begin your NUTECH journey today.</h2>
            <p className="mt-4 text-primary-foreground/80 max-w-xl mx-auto">Applications for the upcoming intake are now open. Take the next step.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a href="#" className="bg-gradient-gold text-navy px-7 py-3.5 rounded-xl font-bold shadow-elegant hover:scale-[1.02] transition">Apply Now</a>
              <Link to="/login" className="glass text-white border-white/30 px-7 py-3.5 rounded-xl font-semibold hover:bg-white/10 transition">Portal Login</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="about" className="bg-navy text-white/80 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src={logo} alt="NUTECH" className="h-9 w-9" />
            <div>
              <div className="font-bold text-white">NUTECH</div>
              <div className="text-xs text-white/50">National University of Technology</div>
            </div>
          </div>
          <p className="text-sm">© {new Date().getFullYear()} NUTECH. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
