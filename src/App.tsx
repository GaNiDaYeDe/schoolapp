import React, { useState, useEffect } from "react";
import { 
  Calendar, 
  Mail, 
  ExternalLink, 
  Plus, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  MapPin, 
  Sparkles, 
  UserPlus, 
  TrendingUp, 
  BookOpen, 
  Check, 
  Trash2, 
  Edit, 
  ChevronLeft,
  ChevronRight, 
  X,
  FileText,
  Info,
  Laptop,
  CheckSquare,
  Square
} from "lucide-react";
import { 
  Child, 
  SchoolEvent, 
  SchoolApp, 
  PRESET_SCHOOL_APPS, 
  CHILlD_AVATAR_COLORS 
} from "./types";

// Types for local interactive needs
interface UrgentTask {
  id: string;
  title: string;
  dueDate: string;
  completed: boolean;
  childId: string;
}

// Preset Email templates to help parent try the AI capability instantly
const SAMPLE_EMAILS = [
  {
    label: " Marae Visit Permission",
    subject: "Epsom Normal School: Year 5 Education Outside The Classroom (EOTC) Marae Trip & Pōwhiri",
    body: `Kia ora Parents/Caregivers of Year 5 students (including Leo),

We are excited to share details about our upcoming Term 2 EOTC local curriculum visit to Orakei Marae to support our students' Te Ao Māori learning!

Date: Thursday, June 04, 2026
Meeting point: Epsom Normal School gate at 08:30 AM. Buses will leave promptly and we will return before the 03:00 PM bell.
Requirements: All students must wear comfortable mufti clothing appropriate for a Marae (shoulders covered, long trousers or skirt). Please pack a large lunchbox and a refillable water bottle.
Cost: $12.50 per student. Please pay and sign the consent forms online via the HERO App or Kindo Shop by next Monday.

If you have completed your police vetting and would love to participate as a parent helper / chaperone, please let Ms. Davis know ASAP.

Ngā mihi nui,
The Year 5 Teaching Team`
  },
  {
    label: " Matariki Celebration & Sizzle",
    subject: "Kowhai Intermediate Newsletter: Matariki Hāngī Feed and Cross Country",
    body: `Kia ora Kowhai Intermediate Whānau,

Please lock in the key school events for our upcoming Term 2 celebrations:

1. Matariki Celebrations & Community Hāngī: Thursday afternoon, May 28, 2026, from 04:30 PM onwards on the school field. Pre-order your family Hāngī packs via the Kindo School Shop before Tuesday ($10.50 per pack). There will be student performances starting with Maya's class!
2. School-wide Cross Country: Monday morning, June 8, 2026. Warmups begin at 09:15 AM on the back field. Please ensure students bring their house colours, clean running sneakers, and a warm fleece/change of clothes in case of rain.

Volunteer marshalling helpers are still required! Please email register@kowhai.school.nz if you can stand by the tracks.

Mā te wā,
Kowhai Intermediate School Office`
  },
  {
    label: " Math Progress & Exam Prep",
    subject: "Year 8 Mid-Term Mathematics Assessment Guidelines",
    body: `Re: Year 8 Mathematical Stage assessments (Maya)

Dear Whānau,

As we reach the middle of school Term 2, our classroom assessment blocks are scheduled for next week.

Math Assessment: Tuesday morning, June 2, 2026 at 10:00 AM. This assessment validates student stages in curriculum additive, multiplicative, and fractional reasoning levels.
Homework Portfolio Submission: Thursday, June 4, 2026 online via HERO by 05:00 PM. This counts as 20% of the midterm assessment.

Please check the homework logs sent home in your child's communication folder on Friday. Optional learning support workshops are hosted after-school in the Library every Tuesday and Thursday afternoon starting at 03:15 PM.

Kind regards,
Mr. Albright, Assistant Principal`
  }
];

// Authentic NZ-themed emails list for automated background syncing simulator
const NZ_SIMULATION_EMAILS = [
  {
    sender: "Epsom Normal Admin <admin@epsomnormal.school.nz>",
    subject: "Urgent Year 5 Winter Camp Gear List & Kindo Fee Contribution",
    body: `Kia ora Epsom Normal Families,

This is a follow-up school notification regarding our upcoming Year 5 EOTC Winter Camp scheduled for Tuesday, June 9, 2026.

Date of Camp: Tuesday, June 09, 2026
Location: Hunua Ranges Outdoor Centre (Auckland)
What to bring: Warm thermal layers, waterproof fleece, sleeping bag, pillow, and solid running shoes.
Deadline: All medical sheets and permission clearances must be approved via the HERO app by Monday afternoon, June 1, 2026.
Activity fee payment: A camp contribution of $45 is requested. Please process this on-time via the Kindo School Shop portal.

Parent volunteer helpers must lodge their police vetting clearance directly with the office.

Ngā mihi,
The Year 5 Teaching Team`
  },
  {
    sender: "Kowhai Intermediate Sports <sports@kowhai.school.nz>",
    subject: "Kowhai Intermediate Match Update: Central Zone Inter-School Hockey Tourney",
    body: `Kia ora Whānau,

Maya has been selected to represent Kowhai Intermediate in our upcoming Central Zone Hockey tournament!

Tournament Date: Wednesday, June 10, 2026
Game timing: Match activities commence at 09:30 AM. Team buses depart Kowhai Intermediate gate at 08:30 AM.
Location: Auckland Hockey Stadium (Lloyd Elsmore Park)
Required uniform: Full school sports uniform with protective shin guards and safety mouthguard. Please pack a substantial lunch box and refillable water bottle.
Cost: $15 transport and venue fee payable via Kindo Shop by June 08.

Please contact our sports coordinator if you can assist with team transport or marshalling referee support.

Mā te wā,
Kowhai Intermediate Sports Office`
  },
  {
    sender: "Epsom Normal PTA <pta@epsomnormal.org.nz>",
    subject: "Epsom Normal School Matariki Sausage Sizzle Pre-Order Forms",
    body: `Kia ora Parents & Caregivers,

Our highly anticipated Matariki Celebration Sausage Sizzle lunch is scheduled for next month!

Date: Friday, June 05, 2026 at 12:00 PM.
Sausages: $2.50 each (regular beef or vegetarian options available).
Action required: All pre-orders must be completed through the Kindo School Shop on or before Wednesday, June 3rd. We cannot accept cash orders on the day.
All proceeds go toward funding new Year 5 computer learning program hubs.

Thank you so much for your support!
Epsom Normal School PTA`
  }
];

export default function App() {
  // --- STATE ---
  const [children, setChildren] = useState<Child[]>(() => {
    const saved = localStorage.getItem("school_tracker_children");
    if (saved) return JSON.parse(saved);
    return [
      { 
        id: "child-1", 
        name: "Leo", 
        grade: "Year 5", 
        school: "Epsom Normal School", 
        avatarColor: "bg-rose-500",
        clubs: ["Coding Club", "Kiwi Kapa Haka Choir"],
        sports: ["Hockey Sub-Juniors", "Junior Cricket"],
        notes: "Enjoys morning sport training sessions."
      },
      { 
        id: "child-2", 
        name: "Maya", 
        grade: "Year 8", 
        school: "Kowhai Intermediate", 
        avatarColor: "bg-indigo-500",
        clubs: ["Intermediate Chess", "Symphony Orchestra"],
        sports: ["Central Zone Hockey Team", "Athletics Club"],
        notes: "Keeps an eye on HEROs notices for homework schedules."
      }
    ];
  });

  const [events, setEvents] = useState<SchoolEvent[]>(() => {
    const saved = localStorage.getItem("school_tracker_events");
    if (saved) return JSON.parse(saved);
    return [
      {
        id: "event-1",
        title: "Term 2 Parent-Teacher Interviews",
        date: "2026-05-28",
        time: "04:30 PM",
        childId: "child-1",
        description: "3-Way Student-Led Conference to discuss Leo's reading portfolio progress, Year 5 core mathematics stages, and personal goal setting.",
        category: "Parent-Teacher Meeting",
        location: "Block C, Classroom 14 (Epsom Normal)",
        source: "Extracted from School Email"
      },
      {
        id: "event-2",
        title: "Matariki Hāngī & Kapa Haka Event",
        date: "2026-05-30",
        time: "04:30 PM",
        childId: "child-2",
        description: "Community celebration with performances. Pre-ordered family hāngī packs must be collected before the pōwhiri ceremony.",
        category: "Sports/Arts",
        location: "Kowhai Intermediate Main Quad",
        source: "Manual"
      },
      {
        id: "event-3",
        title: "Marae Trip EOTC Permission Due",
        date: "2026-06-01",
        time: "03:00 PM",
        childId: "child-1",
        description: "Final deadline to authorize Leo's EOTC consent form and pay the $12.50 contribution fee via the Kindo School Shop.",
        category: "Field Trip",
        location: "Epsom Normal Office",
        source: "Extracted from School Email"
      },
      {
        id: "event-4",
        title: "Mathematics Curricular Stage Test",
        date: "2026-06-02",
        time: "10:00 AM",
        childId: "child-2",
        description: "Focuses on fractions and proportional reasoning. Maya needs to bring a ruler, pencils and rubber.",
        category: "Exam/Quiz",
        location: "Learning Studio 4 (Kowhai)",
        source: "Extracted from School Email"
      }
    ];
  });

  const [schoolApps, setSchoolApps] = useState<SchoolApp[]>(() => {
    const saved = localStorage.getItem("school_tracker_apps");
    if (saved) return JSON.parse(saved);
    // Grab the first 4 presets as defaults
    return PRESET_SCHOOL_APPS.slice(0, 4).map((app, index) => ({
      ...app,
      id: `app-${index + 1}`
    }));
  });

  const [urgentTasks, setUrgentTasks] = useState<UrgentTask[]>(() => {
    const saved = localStorage.getItem("school_tracker_tasks");
    if (saved) return JSON.parse(saved);
    return [
      { id: "task-1", title: "Approve Leo's Marae Trip permission form via HERO", dueDate: "2026-06-01", completed: false, childId: "child-1" },
      { id: "task-2", title: "Order Matariki family Hāngī pack via Kindo", dueDate: "2026-05-28", completed: true, childId: "child-2" },
      { id: "task-3", title: "Authorize $20 contribution for sport uniform", dueDate: "2026-05-30", completed: false, childId: "child-1" }
    ];
  });

  // Snapshot details that are dynamically linkable to kids
  const [academicStats, setAcademicStats] = useState<Record<string, { gpa: string, attendance: string, libraryIssues: number, notes: string }>>(() => {
    const saved = localStorage.getItem("school_tracker_stats");
    if (saved) return JSON.parse(saved);
    return {
      "child-1": { gpa: "Above Expected", attendance: "98.5%", libraryIssues: 1, notes: "Excellent progress in reading. Supporting mathematical fractions and stage 6 counting strategies." },
      "child-2": { gpa: "Excellence (NCEA)", attendance: "97.2%", libraryIssues: 0, notes: "Outstanding creative writer achievements. Preparing science project exhibits for Term 3 competition." }
    };
  });

  // Active filters and views
  const [selectedChildFilter, setSelectedChildFilter] = useState<string>("All"); // "All" or childId
  const [selectedEventCategoryFilter, setSelectedEventCategoryFilter] = useState<string>("All");

  // Email Paste state
  const [pastedEmail, setPastedEmail] = useState("");
  const [selectedPresetLabel, setSelectedPresetLabel] = useState<string>("");
  const [isParsingEmail, setIsParsingEmail] = useState(false);
  const [parsedResults, setParsedResults] = useState<any[] | null>(null);
  const [parseError, setParseError] = useState<string | null>(null);

  // Modal and Drawer States
  const [isAddChildModalOpen, setIsAddChildModalOpen] = useState(false);
  const [isEditChildModalOpen, setIsEditChildModalOpen] = useState(false);
  const [editingChild, setEditingChild] = useState<Child | null>(null);
  const [isAddEventModalOpen, setIsAddEventModalOpen] = useState(false);
  const [isAddAppModalOpen, setIsAddAppModalOpen] = useState(false);
  const [isEditStatsModalOpen, setIsEditStatsModalOpen] = useState(false);
  const [activeEventDetail, setActiveEventDetail] = useState<SchoolEvent | null>(null);

  // Form inputs
  const [newChildName, setNewChildName] = useState("");
  const [newChildGrade, setNewChildGrade] = useState("");
  const [newChildSchool, setNewChildSchool] = useState("");
  const [newChildColor, setNewChildColor] = useState("bg-[#ef4444]"); // default or similar class
  const [newChildClubs, setNewChildClubs] = useState("");
  const [newChildSports, setNewChildSports] = useState("");
  const [newChildNotes, setNewChildNotes] = useState("");

  // Edit child states
  const [editChildName, setEditChildName] = useState("");
  const [editChildGrade, setEditChildGrade] = useState("");
  const [editChildSchool, setEditChildSchool] = useState("");
  const [editChildColor, setEditChildColor] = useState("");
  const [editChildClubs, setEditChildClubs] = useState("");
  const [editChildSports, setEditChildSports] = useState("");
  const [editChildNotes, setEditChildNotes] = useState("");

  const [newEventTitle, setNewEventTitle] = useState("");
  const [newEventDate, setNewEventDate] = useState("2026-05-25");
  const [newEventTime, setNewEventTime] = useState("09:00 AM");
  const [newEventChildId, setNewEventChildId] = useState("All");
  const [newEventCategory, setNewEventCategory] = useState<any>("General");
  const [newEventDesc, setNewEventDesc] = useState("");
  const [newEventLocation, setNewEventLocation] = useState("");

  const [newAppTitle, setNewAppTitle] = useState("");
  const [newAppUrl, setNewAppUrl] = useState("");
  const [newAppCategory, setNewAppCategory] = useState<any>("Learning Portal");
  const [newAppDesc, setNewAppDesc] = useState("");

  const [quickTaskText, setQuickTaskText] = useState("");
  const [quickTaskChild, setQuickTaskChild] = useState("All");

  // Academic stat edit inputs
  const [editStatsChildId, setEditStatsChildId] = useState("");
  const [editGPA, setEditGPA] = useState("A");
  const [editAttendance, setEditAttendance] = useState("98%");
  const [editLibraryCount, setEditLibraryCount] = useState(0);
  const [editNotes, setEditNotes] = useState("");

  // Visual Month Calendar & Custom Toast / Safe Confirmation states
  const [eventsViewTab, setEventsViewTab] = useState<"list" | "calendar">("list");
  const [currentCalMonth, setCurrentCalMonth] = useState<number>(6); // June 25, 2026 is default as most school dates reside there
  const [currentCalYear, setCurrentCalYear] = useState<number>(2026);
  const [showModalDeleteConfirm, setShowModalDeleteConfirm] = useState<boolean>(false);
  const [childIdToDeleteConfirm, setChildIdToDeleteConfirm] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({ message, type });
    // Auto clear toast after 4 seconds
    setTimeout(() => {
      setToast(prev => {
        if (prev?.message === message) return null;
        return prev;
      });
    }, 4000);
  };

  // Live School Mail Hook Simulator States
  const [isSimulationRunning, setIsSimulationRunning] = useState(false);
  const [simulationCountdown, setSimulationCountdown] = useState<number | null>(null);
  const [activeNotification, setActiveNotification] = useState<{
    id: string;
    sender: string;
    subject: string;
    status: 'receiving' | 'parsing' | 'synced' | 'error';
    importedCount: number;
    details?: string;
  } | null>(null);

  // Auto parsing executor from webhook
  const handleAutoUpdateFromEmail = (emailSubject: string, extractedEvents: any[]) => {
    if (!extractedEvents || extractedEvents.length === 0) return 0;
    
    const eventsToAdd: SchoolEvent[] = [];
    const tasksToAdd: UrgentTask[] = [];

    extractedEvents.forEach((extEv, idx) => {
      // Map extracted child name to children IDs
      let matchedChildId = "All";
      if (extEv.childName) {
        const kidMatch = children.find(c => c.name.toLowerCase() === extEv.childName.toLowerCase());
        if (kidMatch) {
          matchedChildId = kidMatch.id;
        }
      }

      eventsToAdd.push({
        id: `event-auto-${Date.now()}-${idx}-${Math.random().toString(36).substr(2, 4)}`,
        title: extEv.title,
        date: extEv.date || new Date().toISOString().split('T')[0],
        time: extEv.time || "All Day",
        childId: matchedChildId,
        description: extEv.description,
        category: extEv.category || "General",
        location: extEv.location || "Main Campus",
        source: `Auto-Synced from School Email`
      });

      if (extEv.title.toLowerCase().includes("permission") || extEv.title.toLowerCase().includes("due") || extEv.title.toLowerCase().includes("slip") || extEv.title.toLowerCase().includes("pay") || extEv.title.toLowerCase().includes("form") || extEv.title.toLowerCase().includes("sizzle") || extEv.title.toLowerCase().includes("camp")) {
        tasksToAdd.push({
          id: `task-auto-${Date.now()}-${idx}-${Math.random().toString(36).substr(2, 4)}`,
          title: `Action: ${extEv.title}`,
          dueDate: extEv.date || new Date().toISOString().split('T')[0],
          completed: false,
          childId: matchedChildId
        });
      }
    });

    setEvents(prev => [...eventsToAdd, ...prev]);
    if (tasksToAdd.length > 0) {
      setUrgentTasks(prev => [...tasksToAdd, ...prev]);
    }

    return eventsToAdd.length;
  };

  // Immediate Emulation Trigger
  const triggerSimulatedEmailArrival = async (index?: number) => {
    // Pick an email to simulate (either specific or random cycle)
    const emailIdx = index !== undefined ? index : Math.floor(Math.random() * NZ_SIMULATION_EMAILS.length);
    const selectedEmail = NZ_SIMULATION_EMAILS[emailIdx];

    const notificationId = `notice-${Date.now()}`;
    setActiveNotification({
      id: notificationId,
      sender: selectedEmail.sender,
      subject: selectedEmail.subject,
      status: 'receiving',
      importedCount: 0
    });

    // Step 1: Simulate network delay of 1.5s
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setActiveNotification(prev => prev && prev.id === notificationId ? { ...prev, status: 'parsing' as const } : prev);

    // Step 2: Fire automatic parse via actual API endpoint proxy
    try {
      const response = await fetch("/api/parse-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          emailText: selectedEmail.body,
          childrenNames: children.map(c => c.name)
        })
      });

      if (!response.ok) {
        throw new Error(`Cloud parse failed (status ${response.status})`);
      }

      const resData = await response.json();
      if (resData.events && Array.isArray(resData.events)) {
        // Step 3: AUTO-UPDATE STATE SECURELY FOR PARENT
        const addedCount = handleAutoUpdateFromEmail(selectedEmail.subject, resData.events);
        
        setActiveNotification(prev => prev && prev.id === notificationId ? { 
          ...prev, 
          status: 'synced' as const, 
          importedCount: addedCount,
          details: `Processed via Gemini. Auto-added ${addedCount} calendar events and tasks directly into Leo & Maya's profiles.`
        } : prev);
      } else {
        throw new Error("No structured events found inside payload.");
      }
    } catch (err: any) {
      console.error(err);
      setActiveNotification(prev => prev && prev.id === notificationId ? { 
        ...prev, 
        status: 'error' as const,
        details: err?.message || "Missing Gemini API key validation or connection timed out."
      } : prev);
    }
  };

  // Simulation Timer Hook Loop
  useEffect(() => {
    let interval: any = null;
    let countdownInterval: any = null;

    if (isSimulationRunning) {
      setSimulationCountdown(30);

      countdownInterval = setInterval(() => {
        setSimulationCountdown(prev => {
          if (prev === null || prev <= 1) {
            return 30; // reset
          }
          return prev - 1;
        });
      }, 1000);

      interval = setInterval(() => {
        triggerSimulatedEmailArrival();
      }, 30000);
    } else {
      setSimulationCountdown(null);
    }

    return () => {
      if (interval) clearInterval(interval);
      if (countdownInterval) clearInterval(countdownInterval);
    };
  }, [isSimulationRunning]);

  // --- SAVE TO LOCALSTORAGE ---
  useEffect(() => {
    localStorage.setItem("school_tracker_children", JSON.stringify(children));
  }, [children]);

  useEffect(() => {
    localStorage.setItem("school_tracker_events", JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem("school_tracker_apps", JSON.stringify(schoolApps));
  }, [schoolApps]);

  useEffect(() => {
    localStorage.setItem("school_tracker_tasks", JSON.stringify(urgentTasks));
  }, [urgentTasks]);

  useEffect(() => {
    localStorage.setItem("school_tracker_stats", JSON.stringify(academicStats));
  }, [academicStats]);

  // --- HANDLERS ---
  const handleOpenEditChildModal = (childId: string) => {
    const child = children.find(c => c.id === childId);
    if (!child) return;
    setEditingChild(child);
    setEditChildName(child.name);
    setEditChildGrade(child.grade);
    setEditChildSchool(child.school);
    setEditChildColor(child.avatarColor);
    setEditChildClubs(child.clubs ? child.clubs.join(", ") : "");
    setEditChildSports(child.sports ? child.sports.join(", ") : "");
    setEditChildNotes(child.notes || "");
    setShowModalDeleteConfirm(false);
    setIsEditChildModalOpen(true);
  };

  const handleSaveChild = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingChild) return;
    
    const cleanClubs = editChildClubs.split(',').map(s => s.trim()).filter(Boolean);
    const cleanSports = editChildSports.split(',').map(s => s.trim()).filter(Boolean);

    const updatedChildren = children.map(c => c.id === editingChild.id ? {
      ...c,
      name: editChildName.trim() || c.name,
      grade: editChildGrade.trim() || c.grade,
      school: editChildSchool.trim() || c.school,
      avatarColor: editChildColor || c.avatarColor,
      clubs: cleanClubs,
      sports: cleanSports,
      notes: editChildNotes.trim()
    } : c);

    setChildren(updatedChildren);
    setIsEditChildModalOpen(false);
    setEditingChild(null);
  };

  const handleAddChild = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChildName.trim()) return;
    const cleanName = newChildName.trim();
    const newId = `child-${Date.now()}`;
    
    const cleanClubs = newChildClubs.split(',').map(s => s.trim()).filter(Boolean);
    const cleanSports = newChildSports.split(',').map(s => s.trim()).filter(Boolean);

    const newKid: Child = {
      id: newId,
      name: cleanName,
      grade: newChildGrade || "Unassigned Grade",
      school: newChildSchool || "Unassigned School",
      avatarColor: newChildColor,
      clubs: cleanClubs,
      sports: cleanSports,
      notes: newChildNotes.trim()
    };
    setChildren([...children, newKid]);

    // Initialize stats configuration
    setAcademicStats(prev => ({
      ...prev,
      [newId]: { gpa: "A", attendance: "100%", libraryIssues: 0, notes: newChildNotes.trim() || "New academic student profile configured." }
    }));

    // Reset fields
    setNewChildName("");
    setNewChildGrade("");
    setNewChildSchool("");
    setNewChildColor("bg-rose-500");
    setNewChildClubs("");
    setNewChildSports("");
    setNewChildNotes("");
    setIsAddChildModalOpen(false);
  };

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEventTitle.trim() || !newEventDate) return;
    const targetEvent: SchoolEvent = {
      id: `event-${Date.now()}`,
      title: newEventTitle.trim(),
      date: newEventDate,
      time: newEventTime || "All Day",
      childId: newEventChildId,
      description: newEventDesc.trim(),
      category: newEventCategory,
      location: newEventLocation.trim() || "Main Campus",
      source: "Manually Added"
    };

    setEvents([...events, targetEvent]);

    // Reset fields
    setNewEventTitle("");
    setNewEventDate("");
    setNewEventTime("08:00 AM");
    setNewEventChildId("All");
    setNewEventCategory("General");
    setNewEventDesc("");
    setNewEventLocation("");
    setIsAddEventModalOpen(false);
  };

  const handleAddApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAppTitle.trim() || !newAppUrl.trim()) return;

    let cleanUrl = newAppUrl.trim();
    if (!/^https?:\/\//i.test(cleanUrl)) {
      cleanUrl = `https://${cleanUrl}`;
    }

    const appItem: SchoolApp = {
      id: `app-${Date.now()}`,
      title: newAppTitle.trim(),
      url: cleanUrl,
      category: newAppCategory,
      description: newAppDesc.trim() || "Parent portal service link."
    };

    setSchoolApps([...schoolApps, appItem]);

    // Reset fields
    setNewAppTitle("");
    setNewAppUrl("");
    setNewAppCategory("Learning Portal");
    setNewAppDesc("");
    setIsAddAppModalOpen(false);
  };

  const handlePresetAppAdd = (preset: Omit<SchoolApp, 'id'>) => {
    const isAlreadyAdded = schoolApps.some(app => app.title.toLowerCase() === preset.title.toLowerCase());
    if (isAlreadyAdded) {
      showToast(`"${preset.title}" app portal is already in your dashboard!`, "info");
      return;
    }
    const targetApp: SchoolApp = {
      ...preset,
      id: `app-${Date.now()}`
    };
    setSchoolApps([...schoolApps, targetApp]);
    showToast(`Successfully added ${preset.title} to your portals list.`, "success");
  };

  const handleDeleteApp = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    const appToDelete = schoolApps.find(a => a.id === id);
    setSchoolApps(schoolApps.filter(a => a.id !== id));
    showToast(`Launch portal "${appToDelete?.title || ""}" deleted successfully.`, "info");
  };

  const handleDeleteEvent = (id: string) => {
    const eventToDelete = events.find(ev => ev.id === id);
    setEvents(events.filter(ev => ev.id !== id));
    if (activeEventDetail?.id === id) {
      setActiveEventDetail(null);
    }
    showToast(`Event "${eventToDelete?.title || ""}" deleted from calendar.`, "info");
  };

  const handleDeleteChild = (id: string) => {
    const targetChild = children.find(c => c.id === id);
    if (!targetChild) return;
    setChildren(children.filter(c => c.id !== id));
    // Reset filter if active child was deleted
    if (selectedChildFilter === id) {
      setSelectedChildFilter("All");
    }
    // Keep events but remap them to 'All'
    setEvents(events.map(ev => ev.childId === id ? { ...ev, childId: "All" } : ev));
    showToast(`${targetChild.name}'s school profile and academic archives cleared.`, "info");
  };

  const handleToggleTask = (id: string) => {
    setUrgentTasks(urgentTasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const handleDeleteTask = (id: string) => {
    setUrgentTasks(urgentTasks.filter(t => t.id !== id));
  };

  const handleQuickTaskAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickTaskText.trim()) return;
    const newTask: UrgentTask = {
      id: `task-${Date.now()}`,
      title: quickTaskText.trim(),
      dueDate: new Date().toISOString().split('T')[0], // default to outer today
      completed: false,
      childId: quickTaskChild
    };
    setUrgentTasks([newTask, ...urgentTasks]);
    setQuickTaskText("");
  };

  // --- EMULATED EMAIL PARSER CALLS ---
  const handleSelectPresetEmail = (presetIdx: number) => {
    const preset = SAMPLE_EMAILS[presetIdx];
    setPastedEmail(preset.body);
    setSelectedPresetLabel(preset.label);
    setParseError(null);
    setParsedResults(null);
  };

  const handleParseEmail = async () => {
    if (!pastedEmail.trim()) {
      setParseError("Please enter or paste school notification/email content first.");
      return;
    }

    setIsParsingEmail(true);
    setParseError(null);
    setParsedResults(null);

    try {
      const response = await fetch("/api/parse-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          emailText: pastedEmail,
          childrenNames: children.map(c => c.name)
        })
      });

      if (!response.ok) {
        const errPayload = await response.json().catch(() => ({}));
        throw new Error(errPayload.error || `Server returned error code ${response.status}`);
      }

      const resData = await response.json();
      if (resData.events && Array.isArray(resData.events)) {
        setParsedResults(resData.events);
      } else {
        throw new Error("Events property not found in response.");
      }
    } catch (err: any) {
      console.error(err);
      setParseError(err.message || "Failed to parse email. Please verify Gemini API settings in secrets.");
    } finally {
      setIsParsingEmail(false);
    }
  };

  const handleImportExtractedEvent = (idx: number) => {
    if (!parsedResults) return;
    const extEv = parsedResults[idx];
    
    // Map extracted child name to children IDs
    let matchedChildId = "All";
    if (extEv.childName) {
      const kidMatch = children.find(c => c.name.toLowerCase() === extEv.childName.toLowerCase());
      if (kidMatch) {
        matchedChildId = kidMatch.id;
      }
    }

    const verifiedEvent: SchoolEvent = {
      id: `event-extracted-${Date.now()}-${idx}`,
      title: extEv.title,
      date: extEv.date || new Date().toISOString().split('T')[0],
      time: extEv.time || "All Day",
      childId: matchedChildId,
      description: extEv.description,
      category: extEv.category || "General",
      location: extEv.location || "Main Campus",
      source: "Extracted from School Email"
    };

    setEvents([verifiedEvent, ...events]);

    // Also inject some urgent task if relevant
    if (extEv.title.toLowerCase().includes("permission") || extEv.title.toLowerCase().includes("due") || extEv.title.toLowerCase().includes("slip")) {
      const relativeTask: UrgentTask = {
        id: `task-ext-${Date.now()}-${idx}`,
        title: `Sign / action: ${extEv.title}`,
        dueDate: extEv.date,
        completed: false,
        childId: matchedChildId
      };
      setUrgentTasks(prev => [relativeTask, ...prev]);
    }

    // Remove from active parsedResults list so parent has a feedback indicator
    setParsedResults(parsedResults.filter((_, i) => i !== idx));
  };

  const handleImportAllExtractedEvents = () => {
    if (!parsedResults || parsedResults.length === 0) return;
    
    const elementsToAdd: SchoolEvent[] = [];
    const tasksToAdd: UrgentTask[] = [];

    parsedResults.forEach((extEv, idx) => {
      let matchedChildId = "All";
      if (extEv.childName) {
        const kidMatch = children.find(c => c.name.toLowerCase() === extEv.childName.toLowerCase());
        if (kidMatch) {
          matchedChildId = kidMatch.id;
        }
      }

      elementsToAdd.push({
        id: `event-extracted-${Date.now()}-${idx}`,
        title: extEv.title,
        date: extEv.date || new Date().toISOString().split('T')[0],
        time: extEv.time || "All Day",
        childId: matchedChildId,
        description: extEv.description,
        category: extEv.category || "General",
        location: extEv.location || "Main School Campus",
        source: "Extracted from School Email"
      });

      if (extEv.title.toLowerCase().includes("permission") || extEv.title.toLowerCase().includes("due") || extEv.title.toLowerCase().includes("slip") || extEv.title.toLowerCase().includes("sign")) {
        tasksToAdd.push({
          id: `task-ext-all-${Date.now()}-${idx}`,
          title: `Sign / action: ${extEv.title}`,
          dueDate: extEv.date,
          completed: false,
          childId: matchedChildId
        });
      }
    });

    setEvents([...elementsToAdd, ...events]);
    if (tasksToAdd.length > 0) {
      setUrgentTasks([...tasksToAdd, ...urgentTasks]);
    }

    setParsedResults([]);
    showToast(`Successfully imported ${elementsToAdd.length} school events into your calendar!`, "success");
  };

  // Stats edit helpers
  const handleOpenStatsEdit = (childId: string) => {
    const currentStats = academicStats[childId] || { gpa: "A", attendance: "98%", libraryIssues: 0, notes: "" };
    setEditStatsChildId(childId);
    setEditGPA(currentStats.gpa);
    setEditAttendance(currentStats.attendance);
    setEditLibraryCount(currentStats.libraryIssues);
    setEditNotes(currentStats.notes);
    setIsEditStatsModalOpen(true);
  };

  const handleSaveStats = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editStatsChildId) return;
    setAcademicStats(prev => ({
      ...prev,
      [editStatsChildId]: {
        gpa: editGPA,
        attendance: editAttendance,
        libraryIssues: Number(editLibraryCount),
        notes: editNotes
      }
    }));
    setIsEditStatsModalOpen(false);
  };

  // --- FILTERS LOGIC ---
  const filteredEvents = events.filter(ev => {
    const passesChild = selectedChildFilter === "All" || ev.childId === "All" || ev.childId === selectedChildFilter;
    const passesCategory = selectedEventCategoryFilter === "All" || ev.category === selectedEventCategoryFilter;
    return passesChild && passesCategory;
  }).sort((a,b) => a.date.localeCompare(b.date));

  // Count metrics
  const activeUrgentCount = urgentTasks.filter(t => !t.completed).length;

  // Render Category Badge styles
  const getCategoryTheme = (category: string) => {
    switch (category) {
      case 'Parent-Teacher Meeting':
        return { bg: "bg-emerald-50 text-emerald-700 border-emerald-200", indicator: "bg-emerald-500" };
      case 'Field Trip':
        return { bg: "bg-indigo-50 text-indigo-700 border-indigo-200", indicator: "bg-indigo-500" };
      case 'Exam/Quiz':
        return { bg: "bg-rose-50 text-rose-700 border-rose-200", indicator: "bg-rose-500" };
      case 'Sports/Arts':
        return { bg: "bg-amber-50 text-amber-700 border-amber-200", indicator: "bg-amber-500" };
      case 'Holiday':
        return { bg: "bg-sky-50 text-sky-700 border-sky-200", indicator: "bg-sky-500" };
      case 'Homework/Project':
        return { bg: "bg-purple-50 text-purple-700 border-purple-200", indicator: "bg-purple-500" };
      default:
        return { bg: "bg-slate-100 text-slate-700 border-slate-200", indicator: "bg-slate-400" };
    }
  };

  // Format nice human friendly date
  const formatHumanDate = (dateStr: string) => {
    try {
      const parts = dateStr.split('-');
      if (parts.length !== 3) return dateStr;
      const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
      return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", weekday: "short" });
    } catch {
      return dateStr;
    }
  };

  const getDayAndMonth = (dateStr: string) => {
    try {
      const parts = dateStr.split('-');
      if (parts.length !== 3) return { day: "??", month: "???" };
      const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
      return {
        day: d.getDate().toString(),
        month: d.toLocaleDateString("en-US", { month: "short" })
      };
    } catch {
      return { day: "??", month: "???" };
    }
  };

  return (
    <div id="school-event-app" className="min-h-screen bg-[#F8FAFC] flex flex-col p-4 md:p-8 font-sans text-slate-900 transition-colors selection:bg-indigo-100">
      
      {/* Header Section */}
      <header className="max-w-7xl w-full mx-auto flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center mb-4">
        <div id="brand-header" className="flex items-center gap-3">
          <div className="w-12 h-12 bg-emerald-600 rounded-[1.25rem] flex items-center justify-center text-white font-extrabold text-xl shadow-md cursor-default font-mono">
            NZ
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tight text-slate-900 flex items-center gap-1.5">
              SchoolSync <span className="text-emerald-600 font-extrabold">Aotearoa</span>
              <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full font-black">2026</span>
            </h1>
            <p className="text-xs text-slate-500 font-medium">
              Epsom Normal & Kowhai Intermediate • Automated Term Notifications Reader
            </p>
          </div>
        </div>

        {/* Children selector controller block */}
        <div id="children-portal-capsule" className="flex items-center gap-2 bg-white px-3 py-2 rounded-2xl border border-slate-200 shadow-sm w-full sm:w-auto">
          <span className="text-xs font-bold text-slate-400 mr-1 uppercase tracking-wider hidden md:inline">Kiwi Kids:</span>
          
          <div className="flex -space-x-1 hover:space-x-1 transition-all">
            {children.map((child) => {
              const theme = children.find(c => c.id === child.id);
              const isSelected = selectedChildFilter === child.id;
              return (
                <button
                  key={child.id}
                  onClick={() => {
                    setSelectedChildFilter(child.id);
                  }}
                  title={`Click to filter list for ${child.name}`}
                  className={`w-9 h-9 rounded-full ${theme?.avatarColor || "bg-indigo-600"} text-white border-2 ${isSelected ? "border-slate-800 scale-110 shadow-md ring-2 ring-indigo-500/25" : "border-white"} flex items-center justify-center text-xs font-black transition-all transform hover:scale-110 shadow-sm relative group cursor-pointer`}
                >
                  {child.name.slice(0, 2).toUpperCase()}
                </button>
              );
            })}
          </div>

          <div className="h-6 w-px bg-slate-200"></div>

          <button
            onClick={() => setSelectedChildFilter("All")}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              selectedChildFilter === "All"
                ? "bg-slate-900 text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            All Children
          </button>

          {selectedChildFilter !== "All" && (
            <button
              onClick={() => handleOpenEditChildModal(selectedChildFilter)}
              className="px-3 py-1.5 bg-indigo-50 hover:bg-slate-900 hover:text-white text-indigo-700 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1 border border-indigo-200 cursor-pointer animate-in fade-in duration-200 shrink-0"
              title="Click to edit focused student's info, sports or clubs"
            >
              <Edit className="w-3.5 h-3.5" />
              <span>Edit Info</span>
            </button>
          )}

          <button
            onClick={() => setIsAddChildModalOpen(true)}
            id="btn-add-child-trigger"
            title="Register/Add another child"
            className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* High Visibility Focus Student Banner positioned at top left workspace */}
      <div className="max-w-7xl w-full mx-auto mb-6">
        {(() => {
          const selectedChild = children.find(c => c.id === selectedChildFilter);
          return (
            <div 
              id="active-child-indicator-bar" 
              className={`p-4 rounded-3xl border transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 shadow-xs ${
                selectedChildFilter === "All"
                  ? "bg-slate-900 text-white border-slate-800"
                  : selectedChild?.avatarColor === "bg-rose-500"
                  ? "bg-rose-50 border-rose-200 text-rose-950"
                  : selectedChild?.avatarColor === "bg-indigo-500"
                  ? "bg-indigo-50 border-indigo-200 text-indigo-950"
                  : "bg-emerald-50 border-emerald-200 text-emerald-950"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-extrabold text-sm shadow-xs ${
                  selectedChildFilter === "All" ? "bg-slate-800" : selectedChild?.avatarColor
                }`}>
                  {selectedChildFilter === "All" ? "👥" : selectedChild?.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] uppercase font-black tracking-wider opacity-70">CURRENT FOCUS Student PROFILE</span>
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                  </div>
                  <h2 className="text-base font-black tracking-tight mt-0.5 leading-none">
                    {selectedChildFilter === "All" ? (
                      <span>Viewing all accounts — safeguards enabled to avoid student calendar overlap</span>
                    ) : (
                      <span>Active Focus: <strong className="underline decoration-indigo-500 decoration-2 font-black text-rose-600 sm:text-indigo-600">{selectedChild?.name}</strong> • Enrolled in <strong className="font-extrabold">{selectedChild?.grade}</strong> at <strong className="font-extrabold">{selectedChild?.school}</strong></span>
                    )}
                  </h2>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {selectedChildFilter !== "All" && (
                  <button
                    onClick={() => handleOpenEditChildModal(selectedChildFilter)}
                    className="text-[10px] bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold px-3 py-1 rounded-xl transition-all cursor-pointer shadow-xs"
                    title="Edit focused student's info, profile, sports or clubs"
                  >
                    Edit Profile
                  </button>
                )}
                
                <span className="text-[10px] font-bold px-3 py-1 bg-black/10 rounded-full hidden md:inline">
                  {selectedChildFilter === "All" ? "Sausage sizzles, camps and homework combined" : "Filtered focus active — prevents parent mistakes"}
                </span>
                
                {selectedChildFilter !== "All" && (
                  <button 
                    onClick={() => setSelectedChildFilter("All")}
                    className="text-[10px] bg-slate-800 hover:bg-slate-700 text-white font-extrabold px-3 py-1 rounded-xl transition-colors shrink-0 cursor-pointer"
                  >
                    View All Kids
                  </button>
                )}
              </div>
            </div>
          );
        })()}
      </div>

      {/* Main Bento Grid Container */}
      <main className="max-w-7xl w-full mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 flex-1">
        
        {/* upcoming events section (bento layout larger - col span 2, row-span-2) */}
        <section 
          id="upcoming-events-bento-card" 
          className="col-span-1 md:col-span-2 md:row-span-2 bg-white rounded-[2rem] p-6 border border-slate-200 shadow-xs flex flex-col relative"
        >
          {/* Calendar top decoration */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-5">
            <div>
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-indigo-600 animate-pulse animate-duration-1000"></div>
                <h2 className="text-xl font-black text-slate-800 tracking-tight">NZ School Dates</h2>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">Automated relative Kiwi student alerts & schedules</p>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              {/* Slider switch */}
              <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200/40">
                <button
                  type="button"
                  onClick={() => setEventsViewTab("list")}
                  className={`px-3 py-1 text-[10px] font-black rounded-md transition-all cursor-pointer ${
                    eventsViewTab === "list" ? "bg-white text-indigo-700 shadow-xs" : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  List
                </button>
                <button
                  type="button"
                  onClick={() => setEventsViewTab("calendar")}
                  className={`px-3 py-1 text-[10px] font-black rounded-md transition-all cursor-pointer ${
                    eventsViewTab === "calendar" ? "bg-white text-indigo-700 shadow-xs" : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  Calendar
                </button>
              </div>

              {/* Event trigger button drawer */}
              <button
                onClick={() => setIsAddEventModalOpen(true)}
                id="btn-add-event-drawer"
                className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold shadow-xs transition-all cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Event</span>
              </button>
            </div>
          </div>

          {/* Inline filters */}
          <div className="flex flex-wrap items-center gap-1.5 mb-4 p-1.5 bg-slate-50 border border-slate-100 rounded-xl">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2 pr-1">Category:</span>
            {["All", "Parent-Teacher Meeting", "Field Trip", "Exam/Quiz", "Holiday", "Sports/Arts"].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedEventCategoryFilter(cat)}
                className={`px-2 py-1 rounded-lg text-[10px] font-bold transition-all ${
                  selectedEventCategoryFilter === cat
                    ? "bg-white text-indigo-700 shadow-xs border border-slate-200/50"
                    : "text-slate-500 hover:bg-slate-100"
                }`}
              >
                {cat === "Parent-Teacher Meeting" ? "Meetings" : cat}
              </button>
            ))}
          </div>

          {/* Filter Status Note */}
          {(selectedChildFilter !== "All" || selectedEventCategoryFilter !== "All") && (
            <div className="bg-amber-50 text-amber-800 px-3 py-1.5 rounded-xl text-xs font-semibold mb-3 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5" />
                <span>Showing filtered school tracker alerts</span>
              </span>
              <button 
                onClick={() => { setSelectedChildFilter("All"); setSelectedEventCategoryFilter("All"); }}
                className="text-[10px] font-bold underline cursor-pointer"
              >
                Clear all filters
              </button>
            </div>
          )}

          {/* Events Scroll Container list */}
          {eventsViewTab === "list" ? (
            <div id="events-list-canvas" className="space-y-3.5 overflow-y-auto max-h-[420px] md:max-h-[480px] flex-1 pr-1 scrollbar-thin">
              {filteredEvents.length === 0 ? (
                <div className="text-center py-10 px-4 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                  <Calendar className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                  <p className="text-xs font-bold text-slate-500">No events matched the selection.</p>
                  <p className="text-[11px] text-slate-400 mt-1">Try resetting kids filters or parse a school email notification using our AI wizard.</p>
                </div>
              ) : (
                filteredEvents.map((event) => {
                  const targetKid = children.find(c => c.id === event.childId);
                  const styleMeta = getCategoryTheme(event.category);
                  const dateObj = getDayAndMonth(event.date);

                  return (
                    <div
                      key={event.id}
                      id={`event-card-${event.id}`}
                      onClick={() => setActiveEventDetail(event)}
                      className="p-3.5 rounded-[1.5rem] bg-slate-50 border border-slate-200/60 hover:bg-white hover:border-indigo-200 transition-all shadow-2xs hover:shadow-xs group cursor-pointer flex items-center gap-4 relative overflow-hidden"
                    >
                      {/* Left Date Ribbon Column */}
                      <div className="w-11 h-11 rounded-xl bg-white flex flex-col items-center justify-center shadow-2xs border border-slate-100 group-hover:border-indigo-100 transition-colors shrink-0">
                        <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider leading-none">{dateObj.month}</span>
                        <span className="text-base font-black leading-none mt-0.5 text-slate-800">{dateObj.day}</span>
                      </div>

                      {/* Middle title description Column */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${styleMeta.bg}`}>
                            {event.category}
                          </span>
                          {targetKid ? (
                            <span className={`text-[9px] font-black text-white px-1.5 py-0.2 rounded ${targetKid.avatarColor}`}>
                              {targetKid.name}
                            </span>
                          ) : (
                            <span className="text-[9px] font-black text-slate-500 bg-slate-100 px-1.5 py-0.2 rounded">
                              All Kids
                            </span>
                          )}
                        </div>
                        <h3 className="font-bold text-slate-800 text-sm mt-1 sm:mt-1.5 truncate group-hover:text-indigo-600 transition-colors">
                          {event.title}
                        </h3>
                        <p className="text-xs text-slate-500 line-clamp-1 italic mt-0.5">
                          {event.time} • {event.location}
                        </p>
                      </div>

                      {/* Right side check circle trigger or source pill */}
                      <div className="flex flex-col items-end gap-1.5 shrink-0 pl-1">
                        <div className={`w-2 h-2 rounded-full ${styleMeta.indicator}`} />
                        {event.source.includes("Email") ? (
                          <span className="text-[8px] font-bold text-indigo-600 bg-indigo-50 border border-indigo-100 px-1 rounded-sm flex items-center gap-0.5">
                            <Sparkles className="w-2 h-2 shrink-0" /> AI
                          </span>
                        ) : null}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          ) : (
            /* Visual Monthly Calendar Grid View */
            <div className="flex flex-col flex-1 min-h-[400px]">
              {/* Year/Month Navigation Control Header */}
              <div className="flex items-center justify-between mb-3 bg-slate-50/80 p-2 rounded-xl border border-slate-200/40">
                <button
                  type="button"
                  onClick={() => {
                    if (currentCalMonth === 1) {
                      setCurrentCalMonth(12);
                      setCurrentCalYear(prev => prev - 1);
                    } else {
                      setCurrentCalMonth(prev => prev - 1);
                    }
                  }}
                  className="p-1 hover:bg-slate-200 rounded-lg text-slate-700 transition-colors cursor-pointer"
                  title="Previous Month"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="text-center">
                  <h3 className="text-xs font-black text-slate-800 tracking-wider uppercase">
                    {[
                      "January", "February", "March", "April", "May", "June",
                      "July", "August", "September", "October", "November", "December"
                    ][currentCalMonth - 1]} {currentCalYear}
                  </h3>
                  <p className="text-[8px] text-slate-400 font-extrabold font-mono uppercase mt-0.5">
                    {filteredEvents.filter(ev => {
                      const parts = ev.date.split("-");
                      return Number(parts[0]) === currentCalYear && Number(parts[1]) === currentCalMonth;
                    }).length} NZ TERM SCHEDULES
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (currentCalMonth === 12) {
                      setCurrentCalMonth(1);
                      setCurrentCalYear(prev => prev + 1);
                    } else {
                      setCurrentCalMonth(prev => prev + 1);
                    }
                  }}
                  className="p-1 hover:bg-slate-200 rounded-lg text-slate-700 transition-colors cursor-pointer"
                  title="Next Month"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Calendar Core Grid */}
              <div className="grid grid-cols-7 gap-1 flex-1 content-start select-none">
                {/* Calendar Weekday Names header row */}
                {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map(label => (
                  <div key={label} className="text-center text-[9px] font-black text-slate-400 uppercase py-1 border-b border-slate-100 font-mono">
                    {label}
                  </div>
                ))}

                {/* Prefix blank padding offsets */}
                {(() => {
                  const spaces = new Date(currentCalYear, currentCalMonth - 1, 1).getDay();
                  return Array.from({ length: spaces }).map((_, idx) => (
                    <div key={`blank-${idx}`} className="min-h-[50px] bg-slate-50/20 border border-slate-50/30 rounded-lg" />
                  ));
                })()}

                {/* Core Day Nodes */}
                {(() => {
                  const limit = new Date(currentCalYear, currentCalMonth, 0).getDate();
                  return Array.from({ length: limit }).map((_, dayIdx) => {
                    const dayVal = dayIdx + 1;
                    const formattedDate = `${currentCalYear}-${String(currentCalMonth).padStart(2, "0")}-${String(dayVal).padStart(2, "0")}`;
                    const dayEvents = filteredEvents.filter(ev => ev.date === formattedDate);
                    const isSystemToday = currentCalYear === 2026 && currentCalMonth === 5 && dayVal === 24; // May 24, 2026

                    return (
                      <div
                        key={`day-${dayVal}`}
                        onClick={() => {
                          if (dayEvents.length > 0) {
                            setActiveEventDetail(dayEvents[0]);
                          } else {
                            setNewEventDate(formattedDate);
                            setIsAddEventModalOpen(true);
                            showToast(`Pre-set date: ${formattedDate} for new school event`, "info");
                          }
                        }}
                        className={`min-h-[52px] p-1 border rounded-xl flex flex-col justify-between cursor-pointer transition-all hover:bg-indigo-50/50 hover:border-indigo-200 group relative ${
                          dayEvents.length > 0 ? "bg-indigo-50/15 border-indigo-100" : "bg-white border-slate-100"
                        } ${isSystemToday ? "ring-2 ring-emerald-500 bg-emerald-50/10 border-transparent z-10 animate-pulse" : ""}`}
                      >
                        <div className="flex justify-between items-center leading-none">
                          <span className={`text-[9px] font-bold px-1 py-0.5 rounded leading-none ${
                            isSystemToday 
                              ? "bg-emerald-500 text-white font-black" 
                              : dayEvents.length > 0
                              ? "bg-indigo-600 text-white font-extrabold" 
                              : "text-slate-500 group-hover:text-indigo-600"
                          }`}>
                            {dayVal}
                          </span>
                          {isSystemToday && (
                            <span className="text-[6px] text-emerald-600 font-black tracking-tighter uppercase">Today</span>
                          )}
                        </div>

                        <div className="flex flex-col gap-0.5 mt-1">
                          {dayEvents.slice(0, 2).map((ev, evIdx) => {
                            const kid = children.find(c => c.id === ev.childId);
                            const style = getCategoryTheme(ev.category);
                            return (
                              <div
                                key={evIdx}
                                className={`text-[7px] font-bold truncate px-1 py-0.2 rounded border flex items-center leading-none ${style.bg}`}
                                title={`${ev.title} (${kid?.name || "All"})`}
                              >
                                <span className="truncate max-w-[50px] leading-none shrink-0 font-black text-slate-800">
                                  {kid ? kid.name : "All"}:
                                </span>
                                <span className="truncate leading-none text-slate-500 font-normal pl-0.5">{ev.title}</span>
                              </div>
                            );
                          })}
                          {dayEvents.length > 2 && (
                            <span className="text-[6px] text-indigo-600 font-black text-right ml-auto">
                              +{dayEvents.length - 2} more
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  });
                })()}
              </div>
            </div>
          )}

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
            <span>Total Events Loaded: <strong>{events.length}</strong></span>
            {eventsViewTab === "calendar" ? (
              <span className="italic font-bold text-indigo-600 animate-pulse">Click any cell to review/set event</span>
            ) : (
              <span className="italic">Click event tile to view full instruction booklet</span>
            )}
          </div>
        </section>

        {/* AI recent emails and parser (bento layout tall - col span 1, row span 3) */}
        <section 
          id="comms-panel-bento-card" 
          className="col-span-1 md:row-span-3 bg-indigo-700 rounded-[2.5rem] p-6 text-white flex flex-col relative overflow-hidden shadow-md"
        >
          {/* Aesthetic background mesh glow */}
          <div className="absolute -right-20 -top-20 w-44 h-44 bg-indigo-500/30 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="relative z-10 flex items-center gap-2 mb-4">
            <Mail className="w-5 h-5 text-indigo-200 animate-bounce" />
            <div>
              <h2 className="text-xs font-black uppercase tracking-widest text-indigo-400 bg-indigo-950/40 px-2 py-0.5 rounded-full inline-block mb-1">NZ School Mail AI</h2>
              <p className="text-[10px] text-indigo-100/90 leading-tight">Turn school notifications into calendar logs automatically</p>
            </div>
          </div>

          {/* New Zealand Live Webhook Auto-Poll Simulator Panel */}
          <div className="relative z-10 mb-4 bg-emerald-950/80 p-3 rounded-2xl border border-emerald-500/40 shadow-inner">
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-[9px] font-black uppercase tracking-wider text-emerald-400 flex items-center gap-1">
                <span className="relative flex h-2 w-2">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 ${isSimulationRunning ? "inline-block" : "hidden"}`}></span>
                  <span className={`relative inline-flex rounded-full h-2 w-2 ${isSimulationRunning ? "bg-emerald-400" : "bg-emerald-600"}`}></span>
                </span>
                Live NZ Mail webhook
              </span>
              
              <button
                type="button"
                onClick={() => {
                  setIsSimulationRunning(!isSimulationRunning);
                  if (activeNotification) setActiveNotification(null);
                }}
                className={`text-[8px] font-black px-2 py-0.5 rounded-full border transition-all cursor-pointer select-none ${
                  isSimulationRunning
                    ? "bg-emerald-500 text-slate-950 border-emerald-400"
                    : "bg-indigo-950/70 text-indigo-300 border-indigo-800 hover:text-white"
                }`}
              >
                {isSimulationRunning ? "ON (Auto-Syncing)" : "OFF (Manual Only)"}
              </button>
            </div>

            <p className="text-[10px] text-slate-200 leading-normal mb-2 xl:text-[11px]">
              Simulates automated inbox sync. Received school notices parse via Gemini and import directly with zero clicks!
            </p>

            <div className="flex gap-1.5 items-center">
              <button
                type="button"
                onClick={() => triggerSimulatedEmailArrival()}
                className="flex-1 py-1.5 bg-emerald-400 hover:bg-emerald-300 text-slate-950 text-[10px] font-black rounded-lg transition-transform hover:scale-102 flex items-center justify-center gap-1 shadow-xs cursor-pointer"
                title="Emulate school dispatching an email to sandbox"
              >
                📥 Emulate Incoming Mail
              </button>
              
              {isSimulationRunning && (
                <div className="bg-emerald-900/50 text-emerald-300 border border-emerald-500/20 px-2 py-1 rounded text-[10px] font-mono font-black" title="Seconds until next random newsletter check">
                  ↻ {simulationCountdown}s
                </div>
              )}
            </div>

            {/* LIVE HOOK NOTIFICATION STREAM WINDOW */}
            {activeNotification && (
              <div className="mt-2.5 text-[11px] bg-slate-950/95 rounded-xl p-2.5 border border-emerald-400/40 text-slate-100 flex flex-col gap-1.5 animate-in fade-in slide-in-from-top-2 duration-300">
                <div className="flex items-center justify-between text-[8px] font-black tracking-wider border-b border-white/5 pb-1">
                  <span className="text-emerald-400 font-black">📬 LIVE SCHOOL INCOMING:</span>
                  <span className="text-slate-400 font-mono">{activeNotification.sender.split(' <')[0]}</span>
                </div>
                <div>
                  <h4 className="font-bold text-white leading-snug text-xs">{activeNotification.subject}</h4>
                  
                  {activeNotification.status === 'receiving' && (
                    <p className="text-amber-400 mt-1 flex items-center gap-1 font-mono text-[9px] font-bold animate-pulse">
                      <span>●</span> Connecting to NZ mail server...
                    </p>
                  )}
                  {activeNotification.status === 'parsing' && (
                    <p className="text-pink-400 mt-1 flex items-center gap-1.5 font-mono text-[9px] font-bold">
                      <span className="w-2.5 h-2.5 border border-pink-400 border-t-transparent rounded-full animate-spin"></span> Parsing structure with Gemini...
                    </p>
                  )}
                  {activeNotification.status === 'synced' && (
                    <div className="mt-1.5 text-emerald-300 font-mono text-[10px] bg-emerald-950/50 p-1.5 rounded border border-emerald-600/30">
                      <p className="font-black text-[10px] flex items-center gap-1">✨ AUTO-SYNC SUCCESSFUL</p>
                      <p className="text-slate-200 text-[10px] font-sans leading-tight mt-1">{activeNotification.details}</p>
                    </div>
                  )}
                  {activeNotification.status === 'error' && (
                    <p className="text-rose-400 mt-1 leading-snug font-mono text-[9px] font-bold">
                      ⚠ Parse Intercepted: {activeNotification.details}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Quick presets for parents to try easily */}
          <div className="relative z-10 mb-4 bg-indigo-800/60 p-2.5 rounded-2xl border border-indigo-500/40">
            <span className="text-[9px] uppercase font-bold text-indigo-200 block mb-1.5">⚡ Manual Sandbox Post (NZ Presets):</span>
            <div className="grid grid-cols-1 gap-1.5">
              {SAMPLE_EMAILS.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectPresetEmail(idx)}
                  className={`text-left p-1.5 px-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    selectedPresetLabel === preset.label
                      ? "bg-white text-indigo-900 border border-white shadow-sm"
                      : "bg-indigo-900/40 text-indigo-100 hover:bg-indigo-600 border border-transparent"
                  }`}
                >
                  📝 {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Pasted text interface */}
          <div className="relative z-10 flex-1 flex flex-col gap-2">
            <label className="text-[9px] uppercase font-black tracking-wider text-indigo-200 pl-1 block">
              Or Paste Custom School Email / Herb notice:
            </label>
            <textarea
              value={pastedEmail}
              onChange={(e) => {
                setPastedEmail(e.target.value);
                setSelectedPresetLabel("");
              }}
              placeholder="e.g. 'Kia ora parents, our Year 8 assembly scheduled for next Tuesday at Kowhai Intermediate...'"
              className="w-full flex-1 p-3 bg-indigo-900/50 hover:bg-indigo-900/70 focus:bg-indigo-950 border border-indigo-500/40 focus:border-white focus:outline-none rounded-2xl text-xs placeholder:text-indigo-300 text-white font-medium resize-none min-h-[120px] transition-all"
            />
            
            {/* Run Parse Button */}
            <button
              onClick={handleParseEmail}
              disabled={isParsingEmail || !pastedEmail.trim()}
              className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 disabled:bg-indigo-800 disabled:text-indigo-400 text-white rounded-2xl text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-md active:scale-[0.98] transition-all cursor-pointer"
            >
              {isParsingEmail ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>AI Parsing Event Details...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5 text-amber-200 fill-amber-200" />
                  <span>Analyze Clipboard with Gemini</span>
                </>
              )}
            </button>
          </div>

          {/* AI Extraction Feedback Window */}
          <div className="relative z-10 mt-3 pt-3 border-t border-indigo-500/40">
            {parseError && (
              <div className="bg-rose-900/50 p-3 rounded-2xl text-xs text-rose-100 border border-rose-600/50">
                <p className="font-bold flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> Parsing Error
                </p>
                <p className="mt-1 text-[11px] leading-snug">{parseError}</p>
              </div>
            )}

            {parsedResults && parsedResults.length === 0 && (
              <div className="bg-indigo-800/40 p-3 rounded-2xl text-xs border border-indigo-600 text-center">
                <Check className="w-5 h-5 text-emerald-300 mx-auto mb-1 animate-bounce" />
                <p className="font-semibold text-emerald-200">All parsed elements imported!</p>
              </div>
            )}

            {parsedResults && parsedResults.length > 0 && (
              <div className="space-y-3">
                <div className="flex justify-between items-center bg-emerald-950/40 p-2 rounded-xl border border-emerald-500/30">
                  <span className="text-[11px] font-bold text-emerald-300 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> Extracted {parsedResults.length} Events:
                  </span>
                  <button
                    onClick={handleImportAllExtractedEvents}
                    className="text-[10px] font-black bg-emerald-500 hover:bg-emerald-400 text-white px-2 py-1 rounded-lg"
                  >
                    Import All
                  </button>
                </div>

                <div className="max-h-[160px] overflow-y-auto space-y-2 pr-1 scrollbar-thin text-slate-900">
                  {parsedResults.map((ext, idx) => {
                    const mappedKid = children.find(c => c.name.toLowerCase() === (ext.childName || "").toLowerCase());
                    return (
                      <div key={idx} className="p-2.5 bg-white rounded-xl border border-indigo-500/20 text-xs flex flex-col gap-1.5 hover:shadow-sm transition-all text-slate-800">
                        <div className="flex justify-between items-start gap-1">
                          <h4 className="font-bold text-slate-900 text-xs leading-snug line-clamp-1">{ext.title}</h4>
                          <span className="text-[8px] bg-indigo-50 text-indigo-700 px-1 py-0.5 rounded shrink-0 font-extrabold border border-indigo-100">
                            {ext.category}
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-500 font-mono">
                          📅 {ext.date || "No date Specified"} • ⏰ {ext.time || "All Day"}
                        </p>
                        {ext.childName && (
                          <p className="text-[10px] text-emerald-700 italic font-semibold">
                            For: <strong>{ext.childName}</strong> {mappedKid ? "✅ (matches ID)" : ""}
                          </p>
                        )}
                        <p className="text-[10px] text-slate-600 line-clamp-2 mt-0.5 italic bg-slate-50 p-1.5 rounded">
                          "{ext.description}"
                        </p>
                        <button
                          onClick={() => handleImportExtractedEvent(idx)}
                          className="w-full mt-1 py-1 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-[10px] font-black flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Approve &amp; Log Logbook</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {!parsedResults && !parseError && !isParsingEmail && (
              <div id="ai-waiting-placeholder" className="py-2 text-center text-[10px] text-indigo-200 italic">
                💡 Paste a school email, flyer, or newsletter above to parse term events instantly.
              </div>
            )}
          </div>
        </section>

        {/* Quick launch Portal widgets (col span 1, row span 1) */}
        <section 
          id="portals-launch-bento-card" 
          className="col-span-1 bg-white rounded-[2.5rem] p-5 border border-slate-200 shadow-xs flex flex-col justify-between"
        >
          <div>
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-1">
                <Laptop className="w-3.5 h-3.5" /> Custom Portals
              </h2>
              <button
                onClick={() => setIsAddAppModalOpen(true)}
                title="Add a custom app link"
                className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-0.5 cursor-pointer"
              >
                <Plus className="w-3 h-3" /> Add Link
              </button>
            </div>

            {/* Portals list launchers */}
            <div className="grid grid-cols-2 gap-2 max-h-[140px] overflow-y-auto pr-1">
              {schoolApps.map((srcApp) => {
                const letter = srcApp.title.slice(0, 1).toUpperCase();
                return (
                  <div
                    key={srcApp.id}
                    className="group relative aspect-square rounded-2xl bg-slate-50 hover:bg-indigo-50 p-2.5 border border-slate-100 hover:border-indigo-100 flex flex-col items-center justify-center text-center transition-all shadow-3xs"
                  >
                    <a
                      href={srcApp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col items-center justify-center w-full h-full"
                    >
                      <div className="w-8 h-8 rounded-xl bg-indigo-100 group-hover:bg-indigo-600 group-hover:text-white mb-1.5 flex items-center justify-center text-indigo-700 font-extrabold text-sm transition-all shadow-3xs">
                        {letter}
                      </div>
                      <span className="text-[10px] font-extrabold text-slate-700 group-hover:text-indigo-950 truncate max-w-full">
                        {srcApp.title}
                      </span>
                    </a>
                    
                    {/* Delete handler absolute block */}
                    <button
                      onClick={(e) => handleDeleteApp(srcApp.id, e)}
                      className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-slate-200 hover:bg-rose-200 hover:text-rose-700 items-center justify-center text-slate-500 scale-0 group-hover:scale-100 transition-all flex border border-white"
                      title="Remove App Bookmark"
                    >
                      <X className="w-2.5 h-2.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Presets picker button toggles */}
          <div className="mt-3 pt-3 border-t border-slate-100">
            <span className="text-[8px] font-bold uppercase text-slate-400 block mb-1 tracking-wider">Suggested Presets:</span>
            <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-none">
              {PRESET_SCHOOL_APPS.filter(preset => !schoolApps.some(x => x.title === preset.title)).slice(0, 3).map((app, i) => (
                <button
                  key={i}
                  onClick={() => handlePresetAppAdd(app)}
                  className="px-2 py-0.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded text-[9px] font-semibold whitespace-nowrap whitespace-pre"
                >
                  + {app.title}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Urgent actionable lists & checklist (col-span-1, row span 1) */}
        <section 
          id="urgent-reminders-bento-card" 
          className="col-span-1 bg-rose-50 rounded-[2.5rem] p-6 border border-rose-100 shadow-xs flex flex-col justify-between"
        >
          <div>
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-xs font-black uppercase tracking-widest text-rose-500 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" /> Urgent Reminders
              </h2>
              <span className="text-[10px] font-black bg-rose-200 text-rose-800 px-2 py-0.5 rounded-full">
                {activeUrgentCount} Remaining
              </span>
            </div>

            {/* List scroll elements */}
            <div className="space-y-2 max-h-[120px] overflow-y-auto pr-1">
              {urgentTasks.map((task) => {
                const isMatchedKid = children.find(c => c.id === task.childId);
                return (
                  <div
                    key={task.id}
                    className={`flex items-start gap-2.5 p-2 rounded-xl border transition-all ${
                      task.completed 
                        ? "bg-rose-50/40 text-rose-300 border-rose-100/40 line-through" 
                        : "bg-white text-rose-950 border-rose-100 hover:border-rose-300"
                    }`}
                  >
                    <button
                      onClick={() => handleToggleTask(task.id)}
                      className="mt-0.5 text-rose-500 hover:text-rose-700 focus:outline-none shrink-0"
                    >
                      {task.completed ? (
                        <CheckSquare className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Square className="w-4 h-4 text-rose-400" />
                      )}
                    </button>
                    
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold leading-snug break-words">
                        {task.title}
                      </p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        {isMatchedKid ? (
                          <span className={`text-[8px] font-bold text-white px-1 py-0.2 rounded ${isMatchedKid.avatarColor}`}>
                            {isMatchedKid.name}
                          </span>
                        ) : null}
                        <span className="text-[8px] text-rose-500 font-bold">
                          Due Action date: {task.dueDate}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleDeleteTask(task.id)}
                      className="text-rose-300 hover:text-rose-600 p-0.5 shrink-0"
                      title="Dismiss alert"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick manual Task item inline form creator */}
          <form onSubmit={handleQuickTaskAdd} className="mt-3 pt-3 border-t border-rose-200/50 flex gap-1.5">
            <input
              type="text"
              required
              value={quickTaskText}
              onChange={(e) => setQuickTaskText(e.target.value)}
              placeholder="Fast sign form action..."
              className="flex-1 px-2.5 py-1.5 bg-white border border-rose-200/60 focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-200 rounded-xl text-xs placeholder:text-rose-300 text-rose-950 font-semibold"
            />
            
            {/* Child filter selectors */}
            <select
              value={quickTaskChild}
              onChange={(e) => setQuickTaskChild(e.target.value)}
              className="bg-white border border-rose-200 text-[10px] font-bold rounded-lg px-1"
            >
              <option value="All">All</option>
              {children.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>

            <button
              type="submit"
              className="bg-rose-500 hover:bg-rose-600 text-white rounded-xl px-2.5 py-1.5 text-xs font-bold shrink-0 transition-colors"
            >
              Add
            </button>
          </form>
        </section>

        {/* Academic dashboard snapshots stats wide card (col span 2, row span 1) */}
        <section 
          id="academic-snapshot-bento-card" 
          className="col-span-1 md:col-span-2 bg-slate-900 rounded-[2.5rem] p-6 text-white flex flex-col justify-between overflow-hidden relative shadow-sm"
        >
          {/* Decorative design graphic mesh */}
          <div className="absolute -right-16 -bottom-16 w-36 h-36 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
            <div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-indigo-400" />
                <h2 className="text-xl font-bold tracking-tight">Academic snapshots</h2>
              </div>
              <p className="text-slate-400 text-xs mt-0.5">Quick lookup of student GPA grade report and school logs.</p>
            </div>
            
            <span className="text-[10px] font-mono tracking-widest text-[#F8FAFC]/55 uppercase bg-white/5 px-2.5 py-1 rounded-full">
              LIVE PORTAL ATTENDANCE
            </span>
          </div>

          {/* Children snapshots details mapping */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
            {children.map((kid) => {
              const stat = academicStats[kid.id] || { gpa: "N/A", attendance: "100%", libraryIssues: 0, notes: "" };
              return (
                <div 
                  key={kid.id} 
                  className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col justify-between gap-3 group hover:bg-white/10 hover:border-white/20 transition-all shadow-xs relative animate-in fade-in duration-200"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`w-3.5 h-3.5 rounded-full ${kid.avatarColor} ring-2 ring-white/10`} />
                      <div>
                        <h4 className="font-extrabold text-sm text-white group-hover:text-amber-300 transition-colors flex items-center gap-1.5">
                          {kid.name}
                        </h4>
                        <p className="text-[10px] text-slate-400 font-mono">{kid.grade} • {kid.school}</p>
                      </div>
                    </div>
                    
                    {/* Trigger configuration modifier */}
                    <div className="flex items-center gap-1 opacity-85 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => handleOpenEditChildModal(kid.id)}
                        className="text-slate-400 hover:text-white bg-white/5 hover:bg-white/15 p-1.5 rounded-lg transition-all cursor-pointer"
                        title={`Manage clubs, sports & profile for ${kid.name}`}
                      >
                        <UserPlus className="w-3.5 h-3.5 text-indigo-400" />
                      </button>
                      <button
                        onClick={() => handleOpenStatsEdit(kid.id)}
                        className="text-slate-400 hover:text-white bg-white/5 hover:bg-white/15 p-1.5 rounded-lg transition-all cursor-pointer"
                        title={`Edit academic metrics for ${kid.name}`}
                      >
                        <Edit className="w-3.5 h-3.5 text-emerald-400" />
                      </button>
                    </div>
                  </div>

                  {/* Metrics Row */}
                  <div className="grid grid-cols-3 gap-2 bg-slate-950/20 p-2 rounded-xl text-center">
                    <div>
                      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">GPA Grade</p>
                      <p className="text-sm font-black text-white">{stat.gpa}</p>
                    </div>
                    <div>
                      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Presence %</p>
                      <p className="text-sm font-black text-emerald-400">{stat.attendance}</p>
                    </div>
                    <div>
                      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Library Due</p>
                      <p className={`text-sm font-black ${stat.libraryIssues > 0 ? 'text-amber-400' : 'text-slate-300'}`}>
                        {stat.libraryIssues} items
                      </p>
                    </div>
                  </div>

                  {/* Clubs & Sports section */}
                  {((kid.clubs && kid.clubs.length > 0) || (kid.sports && kid.sports.length > 0)) && (
                    <div className="pt-2 border-t border-white/5 space-y-2">
                      {kid.clubs && kid.clubs.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[9px] uppercase font-black tracking-wider text-indigo-300 shrink-0">Clubs:</span>
                          <div className="flex flex-wrap gap-1">
                            {kid.clubs.map((club, idx) => (
                              <span key={idx} className="text-[9px] font-bold bg-[#6366f1]/25 text-indigo-200 border border-indigo-500/15 px-1.5 py-0.5 rounded-full">
                                {club}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      {kid.sports && kid.sports.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[9px] uppercase font-black tracking-wider text-rose-300 shrink-0">Sports:</span>
                          <div className="flex flex-wrap gap-1">
                            {kid.sports.map((sport, idx) => (
                              <span key={idx} className="text-[9px] font-bold bg-rose-500/20 text-rose-200 border border-rose-500/15 px-1.5 py-0.5 rounded-full">
                                {sport}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Teacher Guidance Notes / Personal Info */}
                  {(stat.notes || kid.notes) && (
                    <div className="text-[10px] text-slate-300 italic bg-slate-950/20 p-2 rounded-xl border-l-2 border-indigo-500/60 leading-normal">
                      "{stat.notes || kid.notes}"
                    </div>
                  )}

                  {/* Option to clear child and events */}
                  <div className="hidden group-hover:flex justify-between items-center transition-all pt-1">
                    <button
                      onClick={() => handleOpenEditChildModal(kid.id)}
                      className="text-[10px] text-indigo-400 hover:text-indigo-300 font-bold hover:underline cursor-pointer"
                    >
                      Manage Profile & Teams
                    </button>
                    
                    {childIdToDeleteConfirm === kid.id ? (
                      <div className="flex items-center gap-1.5 bg-rose-500/10 border border-rose-500/20 px-2 py-1 rounded-lg animate-in fade-in duration-200">
                        <span className="text-[10px] font-black text-rose-300">Delete?</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteChild(kid.id);
                            setChildIdToDeleteConfirm(null);
                          }}
                          className="text-[9px] font-black bg-rose-600 hover:bg-rose-700 text-white rounded px-1.5 py-0.5 cursor-pointer"
                        >
                          Yes
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setChildIdToDeleteConfirm(null);
                          }}
                          className="text-[9px] font-bold bg-slate-800 hover:bg-slate-700 text-slate-300 rounded px-1.5 py-0.5 cursor-pointer"
                        >
                          No
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setChildIdToDeleteConfirm(kid.id)}
                        className="text-[10px] text-rose-400 hover:text-rose-300 underline font-bold cursor-pointer"
                      >
                        Delete Profile
                      </button>
                    )}
                  </div>
                </div>
              );
            })}

            {children.length === 0 && (
              <div className="col-span-2 py-6 text-center bg-white/5 rounded-2xl border border-dashed border-white/10 text-slate-400 text-xs">
                No child profiles registered. Click the "+ Add Child" or avatar corner buttons above to register.
              </div>
            )}
          </div>
        </section>

      </main>

      {/* Footer System Branding Credits */}
      <footer className="max-w-7xl w-full mx-auto mt-8 pt-4 border-t border-slate-200 text-center text-xs text-slate-500 flex flex-col md:flex-row justify-between items-center gap-3">
        <p>SchoolSync Parent Coordinator Hub • All academic data persisted locally in sandbox.</p>
        <p className="flex items-center gap-1.5 text-indigo-600 font-semibold font-mono">
          <Sparkles className="w-3.5 h-3.5" /> Google Studio AI Integration Live
        </p>
      </footer>


      {/* --- ADD CHILD DIALOG MODAL --- */}
      {isAddChildModalOpen && (
        <div id="modal-add-child" className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full border border-slate-200 shadow-xl relative animate-in fade-in zoom-in-95 duration-150">
            <button
              onClick={() => setIsAddChildModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1.5 hover:bg-slate-100 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-black text-slate-950 mb-1 flex items-center gap-1.5">
              <UserPlus className="w-5 h-5 text-indigo-600" /> Register Child profile
            </h3>
            <p className="text-xs text-slate-400 mb-4">Add a child to personalize email notifications, calendar, and grades.</p>

            <form onSubmit={handleAddChild} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Kid's First/Full Name:</label>
                <input
                  type="text"
                  required
                  value={newChildName}
                  onChange={(e) => setNewChildName(e.target.value)}
                  placeholder="e.g., Sarah"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:outline-none focus:border-indigo-500 rounded-xl text-xs font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">NZ Year Level (Y1-Y13):</label>
                  <input
                    type="text"
                    required
                    value={newChildGrade}
                    onChange={(e) => setNewChildGrade(e.target.value)}
                    placeholder="e.g., Year 5"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:outline-none focus:border-indigo-500 rounded-xl text-xs font-semibold"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">NZ School / College:</label>
                  <input
                    type="text"
                    required
                    value={newChildSchool}
                    onChange={(e) => setNewChildSchool(e.target.value)}
                    placeholder="e.g., Epsom Normal School"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:outline-none focus:border-indigo-500 rounded-xl text-xs font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Avatar Color Theme:</label>
                <div className="flex gap-2.5 flex-wrap">
                  {CHILlD_AVATAR_COLORS.map((col) => (
                    <button
                      type="button"
                      key={col.value}
                      onClick={() => setNewChildColor(col.value)}
                      className={`w-7 h-7 rounded-full ${col.value} border-2 ${
                        newChildColor === col.value ? "border-slate-950" : "border-transparent"
                      } cursor-pointer transition-transform hover:scale-115`}
                      title={col.text}
                    />
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Clubs / Extracurriculars:</label>
                <input
                  type="text"
                  value={newChildClubs}
                  onChange={(e) => setNewChildClubs(e.target.value)}
                  placeholder="e.g. Chess Club, Kapa Haka, Choir (comma separated)"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:outline-none focus:border-indigo-500 rounded-xl text-xs font-semibold"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Sports Teams / Athletics:</label>
                <input
                  type="text"
                  value={newChildSports}
                  onChange={(e) => setNewChildSports(e.target.value)}
                  placeholder="e.g. Hockey Team, Swimming, Rugby (comma separated)"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:outline-none focus:border-indigo-500 rounded-xl text-xs font-semibold"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Other Personal Information / Notes:</label>
                <textarea
                  value={newChildNotes}
                  onChange={(e) => setNewChildNotes(e.target.value)}
                  placeholder="e.g. Needs pick up on Wed. Vegetarian menu on camp."
                  rows={2}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:outline-none focus:border-indigo-500 rounded-xl text-xs font-semibold resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-indigo-600 hover:bg-slate-900 text-white rounded-xl text-xs font-extrabold shadow-sm mt-3"
              >
                Register Child Details
              </button>
            </form>
          </div>
        </div>
      )}


      {/* --- EDIT / CUSTOMIZE CHILD DIALOG MODAL --- */}
      {isEditChildModalOpen && editingChild && (
        <div id="modal-edit-child" className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full border border-slate-200 shadow-xl relative animate-in fade-in zoom-in-95 duration-150">
            <button
              onClick={() => {
                setIsEditChildModalOpen(false);
                setEditingChild(null);
              }}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1.5 hover:bg-slate-100 rounded-full cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="flex items-center gap-3 mb-1">
              <div className={`w-8 h-8 rounded-full ${editChildColor} text-white flex items-center justify-center text-xs font-black`}>
                {editChildName.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-950 flex items-center gap-1.5">
                  Customize Student Profile
                </h3>
              </div>
            </div>
            <p className="text-xs text-slate-400 mb-4">Edit active clubs, team sports, school enrollment, and custom parent guidance alerts.</p>

            <form onSubmit={handleSaveChild} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Kid's First/Full Name:</label>
                <input
                  type="text"
                  required
                  value={editChildName}
                  onChange={(e) => setEditChildName(e.target.value)}
                  placeholder="e.g. Leo"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:outline-none focus:border-indigo-500 rounded-xl text-xs font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">NZ Year Level (Y1-Y13):</label>
                  <input
                    type="text"
                    required
                    value={editChildGrade}
                    onChange={(e) => setEditChildGrade(e.target.value)}
                    placeholder="e.g. Year 5"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:outline-none focus:border-indigo-500 rounded-xl text-xs font-semibold"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">NZ School / College:</label>
                  <input
                    type="text"
                    required
                    value={editChildSchool}
                    onChange={(e) => setEditChildSchool(e.target.value)}
                    placeholder="e.g. Epsom Normal School"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:outline-none focus:border-indigo-500 rounded-xl text-xs font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Avatar Color Theme:</label>
                <div className="flex gap-2.5 flex-wrap">
                  {CHILlD_AVATAR_COLORS.map((col) => (
                    <button
                      type="button"
                      key={col.value}
                      onClick={() => setEditChildColor(col.value)}
                      className={`w-7 h-7 rounded-full ${col.value} border-2 ${
                        editChildColor === col.value ? "border-slate-950" : "border-transparent"
                      } cursor-pointer transition-all hover:scale-115`}
                      title={col.text}
                    />
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Clubs / Extracurriculars:</label>
                <input
                  type="text"
                  value={editChildClubs}
                  onChange={(e) => setEditChildClubs(e.target.value)}
                  placeholder="Chess, Choir, Debate (comma separated)"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:outline-none focus:border-indigo-500 rounded-xl text-xs font-semibold"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Sports Teams / Athletics:</label>
                <input
                  type="text"
                  value={editChildSports}
                  onChange={(e) => setEditChildSports(e.target.value)}
                  placeholder="Hockey, Netball, Rugby (comma separated)"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:outline-none focus:border-indigo-500 rounded-xl text-xs font-semibold"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Other Personal Information / Notes:</label>
                <textarea
                  value={editChildNotes}
                  onChange={(e) => setEditChildNotes(e.target.value)}
                  placeholder="Nut preferences, gate pick-ups, activity notes..."
                  rows={2}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:outline-none focus:border-indigo-500 rounded-xl text-xs font-semibold resize-none"
                />
              </div>

              <div className="flex gap-3 pt-2 justify-between items-center">
                {!showModalDeleteConfirm ? (
                  <button
                    type="button"
                    onClick={() => setShowModalDeleteConfirm(true)}
                    className="px-4 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-xl text-xs font-extrabold border border-rose-200 transition-colors shrink-0 cursor-pointer"
                    title="Delete this child profile permanently"
                  >
                    Delete Profile
                  </button>
                ) : (
                  <div className="bg-rose-50 border border-rose-100 rounded-2xl p-2.5 flex flex-col gap-1.5 shrink-0 animate-in fade-in duration-200">
                    <span className="text-[10px] font-black text-rose-800 leading-tight">Permanently delete {editChildName}?</span>
                    <div className="flex gap-1.5 justify-end">
                      <button
                        type="button"
                        onClick={() => {
                          handleDeleteChild(editingChild.id);
                          setIsEditChildModalOpen(false);
                          setEditingChild(null);
                          setShowModalDeleteConfirm(false);
                        }}
                        className="px-3 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-[10px] font-black cursor-pointer shadow-xs"
                      >
                        Yes, Erase
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowModalDeleteConfirm(false)}
                        className="px-3 py-1 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg text-[10px] font-bold cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                <div className="flex gap-2 w-full justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      setIsEditChildModalOpen(false);
                      setEditingChild(null);
                    }}
                    className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-extrabold transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-black shadow-sm shrink-0 cursor-pointer"
                  >
                    Apply Changes
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}


      {/* --- ADD EVENT DIALOG MODAL --- */}
      {isAddEventModalOpen && (
        <div id="modal-add-event" className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full border border-slate-200 shadow-xl relative animate-in fade-in zoom-in-95 duration-150">
            <button
              onClick={() => setIsAddEventModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1.5 hover:bg-slate-100 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-black text-slate-950 mb-1 flex items-center gap-1.5">
              <Calendar className="w-5 h-5 text-indigo-600" /> Add School Event Manually
            </h3>
            <p className="text-xs text-slate-400 mb-4">Complete study guides, sports days, permission deadlines, or pta times.</p>

            <form onSubmit={handleAddEvent} className="space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Assign to kid:</label>
                  <select
                    value={newEventChildId}
                    onChange={(e) => setNewEventChildId(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
                  >
                    <option value="All">All Kids</option>
                    {children.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Event Category:</label>
                  <select
                    value={newEventCategory}
                    onChange={(e) => setNewEventCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
                  >
                    <option value="General">General</option>
                    <option value="Parent-Teacher Meeting">Parent-Teacher Meeting</option>
                    <option value="Field Trip">Field Trip</option>
                    <option value="Exam/Quiz">Exam/Quiz</option>
                    <option value="Sports/Arts">Sports/Arts</option>
                    <option value="Holiday">Holiday</option>
                    <option value="Homework/Project">Homework/Project</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Title of Event:</label>
                <input
                  type="text"
                  required
                  value={newEventTitle}
                  onChange={(e) => setNewEventTitle(e.target.value)}
                  placeholder="e.g. Science Fair Presentation Room 3"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:outline-none focus:border-indigo-500 rounded-xl text-xs font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Event Date (YYYY-MM-DD):</label>
                  <input
                    type="date"
                    required
                    value={newEventDate}
                    onChange={(e) => setNewEventDate(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:outline-none focus:border-indigo-500 rounded-xl text-xs font-semibold"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Specfic Time/Frequency:</label>
                  <input
                    type="text"
                    value={newEventTime}
                    onChange={(e) => setNewEventTime(e.target.value)}
                    placeholder="e.g. 10:00 AM or All Day"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:outline-none focus:border-indigo-500 rounded-xl text-xs font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Location of activity:</label>
                <input
                  type="text"
                  value={newEventLocation}
                  onChange={(e) => setNewEventLocation(e.target.value)}
                  placeholder="e.g. Class 12B, Gym or field"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:outline-none focus:border-indigo-500 rounded-xl text-xs font-semibold"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Parent Instructions / checklist notes:</label>
                <textarea
                  value={newEventDesc}
                  onChange={(e) => setNewEventDesc(e.target.value)}
                  placeholder="e.g. Bring $15 transport fee, comfortable shoes, and lunchbox."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:outline-none focus:border-indigo-500 rounded-xl text-xs font-semibold resize-none h-20"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-indigo-600 hover:bg-slate-900 text-white rounded-xl text-xs font-extrabold shadow-sm mt-3"
              >
                Log Event to Calendar
              </button>
            </form>
          </div>
        </div>
      )}


      {/* --- ADD BOOKMARK LAUNCHER MODAL --- */}
      {isAddAppModalOpen && (
        <div id="modal-add-app" className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full border border-slate-200 shadow-xl relative animate-in fade-in zoom-in-95 duration-150">
            <button
              onClick={() => setIsAddAppModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1.5 hover:bg-slate-100 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-black text-slate-950 mb-1 flex items-center gap-1.5">
              <Laptop className="w-5 h-5 text-indigo-600" /> Link Custom School App Portal
            </h3>
            <p className="text-xs text-slate-400 mb-4">Fast-track direct launch bookmarks for grades, online work, lunch accounts, or payments.</p>

            <form onSubmit={handleAddApp} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">App Title:</label>
                <input
                  type="text"
                  required
                  value={newAppTitle}
                  onChange={(e) => setNewAppTitle(e.target.value)}
                  placeholder="e.g. Seesaw, School District Web"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:outline-none focus:border-indigo-500 rounded-xl text-xs font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Target Portal URL:</label>
                  <input
                    type="text"
                    required
                    value={newAppUrl}
                    onChange={(e) => setNewAppUrl(e.target.value)}
                    placeholder="e.g. seesaw.me"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:outline-none focus:border-indigo-500 rounded-xl text-xs font-semibold"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">App Category:</label>
                  <select
                    value={newAppCategory}
                    onChange={(e) => setNewAppCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
                  >
                    <option value="Learning Portal">Learning Portal</option>
                    <option value="Grades & Attendance">Grades & Attendance</option>
                    <option value="Communication">Communication</option>
                    <option value="Lunch & Payments">Lunch & Payments</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Brief Description / Use details:</label>
                <input
                  type="text"
                  value={newAppDesc}
                  onChange={(e) => setNewAppDesc(e.target.value)}
                  placeholder="e.g. Turn in digital art assignments."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:outline-none focus:border-indigo-500 rounded-xl text-xs font-semibold"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-indigo-600 hover:bg-slate-900 text-white rounded-xl text-xs font-extrabold shadow-sm mt-3"
              >
                Create App Bookmark Link
              </button>
            </form>
          </div>
        </div>
      )}


      {/* --- EDIT STUDENTS SNAPSHOT MODAL --- */}
      {isEditStatsModalOpen && (
        <div id="modal-edit-stats" className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full border border-slate-200 shadow-xl relative animate-in fade-in zoom-in-95 duration-150">
            <button
              onClick={() => setIsEditStatsModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1.5 hover:bg-slate-100 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>
            
            {(() => {
              const selectedKidObj = children.find(c => c.id === editStatsChildId);
              return (
                <>
                  <h3 className="text-lg font-black text-slate-950 mb-1 flex items-center gap-1.5">
                    <TrendingUp className="w-5 h-5 text-indigo-600" /> Edit {selectedKidObj?.name}'s Academic snap
                  </h3>
                  <p className="text-xs text-slate-400 mb-4">Update grade average GPA score, attendance metrics, library items, or teacher note.</p>

                  <form onSubmit={handleSaveStats} className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-bold text-slate-700 block mb-1">Grade Report Average GPA:</label>
                        <input
                          type="text"
                          required
                          value={editGPA}
                          onChange={(e) => setEditGPA(e.target.value)}
                          placeholder="e.g., A, B+, 3.8"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:outline-none focus:border-indigo-500 rounded-xl text-xs font-semibold"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-slate-700 block mb-1">Attendance Presence %:</label>
                        <input
                          type="text"
                          required
                          value={editAttendance}
                          onChange={(e) => setEditAttendance(e.target.value)}
                          placeholder="e.g., 98%"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:outline-none focus:border-indigo-500 rounded-xl text-xs font-semibold"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">Library Due count:</label>
                      <input
                        type="number"
                        min="0"
                        required
                        value={editLibraryCount}
                        onChange={(e) => setEditLibraryCount(Number(e.target.value))}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:outline-none focus:border-indigo-500 rounded-xl text-xs font-semibold"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">Homework Note / Class feedback:</label>
                      <textarea
                        value={editNotes}
                        onChange={(e) => setEditNotes(e.target.value)}
                        placeholder="e.g. Focus on reading homework, upcoming science project test is due."
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:outline-none focus:border-indigo-500 rounded-xl text-xs font-semibold resize-none h-20"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-extrabold shadow-sm mt-3"
                    >
                      Save Stat Metrics
                    </button>
                  </form>
                </>
              );
            })()}
          </div>
        </div>
      )}


      {/* --- EVENT DETAIL DRAWER MODAL --- */}
      {activeEventDetail && (
        <div id="modal-event-detail" className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full border border-slate-200 shadow-xl relative animate-in fade-in zoom-in-95 duration-150">
            <button
              onClick={() => setActiveEventDetail(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1.5 hover:bg-slate-100 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>
            
            {(() => {
              const matchedKid = children.find(c => c.id === activeEventDetail.childId);
              const styleMeta = getCategoryTheme(activeEventDetail.category);
              return (
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${styleMeta.bg}`}>
                      {activeEventDetail.category}
                    </span>
                    {matchedKid ? (
                      <span className={`text-[10px] font-extrabold text-white px-2 py-0.5 rounded ${matchedKid.avatarColor}`}>
                        {matchedKid.name}
                      </span>
                    ) : (
                      <span className="text-[10px] font-extrabold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">All Children</span>
                    )}
                  </div>

                  <h3 className="text-xl font-black text-slate-950 leading-snug">
                    {activeEventDetail.title}
                  </h3>

                  <div className="space-y-2.5 bg-slate-50 p-4 rounded-2xl border border-slate-100 text-xs">
                    <div className="flex items-center gap-2 text-slate-700">
                      <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
                      <div>
                        <p className="font-bold">Humanized Target Date</p>
                        <p className="text-slate-500">{formatHumanDate(activeEventDetail.date)}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-slate-700">
                      <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                      <div>
                        <p className="font-bold">Target Hour / Time</p>
                        <p className="text-slate-500">{activeEventDetail.time}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-slate-700">
                      <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                      <div>
                        <p className="font-bold">Location</p>
                        <p className="text-slate-500">{activeEventDetail.location}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-slate-700">
                      <Sparkles className="w-4 h-4 text-indigo-400 shrink-0" />
                      <div>
                        <p className="font-bold">Extraction Info Source</p>
                        <p className="text-slate-500">{activeEventDetail.source}</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide mb-1">Details &amp; Parent Notes:</h4>
                    <p className="text-xs text-slate-600 leading-relaxed bg-indigo-50/50 p-3 rounded-xl border border-indigo-100 italic">
                      "{activeEventDetail.description || "No specific details recorded for parents other than general status check."}"
                    </p>
                  </div>

                  {/* Actions drawer */}
                  <div className="pt-3 border-t border-slate-100 flex gap-2">
                    <button
                      onClick={() => {
                        const targetSlipTask: UrgentTask = {
                          id: `task-manual-slip-${Date.now()}`,
                          title: `Action required: ${activeEventDetail.title}`,
                          dueDate: activeEventDetail.date,
                          completed: false,
                          childId: activeEventDetail.childId
                        };
                        setUrgentTasks([targetSlipTask, ...urgentTasks]);
                        showToast("Created a dedicated urgent reminder checklist item for this event successfully.", "success");
                      }}
                      className="flex-1 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Set Reminder Slip</span>
                    </button>

                    <button
                      onClick={() => handleDeleteEvent(activeEventDetail.id)}
                      className="py-1.5 px-3 bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                      title="Delete school event from logbook"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* Visual Floating Toast Notification Manager */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <div className={`px-4 py-3 rounded-2xl shadow-lg border text-xs font-bold flex items-center gap-2.5 max-w-sm ${
            toast.type === "success" 
              ? "bg-slate-900 border-slate-800 text-white" 
              : toast.type === "error"
              ? "bg-rose-950 border-rose-900 text-rose-50"
              : "bg-indigo-950 border-indigo-900 text-indigo-100"
          }`}>
            <div className={`w-2 h-2 rounded-full shrink-0 ${
              toast.type === "success" ? "bg-emerald-400 animate-pulse" : "bg-indigo-400"
            }`} />
            <span className="flex-1">{toast.message}</span>
            <button 
              onClick={() => setToast(null)} 
              className="ml-2 hover:opacity-80 transition-opacity p-0.5 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
