export interface Child {
  id: string;
  name: string;
  grade: string;
  school: string;
  avatarColor: string; // Tailind class name like 'bg-indigo-500' or similar
  clubs?: string[];
  sports?: string[];
  notes?: string;
}

export type EventCategory =
  | 'Parent-Teacher Meeting'
  | 'Field Trip'
  | 'Exam/Quiz'
  | 'Sports/Arts'
  | 'Holiday'
  | 'Homework/Project'
  | 'General';

export interface SchoolEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  time: string; // e.g. "09:00 AM", "All Day"
  childId: string; // Child ID or 'All' or 'General'
  description: string;
  category: EventCategory;
  location: string;
  source: string; // "Manually Added", "Extracted from School Email", or "Google Workspace"
}

export type SchoolAppCategory =
  | 'Learning Portal'
  | 'Grades & Attendance'
  | 'Communication'
  | 'Lunch & Payments'
  | 'Other';

export interface SchoolApp {
  id: string;
  title: string;
  url: string;
  category: SchoolAppCategory;
  description: string;
}

// Preset app suggestions that NZ parents usually need to launch
export const PRESET_SCHOOL_APPS: Omit<SchoolApp, 'id'>[] = [
  {
    title: "HERO by Linc-Ed",
    url: "https://hero.linc-ed.com",
    category: "Communication",
    description: "Highly popular NZ-designed parent app for checking student learning progress, community notices, and school calendar updates."
  },
  {
    title: "Kindo School Shop",
    url: "https://store.mykindo.co.nz",
    category: "Lunch & Payments",
    description: "New Zealand's leading simple online shop for school lunches, class donations, sausage sizzles, and sport activity fees."
  },
  {
    title: "KAMAR Portal",
    url: "https://www.kamar.nz",
    category: "Grades & Attendance",
    description: "Standard NZ student management portal for high schoolers. Access timetable, NCEA credit counts, and real-time attendance logs."
  },
  {
    title: "Edge Student Portal",
    url: "https://www.edgelearning.co.nz",
    category: "Grades & Attendance",
    description: "Kiwi student details platform to monitor academic reports, national curriculum progress, and term fee invoices."
  },
  {
    title: "Seesaw",
    url: "https://web.seesaw.me",
    category: "Learning Portal",
    description: "Widely used across NZ primary classrooms to capture student voice, portfolio photos, and direct teacher messaging feedback."
  },
  {
    title: "Google Classroom",
    url: "https://classroom.google.com",
    category: "Learning Portal",
    description: "Central educational suite for Intermediate and Secondary students to submit essay papers and task booklets."
  }
];

// Color options for kids
export const CHILlD_AVATAR_COLORS = [
  { value: "bg-rose-500", text: "Rose Red", hex: "#f43f5e" },
  { value: "bg-indigo-500", text: "Indigo Blue", hex: "#6366f1" },
  { value: "bg-emerald-500", text: "Emerald Green", hex: "#10b981" },
  { value: "bg-amber-500", text: "Amber Yellow", hex: "#f59e0b" },
  { value: "bg-violet-500", text: "Violet Purple", hex: "#8b5cf6" },
  { value: "bg-sky-500", text: "Sky Blue", hex: "#0ea5e9" },
  { value: "bg-orange-500", text: "Orange Orange", hex: "#f97316" }
];
