export type AlertSeverity = "critical" | "warning" | "info" | "success";

export type Role = "chancellor" | "dean" | "faculty" | "security" | "student";

export interface CampusUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  title: string;
  department: string;
  avatar: string;
}

export interface StatMetric {
  id: string;
  label: string;
  value: string | number;
  change: number;
  trend: "up" | "down" | "neutral";
  period: string;
  icon: string;
  accentColor: string;
}

export interface LiveAlert {
  id: string;
  title: string;
  description: string;
  severity: AlertSeverity;
  category: "security" | "attendance" | "classrooms" | "hvac" | "academic";
  location: string;
  timestamp: string;
  isRead: boolean;
  actionRequired?: string;
}

export interface AIRecommendation {
  id: string;
  title: string;
  description: string;
  impactScore: number; // 1 - 100
  category: "energy" | "attendance" | "security" | "timetable";
  savingsEstimate?: string;
  confidence: number;
  actionText: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  rollNo: string;
  course: string;
  courseCode: string;
  room: string;
  timestamp: string;
  status: "present" | "absent" | "late" | "anomaly";
  confidenceScore: number; // For AI Camera verification
  snapshotUrl?: string;
}

export interface ClassroomSensorData {
  id: string;
  roomName: string;
  block: string;
  capacity: number;
  currentOccupancy: number;
  co2Level: number; // ppm
  temperature: number; // Celsius
  noiseLevel: number; // dB
  lightLevel: number; // Lux
  hvacStatus: "active" | "eco" | "off" | "maintenance";
  energyConsumptionKw: number;
  status: "optimal" | "warning" | "critical";
}

export interface SecurityCamera {
  id: string;
  name: string;
  location: string;
  block: string;
  fps: number;
  resolution: string;
  status: "online" | "warning" | "offline";
  aiDetectionsCount: number;
  streamPlaceholderColor: string;
  recentDetectionType?: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  avatar: string;
  rollNo: string;
  department: string;
  gpa: number;
  attendanceRate: number;
  riskScore: number; // 0-100 drop out risk
  riskLevel: "low" | "medium" | "high";
  flaggedFactors: string[];
}

export interface FacultyMember {
  id: string;
  name: string;
  avatar: string;
  department: string;
  designation: string;
  activeClasses: number;
  studentsMentored: number;
  status: "in-class" | "available" | "in-meeting" | "off-campus";
  rating: number;
}

export interface CopilotCardData {
  summary?: string;
  confidenceScore?: number; // 0 - 100
  priority?: "critical" | "high" | "medium" | "low";
  recommendations?: string[];
  chart?: {
    type: "bar" | "area" | "line" | "pie";
    title: string;
    xAxisKey?: string;
    dataKey?: string;
    dataKeys?: { key: string; color: string; label: string }[];
    data: any[];
  };
  table?: {
    title: string;
    headers: string[];
    rows: (string | number | boolean)[][];
    statusColumnIndex?: number;
  };
  codeBlock?: {
    language: string;
    code: string;
    filename?: string;
  };
}

export interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
  suggestedActions?: string[];
  dataWidget?: {
    type: "table" | "metric" | "chart";
    title: string;
    payload: any;
  };
  copilotCard?: CopilotCardData;
  isStreaming?: boolean;
}

export interface CopilotConversationSession {
  id: string;
  title: string;
  group: "today" | "yesterday" | "this_week";
  isPinned: boolean;
  timestamp: string;
  messages: ChatMessage[];
  category?: string;
}

export interface ReportItem {
  id: string;
  title: string;
  type: "NAAC" | "NIRF" | "ABET" | "ISO21001" | "Financial" | "Energy";
  generatedAt: string;
  size: string;
  format: "PDF" | "CSV" | "JSON";
  status: "ready" | "generating" | "scheduled";
  downloads: number;
}
