// Local data store backed by localStorage. Single source of truth for the app.
import { useEffect, useState } from "react";

export const DEPARTMENTS = [
  "Computer Science",
  "Information Technology",
  "Software Technology",
  "Civil Engineering",
  "Cyber Security",
] as const;

export const SEMESTERS = [
  "1st Semester","2nd Semester","3rd Semester","4th Semester",
  "5th Semester","6th Semester","7th Semester","8th Semester",
] as const;

export const COURSES = [
  "OOP","OOP Lab","Islamiat","Database","Database Lab",
  "DLD","DLD Lab","Calculus","Probability","MVC","LA",
] as const;

export const TEACHERS = [
  "Faryal","Zainab","Hoorya","Atta","Maryum","Attiya","Tabinda","Molvi Sahab",
] as const;

export type Student = {
  studentId: string;
  fullName: string;
  email: string;
  department: string;
  semester: string;
  courses: string[];
};

export type AttendanceRecord = {
  // key: `${course}|${studentId}|${date(YYYY-MM-DD)}` => 'P' | 'A'
  [key: string]: "P" | "A";
};

type Store = {
  students: Student[];
  attendance: AttendanceRecord;
  auth: { password: string; resetRequiresOld: boolean };
  loggedIn: boolean;
};

const KEY = "nutech_store_v1";

const defaultStore: Store = {
  students: [
    { studentId: "NU-2024-001", fullName: "Ali Khan", email: "ali@nutech.edu.pk", department: "Computer Science", semester: "3rd Semester", courses: ["OOP","OOP Lab","Database","Calculus"] },
    { studentId: "NU-2024-002", fullName: "Sara Ahmed", email: "sara@nutech.edu.pk", department: "Cyber Security", semester: "5th Semester", courses: ["Database","DLD","Probability"] },
    { studentId: "NU-2024-003", fullName: "Bilal Hassan", email: "bilal@nutech.edu.pk", department: "Software Technology", semester: "3rd Semester", courses: ["OOP","OOP Lab","MVC","LA"] },
  ],
  attendance: {},
  auth: { password: "admin123", resetRequiresOld: true },
  loggedIn: false,
};

function read(): Store {
  if (typeof window === "undefined") return defaultStore;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultStore;
    return { ...defaultStore, ...JSON.parse(raw) };
  } catch {
    return defaultStore;
  }
}

function write(s: Store) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(s));
  window.dispatchEvent(new Event("nutech-store"));
}

export const store = {
  get: read,
  set: (updater: (s: Store) => Store) => write(updater(read())),
};

export function useStore(): [Store, (u: (s: Store) => Store) => void] {
  const [s, setS] = useState<Store>(() => read());
  useEffect(() => {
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

export function isLoggedIn(): boolean {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem("nutech_logged_in") === "1";
}
export function setLoggedIn(v: boolean) {
  if (typeof window === "undefined") return;
  if (v) sessionStorage.setItem("nutech_logged_in", "1");
  else sessionStorage.removeItem("nutech_logged_in");
  window.dispatchEvent(new Event("nutech-store"));
}

// Build last-30-days date array (YYYY-MM-DD)
export function monthDates(): string[] {
  const out: string[] = [];
  const today = new Date();
  for (let i = 29; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    out.push(d.toISOString().slice(0, 10));
  }
  return out;
}

export function attendanceKey(course: string, studentId: string, date: string) {
  return `${course}|${studentId}|${date}`;
}
