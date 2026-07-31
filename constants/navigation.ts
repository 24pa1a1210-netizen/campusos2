export interface NavItem {
  title: string;
  href: string;
  icon: string;
  badge?: string;
  category?: "core" | "management" | "facilities" | "intelligence";
}

export const sidebarNavigation: NavItem[] = [
  {
    title: "Command Center",
    href: "/dashboard",
    icon: "Radio",
    badge: "Control Room",
    category: "core",
  },
  {
    title: "Attendance",
    href: "/attendance",
    icon: "UserCheck",
    badge: "AI Live",
    category: "core",
  },
  {
    title: "Classrooms",
    href: "/classrooms",
    icon: "Building2",
    category: "core",
  },
  {
    title: "Faculty",
    href: "/faculty",
    icon: "GraduationCap",
    category: "management",
  },
  {
    title: "Students",
    href: "/students",
    icon: "Users",
    category: "management",
  },
  {
    title: "Security",
    href: "/security",
    icon: "ShieldAlert",
    badge: "Active",
    category: "intelligence",
  },
  {
    title: "Library",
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
    title: "Parking",
    href: "/parking",
    icon: "Car",
    category: "facilities",
  },
  {
    title: "Transport",
    href: "/transport",
    icon: "Bus",
    category: "facilities",
  },
  {
    title: "Hostel",
    href: "/hostel",
    icon: "Home",
    category: "facilities",
  },
  {
    title: "Analytics",
    href: "/analytics",
    icon: "LineChart",
    category: "intelligence",
  },
  {
    title: "Reports",
    href: "/reports",
    icon: "FileText",
    category: "intelligence",
  },
  {
    title: "Campus Copilot",
    href: "/ai-assistant",
    icon: "Sparkles",
    badge: "Copilot",
    category: "intelligence",
  },
  {
    title: "Settings",
    href: "/settings",
    icon: "Settings",
    category: "core",
  },
];
