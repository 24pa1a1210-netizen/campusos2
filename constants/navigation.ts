export interface NavItem {
  title: string;
  href: string;
  icon: string;
  badge?: string;
  category?: "core" | "agents" | "profiles" | "intelligence" | "facilities";
}

export const sidebarNavigation: NavItem[] = [
  // Core OS
  {
    title: "Command Center",
    href: "/dashboard",
    icon: "Radio",
    badge: "OS Core",
    category: "core",
  },
  {
    title: "Campus Copilot",
    href: "/ai-assistant",
    icon: "Sparkles",
    badge: "Digital Brain",
    category: "core",
  },
  {
    title: "AI Decision Center",
    href: "/decisions",
    icon: "Brain",
    badge: "Directives",
    category: "core",
  },

  // AI & Knowledge
  {
    title: "AI Department Agents",
    href: "/ai-agents",
    icon: "Bot",
    badge: "12 Agents",
    category: "agents",
  },
  {
    title: "AI Knowledge Hub",
    href: "/knowledge-hub",
    icon: "BookOpenCheck",
    badge: "Vault",
    category: "agents",
  },
  {
    title: "Workflow Automation",
    href: "/workflows",
    icon: "Workflow",
    badge: "Pipelines",
    category: "agents",
  },
  {
    title: "Digital Campus Twin",
    href: "/campus-twin",
    icon: "Globe",
    badge: "Live 3D",
    category: "agents",
  },

  // People & Profiles
  {
    title: "Student AI Profiles",
    href: "/students",
    icon: "Users",
    category: "profiles",
  },
  {
    title: "Faculty AI Profiles",
    href: "/faculty",
    icon: "GraduationCap",
    category: "profiles",
  },
  {
    title: "Department Profiles",
    href: "/departments",
    icon: "Building",
    category: "profiles",
  },
  {
    title: "Event Platform",
    href: "/events",
    icon: "Calendar",
    badge: "QR Check-in",
    category: "profiles",
  },

  // Intelligence & Operations
  {
    title: "Attendance OS",
    href: "/attendance",
    icon: "UserCheck",
    badge: "AI Live",
    category: "intelligence",
  },
  {
    title: "Security Telemetry",
    href: "/security",
    icon: "ShieldAlert",
    badge: "60 FPS",
    category: "intelligence",
  },
  {
    title: "Classroom OS",
    href: "/classrooms",
    icon: "Building2",
    category: "intelligence",
  },
  {
    title: "Reports & Audits",
    href: "/reports",
    icon: "FileText",
    category: "intelligence",
  },

  // Facilities & Assets
  {
    title: "Library OS",
    href: "/library",
    icon: "BookOpen",
    category: "facilities",
  },
  {
    title: "Laboratories",
    href: "/laboratories",
    icon: "FlaskConical",
    category: "facilities",
  },
  {
    title: "Parking OS",
    href: "/parking",
    icon: "Car",
    category: "facilities",
  },
  {
    title: "Transport Fleet",
    href: "/transport",
    icon: "Bus",
    category: "facilities",
  },
  {
    title: "Hostel Residence",
    href: "/hostel",
    icon: "Home",
    category: "facilities",
  },
  {
    title: "Settings",
    href: "/settings",
    icon: "Settings",
    category: "core",
  },
];
