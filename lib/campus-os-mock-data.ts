export interface AIAgent {
  id: string;
  name: string;
  department: string;
  role: string;
  avatar: string;
  status: "active" | "processing" | "idle";
  activeTasksCount: number;
  memoryUsage: string;
  description: string;
  capabilities: string[];
  recentLog: string;
}

export const aiAgentsList: AIAgent[] = [
  {
    id: "agent-1",
    name: "Academic Agent",
    department: "Academic Affairs",
    role: "Curriculum, Attendance & Exam Scheduling",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    status: "active",
    activeTasksCount: 42,
    memoryUsage: "1.4 GB / 8 GB",
    description: "Monitors course completion, detects attendance anomalies, and auto-schedules timetable re-allocations.",
    capabilities: ["Attendance Anomaly Flagging", "Timetable Conflict Resolution", "Midterm Performance Warning"],
    recentLog: "Re-allocated CSE-3A lecture from Room 201 to Room 402 due to elevated CO2 levels.",
  },
  {
    id: "agent-2",
    name: "Placement Agent",
    department: "Career & Placements",
    role: "Resume Matching, Skill Analysis & Interview Prep",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    status: "active",
    activeTasksCount: 128,
    memoryUsage: "2.8 GB / 8 GB",
    description: "Evaluates student GitHub, LeetCode, and project portfolios to match with recruiting partner job descriptions.",
    capabilities: ["Resume AI Scoring", "Placement Readiness Index", "Company-specific Mock Interview Generator"],
    recentLog: "Matched 48 4th-year CS students to Google & Microsoft SDE-1 placement drives.",
  },
  {
    id: "agent-3",
    name: "Library Agent",
    department: "Central Library",
    role: "Book Circulation, Digital Repository & Seat Allocation",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    status: "active",
    activeTasksCount: 18,
    memoryUsage: "890 MB / 4 GB",
    description: "Manages RFID book tracking, digital research paper downloads, and peak seat reservations.",
    capabilities: ["Automated Due Overdue Reminders", "Research Paper AI Summarizer", "Seat Occupancy Radar"],
    recentLog: "Flagged Floor 2 occupancy at 90% peak capacity; recommended opening Floor 3 study bays.",
  },
  {
    id: "agent-4",
    name: "Transport Agent",
    department: "Fleet Operations",
    role: "Bus Tracking, Route Optimization & Ingress",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    status: "active",
    activeTasksCount: 14,
    memoryUsage: "620 MB / 4 GB",
    description: "Monitors 32 college transit buses via GPS, predicts traffic delays, and alerts commuting students.",
    capabilities: ["GPS Live Route Tracking", "ETA Traffic Delay Predictor", "Pass Verification"],
    recentLog: "Predicted 12-minute traffic delay on Route 4 (North Suburbs); notified 84 registered bus riders.",
  },
  {
    id: "agent-5",
    name: "Hostel Agent",
    department: "Student Housing",
    role: "Room Allocation, Outpass AI Verification & Mess Menu",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    status: "active",
    activeTasksCount: 35,
    memoryUsage: "1.1 GB / 4 GB",
    description: "Automates parent-approved weekend outpasses, room maintenance tickets, and dining feedback.",
    capabilities: ["Digital Outpass Verification", "Maintenance Dispatch", "Curfew Breach Alerts"],
    recentLog: "Verified 24 weekend outpass requests with biometric SMS parent confirmation.",
  },
  {
    id: "agent-6",
    name: "Security Agent",
    department: "Perimeter & Safety",
    role: "CCTV Facial Recognition, License Plate Scanning & Lockdown",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
    status: "active",
    activeTasksCount: 6,
    memoryUsage: "3.4 GB / 8 GB",
    description: "Analyzes 60 FPS CCTV feeds, detects perimeter breaches, and manages lockdown protocols.",
    capabilities: ["Perimeter Motion Detection", "License Plate Recognition", "Instant Emergency Dispatch"],
    recentLog: "Detected motion near North Gate Sector 4 perimeter; dispatched Security Patrol Unit #2.",
  },
  {
    id: "agent-7",
    name: "Finance Agent",
    department: "Bursar & Accounting",
    role: "Tuition Invoicing, Scholarship AI Audits & Payroll",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
    status: "idle",
    activeTasksCount: 3,
    memoryUsage: "750 MB / 4 GB",
    description: "Audits fee payments, generates digital receipts, and validates government scholarship eligibility.",
    capabilities: ["Fee Installment Scheduler", "Scholarship Eligibility Auditor", "Digital Receipt Vault"],
    recentLog: "Processed 142 merit scholarship fee rebate applications for academic semester.",
  },
  {
    id: "agent-8",
    name: "Admission Agent",
    department: "Enrolment & Outreach",
    role: "Applicant Document Verification & Lead Scoring",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    status: "active",
    activeTasksCount: 89,
    memoryUsage: "1.2 GB / 4 GB",
    description: "Screens prospective student applications, verifies transcript authenticity, and predicts enrolment likelihood.",
    capabilities: ["Transcript AI Verification", "Eligibility Check", "Applicant Inquiry Bot"],
    recentLog: "Verified 89 candidate transcripts for M.Tech AI & Data Science specialization.",
  },
  {
    id: "agent-9",
    name: "Exam Cell Agent",
    department: "Examinations",
    role: "Hall Ticket Generation, Seating Arrangement & Malpractice Check",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    status: "active",
    activeTasksCount: 15,
    memoryUsage: "1.8 GB / 4 GB",
    description: "Generates randomized seating arrangements to prevent cheating and publishes digital marksheets.",
    capabilities: ["Seating Matrix Generator", "Hall Ticket QR Verification", "SGPA/CGPA Auto-Calculator"],
    recentLog: "Generated midterm hall tickets for 3,400 Computer Science students with QR validation.",
  },
  {
    id: "agent-10",
    name: "Event Agent",
    department: "Student Affairs & Clubs",
    role: "Event Approvals, Budget Tracking & Certificate Issuance",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    status: "active",
    activeTasksCount: 8,
    memoryUsage: "920 MB / 4 GB",
    description: "Manages club hackathons, verifies attendee check-in via QR, and issues blockchain certificates.",
    capabilities: ["QR Check-in Scanner", "Certificate Generator", "Sponsor Lead Analytics"],
    recentLog: "Issued 340 digital certificates for IEEE National Hackathon winners.",
  },
  {
    id: "agent-11",
    name: "Maintenance Agent",
    department: "Estate & HVAC Facilities",
    role: "Ticket Categorization, IoT Repair Alerts & Solar Draw",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    status: "active",
    activeTasksCount: 11,
    memoryUsage: "810 MB / 4 GB",
    description: "Listens to classroom CO2 & temp sensors to automatically log work orders for technicians.",
    capabilities: ["IoT Fault Detection", "Work Order Dispatch", "Preventive Maintenance Radar"],
    recentLog: "Logged priority work order for Science Block B Roof HVAC Compressor #3.",
  },
  {
    id: "agent-12",
    name: "Research Agent",
    department: "R&D & Innovation",
    role: "Grant Applications, Patent Audits & Citation Tracking",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
    status: "active",
    activeTasksCount: 22,
    memoryUsage: "2.1 GB / 8 GB",
    description: "Scans international journals, tracks faculty h-index citations, and formats research grant proposals.",
    capabilities: ["Patent Prior Art AI Search", "Citation Index Tracker", "Grant Proposal Formatter"],
    recentLog: "Indexed 14 new IEEE & Springer publications from Computer Science faculty.",
  },
];

export interface KnowledgeDocument {
  id: string;
  title: string;
  category: "Circulars" | "Policies" | "Academic Calendar" | "Past Events" | "Placements" | "Research" | "Hostel Rules" | "Exam Rules" | "NAAC/NBA";
  size: string;
  updatedAt: string;
  summary: string;
  tags: string[];
}

export const knowledgeDocuments: KnowledgeDocument[] = [
  {
    id: "doc-1",
    title: "Campus Academic Regulation Policy & Grading System 2026",
    category: "Policies",
    size: "2.4 MB",
    updatedAt: "2026-07-15",
    summary: "Mandates minimum 75% attendance for exam eligibility. Outlines relative grading scale, SGPA formulas, and re-evaluation guidelines.",
    tags: ["Grading", "Attendance", "Regulations"],
  },
  {
    id: "doc-2",
    title: "NAAC Institutional Self-Study Report & Accreditation Dossier",
    category: "NAAC/NBA",
    size: "18.5 MB",
    updatedAt: "2026-07-28",
    summary: "Comprehensive Institutional Grade A++ accreditation metrics detailing faculty ratios, research publications, and infrastructure scores.",
    tags: ["NAAC", "Accreditation", "A++ Grade"],
  },
  {
    id: "doc-3",
    title: "Official Hostel Rules, Code of Conduct & Curfew Timings",
    category: "Hostel Rules",
    size: "1.8 MB",
    updatedAt: "2026-06-30",
    summary: "10:00 PM curfew rules, digital outpass verification steps via parent SMS, mess dining hours, and visitor restrictions.",
    tags: ["Hostel", "Curfew", "Outpass"],
  },
  {
    id: "doc-4",
    title: "Placement Cell Code of Honor & Corporate Recruitment Policy",
    category: "Placements",
    size: "3.1 MB",
    updatedAt: "2026-07-01",
    summary: "Outlines One-Student-One-Job policy, pre-placement offer acceptance rules, dress code, and interview attendance requirements.",
    tags: ["Placements", "SDE-1", "Rules"],
  },
  {
    id: "doc-5",
    title: "Academic Calendar 2026 Semester Schedule & Exam Dates",
    category: "Academic Calendar",
    size: "1.2 MB",
    updatedAt: "2026-07-05",
    summary: "Complete semester schedule listing midterm exam dates, festival holidays, project demo deadlines, and final semester exams.",
    tags: ["Calendar", "Exams", "Holidays"],
  },
];

export interface DetailedStudentProfile {
  id: string;
  name: string;
  rollNo: string;
  avatar: string;
  department: string;
  year: string;
  section: string;
  gpa: number;
  attendanceRate: number;
  placementReadinessScore: number; // 0-100
  aiCareerRecommendation: string;
  aiSummary: string;
  githubUrl: string;
  linkedInUrl: string;
  portfolioUrl: string;
  leetCodeStats: { solved: number; ranking: string; contestRating: number };
  skills: string[];
  currentSubjects: string[];
  projectsCount: number;
  certificatesCount: number;
  internships: { company: string; role: string; duration: string }[];
  hackathons: { name: string; position: string; year: string }[];
  hostelRoom: string;
  busRoute: string;
  emergencyContact: string;
}

export const sampleStudentProfile: DetailedStudentProfile = {
  id: "stu-full-1",
  name: "Aarav Sharma",
  rollNo: "2023-CS-041",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
  department: "Computer Science & Artificial Intelligence",
  year: "3rd Year (Semester 6)",
  section: "Section A",
  gpa: 3.92,
  attendanceRate: 98.5,
  placementReadinessScore: 94,
  aiCareerRecommendation: "High-fit for Tier-1 Backend Engineering & Distributed Systems roles (Google, Microsoft, Amazon).",
  aiSummary: "This student has improved attendance by 12% this semester, solved 420+ LeetCode problems, and is highly suitable for backend engineering internships.",
  githubUrl: "https://github.com/aarav-sharma-cs",
  linkedInUrl: "https://linkedin.com/in/aarav-sharma-cs",
  portfolioUrl: "https://aaravsharma.dev",
  leetCodeStats: { solved: 428, ranking: "Top 4.2%", contestRating: 1892 },
  skills: ["TypeScript", "Next.js", "Python", "PyTorch", "Golang", "PostgreSQL", "Docker", "Kubernetes"],
  currentSubjects: ["Deep Learning (CS-701)", "Distributed Systems (CS-702)", "Compiler Design (CS-703)", "Quantum Algorithms (CS-704)"],
  projectsCount: 8,
  certificatesCount: 6,
  internships: [
    { company: "Uber India", role: "Software Engineering Intern", duration: "Summer 2025 (3 mos)" },
    { company: "Adobe Research", role: "AI Research Fellow", duration: "Winter 2024 (2 mos)" },
  ],
  hackathons: [
    { name: "Smart India Hackathon 2025", position: "1st Place Winner", year: "2025" },
    { name: "IEEE Global AI Challenge", position: "2nd Runner Up", year: "2024" },
  ],
  hostelRoom: "Hostel Block B - Room 304",
  busRoute: "Route 04 (North Express)",
  emergencyContact: "+91 98765 43210 (Father: Rajesh Sharma)",
};

export interface DetailedFacultyProfile {
  id: string;
  name: string;
  title: string;
  department: string;
  avatar: string;
  designation: string;
  activeClassesCount: number;
  studentsMentoredCount: number;
  studentFeedbackRating: number; // e.g. 4.9 / 5.0
  aiProductivityScore: number; // 0-100
  aiSummary: string;
  aiSuggestions: string[];
  researchPapersCount: number;
  patentsCount: number;
  grantsAmount: string;
  officeHours: string;
  currentClassroom: string;
  subjectsTaught: string[];
  recentPublications: { title: string; journal: string; year: string }[];
}

export const sampleFacultyProfile: DetailedFacultyProfile = {
  id: "fac-full-1",
  name: "Dr. Alistair Sterling",
  title: "Ph.D. Computer Science (Stanford)",
  department: "Computer Science & Engineering",
  avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80",
  designation: "Professor & Department Chair",
  activeClassesCount: 3,
  studentsMentoredCount: 42,
  studentFeedbackRating: 4.92,
  aiProductivityScore: 97,
  aiSummary: "Dr. Sterling has guided 42 projects, published 28 high-impact IEEE papers, and consistently maintains a 4.92/5 student satisfaction rating.",
  aiSuggestions: [
    "Schedule pre-cooling for AI Research Lab 4 before 2:00 PM lecture",
    "Review 4 pending undergraduate thesis proposals in Portal",
  ],
  researchPapersCount: 28,
  patentsCount: 4,
  grantsAmount: "$480,000 DST & IEEE Research Grants",
  officeHours: "Tue & Thu: 2:00 PM - 4:00 PM",
  currentClassroom: "AI Research Lab 4 (Block B)",
  subjectsTaught: ["Neural Networks & Deep Learning (CS-701)", "Advanced Machine Learning (CS-802)", "Artificial Intelligence Ethics (CS-601)"],
  recentPublications: [
    { title: "Transformer Architectures in Autonomous Edge Telemetry", journal: "IEEE Transactions on Neural Networks", year: "2026" },
    { title: "Zero-Knowledge Proofs in Educational Digital Identity", journal: "ACM Computing Surveys", year: "2025" },
  ],
};

export interface WorkflowPipelineItem {
  id: string;
  title: string;
  type: "bonafide" | "complaint" | "outpass" | "re_evaluation";
  studentName: string;
  rollNo: string;
  status: "ai_verified" | "pending_hod" | "approved" | "completed";
  steps: { name: string; status: "done" | "active" | "pending"; timestamp?: string }[];
  pdfUrl?: string;
  timestamp: string;
}

export const sampleWorkflows: WorkflowPipelineItem[] = [
  {
    id: "wf-101",
    title: "Bonafide Certificate Instant Verification",
    type: "bonafide",
    studentName: "Aarav Sharma",
    rollNo: "2023-CS-041",
    status: "approved",
    timestamp: "10 minutes ago",
    steps: [
      { name: "Student Application Submitted", status: "done", timestamp: "10:15 AM" },
      { name: "AI Verification (75%+ Attendance Check)", status: "done", timestamp: "10:15 AM" },
      { name: "HOD Approval Routing", status: "done", timestamp: "10:16 AM" },
      { name: "Digital PKI Signature Applied", status: "done", timestamp: "10:17 AM" },
      { name: "Student Received PDF Document", status: "done", timestamp: "10:17 AM" },
    ],
    pdfUrl: "bonafide_2023_cs_041.pdf",
  },
  {
    id: "wf-102",
    title: "Classroom Maintenance Automated Dispatch",
    type: "complaint",
    studentName: "Sophia Chen",
    rollNo: "2023-EC-109",
    status: "pending_hod",
    timestamp: "25 minutes ago",
    steps: [
      { name: "Complaint Filed via Campus OS", status: "done", timestamp: "09:50 AM" },
      { name: "AI Categorization (HVAC / CO2 Sensor)", status: "done", timestamp: "09:50 AM" },
      { name: "Maintenance Work Order Assigned", status: "active", timestamp: "09:51 AM" },
      { name: "Technician Repairs & Logs Status", status: "pending" },
      { name: "Student Notification Confirmation", status: "pending" },
    ],
  },
];
