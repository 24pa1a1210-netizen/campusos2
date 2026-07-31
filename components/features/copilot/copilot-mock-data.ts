import { CopilotConversationSession, AIRecommendation, LiveAlert } from "@/types";

export interface CampusInsightItem {
  id: string;
  text: string;
  type: "trend" | "warning" | "info" | "success";
  category: "attendance" | "occupancy" | "parking" | "library" | "lab";
  iconName: string;
}

export const initialCampusInsights: CampusInsightItem[] = [
  {
    id: "ins-1",
    text: "Attendance increased by 6% in CS & AI Department.",
    type: "success",
    category: "attendance",
    iconName: "TrendingUp",
  },
  {
    id: "ins-2",
    text: "Building B has low occupancy (24% active).",
    type: "warning",
    category: "occupancy",
    iconName: "Building",
  },
  {
    id: "ins-3",
    text: "Parking Area 2 is almost full (94% capacity).",
    type: "warning",
    category: "parking",
    iconName: "Car",
  },
  {
    id: "ins-4",
    text: "Library occupancy reached 90% peak limit.",
    type: "info",
    category: "library",
    iconName: "BookOpen",
  },
  {
    id: "ins-5",
    text: "Lab 5 has not been used for 3 consecutive days.",
    type: "warning",
    category: "lab",
    iconName: "FlaskConical",
  },
];

export const initialCopilotRecommendations: AIRecommendation[] = [
  {
    id: "rec-c1",
    title: "Move CSE-3A to Room 402",
    description: "Lecture Hall 201 CO2 levels are 1,240 ppm. Room 402 is empty with optimal climate control.",
    impactScore: 94,
    category: "timetable",
    savingsEstimate: "+35% Air Comfort",
    confidence: 98,
    actionText: "Move Class Now",
  },
  {
    id: "rec-c2",
    title: "Increase security near Block C",
    description: "Unusual foot traffic pattern detected near rear perimeter fence between 10:15 AM - 10:30 AM.",
    impactScore: 89,
    category: "security",
    confidence: 95,
    actionText: "Deploy Patrol Unit",
  },
  {
    id: "rec-c3",
    title: "Schedule maintenance for Lab 4",
    description: "HVAC cooling unit #2 efficiency dropped by 14% over 48 hours. Preventive servicing recommended.",
    impactScore: 82,
    category: "energy",
    savingsEstimate: "$1,200 repair saved",
    confidence: 92,
    actionText: "Log Work Order",
  },
  {
    id: "rec-c4",
    title: "Attendance dropped by 8% in Mechanical",
    description: "32 students absent in Thermodynamics II. Automated notification queued for mentors.",
    impactScore: 86,
    category: "attendance",
    confidence: 96,
    actionText: "Notify Mentors",
  },
  {
    id: "rec-c5",
    title: "Parking Area 1 is full",
    description: "Redirect incoming faculty vehicles to Underground Parking Deck B (142 bays open).",
    impactScore: 78,
    category: "energy",
    confidence: 99,
    actionText: "Activate VMS Signage",
  },
];

export const initialSessions: CopilotConversationSession[] = [
  {
    id: "sess-1",
    title: "Campus Energy & HVAC Analysis",
    group: "today",
    isPinned: true,
    timestamp: "10:30 AM",
    messages: [
      {
        id: "msg-1-1",
        sender: "user",
        text: "Which building consumes the most electricity?",
        timestamp: "10:30 AM",
      },
      {
        id: "msg-1-2",
        sender: "ai",
        text: "Here is the real-time energy telemetry across all institutional blocks. Science Block B is currently drawing the highest power due to laboratory chillers.",
        timestamp: "10:30 AM",
        copilotCard: {
          summary: "Science Block B is currently drawing 48.6 kW, exceeding baseline target by 22% due to heavy laboratory chiller loads.",
          priority: "high",
          confidenceScore: 98.2,
          recommendations: [
            "Pre-cool Labs during morning off-peak rates to save estimated $3,400/month",
            "Inspect HVAC compressor unit #3 on Science Block B roof",
            "Switch idle Physics Lab 2 equipment to Smart Standby",
          ],
          chart: {
            type: "bar",
            title: "Real-time Power Draw by Campus Block (kW)",
            xAxisKey: "name",
            dataKey: "kw",
            data: [
              { name: "Science Block B", kw: 48.6, baseline: 38.0 },
              { name: "Engineering Block A", kw: 36.2, baseline: 35.0 },
              { name: "Main Admin", kw: 28.4, baseline: 26.0 },
              { name: "Central Library", kw: 22.1, baseline: 24.0 },
              { name: "Student Hostel C", kw: 19.8, baseline: 21.0 },
            ],
          },
          table: {
            title: "High Power Consumption Nodes",
            headers: ["Building Block", "Current Draw", "Baseline Target", "HVAC Load", "Status"],
            rows: [
              ["Science Block B", "48.6 kW", "38.0 kW", "84%", "High Load"],
              ["Engineering Block A", "36.2 kW", "35.0 kW", "72%", "Optimal"],
              ["Main Admin", "28.4 kW", "26.0 kW", "60%", "Optimal"],
              ["Central Library", "22.1 kW", "24.0 kW", "48%", "Eco Saver"],
            ],
            statusColumnIndex: 4,
          },
        },
      },
    ],
  },
  {
    id: "sess-2",
    title: "Morning Attendance & Anomaly Check",
    group: "today",
    isPinned: false,
    timestamp: "09:15 AM",
    messages: [
      {
        id: "msg-2-1",
        sender: "user",
        text: "Show today's attendance.",
        timestamp: "09:15 AM",
      },
      {
        id: "msg-2-2",
        sender: "ai",
        text: "Campus-wide attendance is holding strong at 96.4% across 15,200 enrolled students. I flagged a minor drop in Mechanical Engineering.",
        timestamp: "09:15 AM",
        copilotCard: {
          summary: "Overall campus attendance is 96.4% across all 5 academic departments with 14,652 verified present via AI cameras and RFID turnstiles.",
          priority: "medium",
          confidenceScore: 97.8,
          recommendations: [
            "Send Automated SMS alert to parents of 14 flagged absent CS students",
            "Audit RFID gate reader 3 in Mechanical Block",
            "Notify Department Head of Mechanical Eng for Section B sync",
          ],
          chart: {
            type: "bar",
            title: "Departmental Attendance Percentage (%)",
            xAxisKey: "dept",
            dataKey: "rate",
            data: [
              { dept: "CS & AI", rate: 97.8 },
              { dept: "Biotech", rate: 96.1 },
              { dept: "Electronics", rate: 95.2 },
              { dept: "Business", rate: 94.5 },
              { dept: "Mechanical", rate: 93.8 },
            ],
          },
          table: {
            title: "Departmental Attendance Summary",
            headers: ["Department", "Enrolled", "Present", "Absentees", "Verification Rate"],
            rows: [
              ["Computer Science & AI", "3,400", "3,325", "75", "99.2%"],
              ["Electronics & Comm", "2,800", "2,665", "135", "98.4%"],
              ["Biotechnology", "1,900", "1,826", "74", "99.0%"],
              ["Business Administration", "2,500", "2,362", "138", "97.5%"],
              ["Mechanical Eng", "2,200", "2,063", "137", "96.8%"],
            ],
          },
        },
      },
    ],
  },
  {
    id: "sess-3",
    title: "Security & Perimeter Audit",
    group: "yesterday",
    isPinned: true,
    timestamp: "Yesterday, 4:20 PM",
    messages: [
      {
        id: "msg-3-1",
        sender: "user",
        text: "Show all active security alerts.",
        timestamp: "Yesterday, 4:20 PM",
      },
      {
        id: "msg-3-2",
        sender: "ai",
        text: "Here are all active security notifications. 1 critical perimeter detection and 2 environmental warnings are logged.",
        timestamp: "Yesterday, 4:20 PM",
        copilotCard: {
          summary: "3 active alerts logged. Critical perimeter crossing at North Gate Sector 4 has dispatched Patrol Unit 2. All other camera feeds operational.",
          priority: "critical",
          confidenceScore: 99.4,
          recommendations: [
            "Dispatch Security Patrol #2 to North Fence Sector 4",
            "Increase HVAC ventilation fan speed in Lecture Hall B201",
            "Verify RFID proxy log for CS-401 Section A",
          ],
          table: {
            title: "Active Institutional Alerts",
            headers: ["Alert ID", "Severity", "Location", "Category", "Action Status"],
            rows: [
              ["ALT-101", "Critical", "North Campus Perimeter - Sector 4", "Security", "Patrol Dispatched"],
              ["ALT-102", "Warning", "Engineering Block B - Hall 201", "HVAC CO2", "Fan Boost Active"],
              ["ALT-103", "Warning", "Computer Science Rm 104", "Attendance", "CV Verification Pending"],
            ],
            statusColumnIndex: 4,
          },
        },
      },
    ],
  },
  {
    id: "sess-4",
    title: "Classroom Utilization Review",
    group: "this_week",
    isPinned: false,
    timestamp: "3 days ago",
    messages: [
      {
        id: "msg-4-1",
        sender: "user",
        text: "Which classrooms are underutilized?",
        timestamp: "3 days ago",
      },
      {
        id: "msg-4-2",
        sender: "ai",
        text: "Analysis shows 3 rooms in Arts & Humanities operate below 25% average occupancy. Recommended consolidation saves 18% energy.",
        timestamp: "3 days ago",
        copilotCard: {
          summary: "Humanities Block Rooms 102, 104, and 108 average <25% occupancy during afternoon hours, presenting consolidation opportunity.",
          priority: "medium",
          confidenceScore: 95.2,
          recommendations: [
            "Consolidate Friday afternoon lectures from 3 rooms into Main Hall A",
            "Adjust HVAC automated sensor profile to Eco Mode for Humanities Block",
            "Reassign Room 108 to PG Research Scholars group",
          ],
        },
      },
    ],
  },
];

// Query Resolution Engine for All 10 Required Prompts
export function resolveCopilotQuery(query: string) {
  const q = query.toLowerCase();

  if (q.includes("empty right now") || q.includes("empty classrooms")) {
    return {
      text: "I analyzed real-time occupancy sensors across all 42 smart rooms. Currently, 14 classrooms are completely vacant and ready for immediate booking or study allocation.",
      copilotCard: {
        summary: "14 of 42 smart classrooms are currently vacant with optimal climate conditions and active high-speed WiFi.",
        priority: "low" as const,
        confidenceScore: 99.1,
        recommendations: [
          "Auto-dim lighting in vacant Engineering Sector B to conserve 1.4 kW/hr",
          "Re-route 2nd-year CS study group to empty Room 304",
          "Schedule automated cleaning for Hall B202 before 2:00 PM session",
        ],
        chart: {
          type: "bar" as const,
          title: "Classroom Occupancy Status by Academic Block",
          xAxisKey: "block",
          dataKey: "occupied",
          data: [
            { block: "Engineering Block A", occupied: 8, empty: 2 },
            { block: "Science Block B", occupied: 6, empty: 4 },
            { block: "Main Admin", occupied: 9, empty: 1 },
            { block: "Arts & Humanities", occupied: 3, empty: 5 },
            { block: "Research Pavilion", occupied: 2, empty: 2 },
          ],
        },
        table: {
          title: "Available Empty Classrooms Right Now",
          headers: ["Room", "Block", "Capacity", "HVAC Mode", "Air Quality (CO2)"],
          rows: [
            ["Room 304", "Engineering Block A", "60 seats", "Eco Standby", "420 ppm (Excellent)"],
            ["Hall 108", "Arts & Humanities", "45 seats", "Off", "410 ppm (Excellent)"],
            ["Lab 5", "Science Block B", "35 seats", "Off", "450 ppm (Excellent)"],
            ["Seminar B2", "Research Pavilion", "30 seats", "Eco Standby", "430 ppm (Excellent)"],
            ["Auditorium C", "Main Admin", "200 seats", "Eco Standby", "480 ppm (Good)"],
          ],
        },
      },
    };
  }

  if (q.includes("how many students") || q.includes("students on campus")) {
    return {
      text: "According to RFID turnstiles and AI facial recognition cameras at campus perimeter gates, there are 14,892 active students on campus right now.",
      copilotCard: {
        summary: "14,892 active students scanned across 6 primary entrance gates and 12 academic blocks as of 10:45 AM.",
        priority: "medium" as const,
        confidenceScore: 98.6,
        recommendations: [
          "Open Gate #4 turnstile 3 to prevent lunch hour queue bottleneck",
          "Notify campus transit shuttle for 1:30 PM class shift change surge",
          "Deploy auxiliary cafeteria staff to Student Center North",
        ],
        chart: {
          type: "area" as const,
          title: "Today's Live On-Campus Student Foot Traffic",
          xAxisKey: "time",
          dataKey: "count",
          data: [
            { time: "07:00 AM", count: 1200 },
            { time: "08:00 AM", count: 6800 },
            { time: "09:00 AM", count: 13400 },
            { time: "10:00 AM", count: 14892 },
            { time: "11:00 AM", count: 14750 },
            { time: "12:00 PM", count: 14900 },
          ],
        },
        table: {
          title: "Gate Ingress / Egress Telemetry",
          headers: ["Gate Name", "Ingress Count", "Egress Count", "Net On-Campus", "Turnstile Load"],
          rows: [
            ["Main Entrance Gate #1", "5,420", "210", "5,210", "Optimal"],
            ["North Perimeter Gate #2", "3,810", "145", "3,665", "Optimal"],
            ["South Quad Gate #3", "3,200", "98", "3,102", "Optimal"],
            ["East Transit Gate #4", "2,980", "65", "2,915", "Heavy Load"],
          ],
        },
      },
    };
  }

  if (q.includes("today's attendance") || (q.includes("attendance") && !q.includes("lowest"))) {
    return {
      text: "Here is the comprehensive attendance report for today across all university departments. Overall attendance rate is 96.4%.",
      copilotCard: {
        summary: "Overall campus attendance is 96.4% across all 5 academic departments (14,652 verified present out of 15,200 total enrolled).",
        priority: "high" as const,
        confidenceScore: 97.8,
        recommendations: [
          "Send Automated SMS alert to parents of 14 flagged absent CS students",
          "Audit RFID gate reader 3 in Mechanical Block",
          "Notify Department Head of Mechanical Eng for Section B sync",
        ],
        chart: {
          type: "bar" as const,
          title: "Departmental Attendance Rates (%)",
          xAxisKey: "dept",
          dataKey: "rate",
          data: [
            { dept: "CS & AI", rate: 97.8 },
            { dept: "Biotech", rate: 96.1 },
            { dept: "Electronics", rate: 95.2 },
            { dept: "Business", rate: 94.5 },
            { dept: "Mechanical", rate: 93.8 },
          ],
        },
        table: {
          title: "Detailed Departmental Attendance Breakdown",
          headers: ["Department", "Enrolled", "Present", "Absentees", "Verification Method"],
          rows: [
            ["Computer Science & AI", "3,400", "3,325", "75", "AI CV + RFID (99.2%)"],
            ["Electronics & Comm", "2,800", "2,665", "135", "AI CV + RFID (98.4%)"],
            ["Biotechnology", "1,900", "1,826", "74", "AI CV + RFID (99.0%)"],
            ["Business Administration", "2,500", "2,362", "138", "RFID Turnstile (97.5%)"],
            ["Mechanical Eng", "2,200", "2,063", "137", "RFID Turnstile (96.8%)"],
          ],
        },
      },
    };
  }

  if (q.includes("lowest attendance")) {
    return {
      text: "Mechanical Engineering currently records the lowest attendance rate today at 93.8% (137 absentees out of 2,200 enrolled students).",
      copilotCard: {
        summary: "Mechanical Engineering has the lowest attendance today at 93.8%. Section B of 2nd-year Thermodynamics II shows a concentrated 18% absentee spike.",
        priority: "high" as const,
        confidenceScore: 96.5,
        recommendations: [
          "Schedule academic counseling sync for ME Section B cohort",
          "Verify ME Lab 2 camera telemetry for potential RFID proxy checks",
          "Send automated check-in reminder to 32 unexcused absentees",
        ],
        chart: {
          type: "bar" as const,
          title: "Lowest Attendance by Department Section (%)",
          xAxisKey: "section",
          dataKey: "rate",
          data: [
            { section: "ME-2B (Thermodynamics)", rate: 82.0 },
            { section: "ME-3A (Fluid Dynamics)", rate: 91.5 },
            { section: "BA-1C (Microeconomics)", rate: 92.8 },
            { section: "EC-2A (Circuits II)", rate: 93.5 },
            { section: "CS-1B (Intro Programming)", rate: 95.0 },
          ],
        },
        table: {
          title: "Mechanical Department Attendance Breakdown",
          headers: ["Course / Section", "Enrolled", "Present", "Absentees", "Risk Level"],
          rows: [
            ["ME-205 (Thermodynamics II - Sec B)", "120", "98", "22", "High Risk"],
            ["ME-301 (Fluid Mechanics)", "110", "101", "9", "Medium Risk"],
            ["ME-402 (Robotics & CAD)", "95", "90", "5", "Low Risk"],
            ["ME-101 (Engineering Graphics)", "150", "142", "8", "Low Risk"],
          ],
          statusColumnIndex: 4,
        },
      },
    };
  }

  if (q.includes("active security alerts") || q.includes("security alerts")) {
    return {
      text: "Campus Copilot Security Engine reports 3 active security notifications. 1 critical perimeter motion alert and 2 environmental sensor warnings.",
      copilotCard: {
        summary: "3 active alerts logged. Critical perimeter crossing at North Gate Sector 4 has dispatched Security Patrol #2. All CCTV streams operating at 60 FPS.",
        priority: "critical" as const,
        confidenceScore: 99.4,
        recommendations: [
          "Dispatch Security Patrol #2 to North Fence Sector 4 immediately",
          "Increase HVAC ventilation fan speed in Lecture Hall B201 (CO2: 1240 ppm)",
          "Verify RFID proxy log for CS-401 Section A simultaneous scans",
        ],
        table: {
          title: "Active Institutional Security & Telemetry Alerts",
          headers: ["Alert ID", "Severity", "Location", "Sensor / Feed", "Status Action"],
          rows: [
            ["ALT-101", "Critical", "North Campus Perimeter - Sector 4", "Cam #09 AI Motion", "Patrol Dispatched"],
            ["ALT-102", "Warning", "Engineering Block B - Hall 201", "CO2 Air Quality Sensor", "Fan Boost Active"],
            ["ALT-103", "Warning", "Computer Science Rm 104", "RFID Dual-Signal Alert", "CV Verification Pending"],
          ],
          statusColumnIndex: 4,
        },
      },
    };
  }

  if (q.includes("labs are available") || q.includes("labs available")) {
    return {
      text: "6 out of 12 specialized research and computer laboratories are currently unoccupied and open for immediate reservation or student lab work.",
      copilotCard: {
        summary: "6 specialized labs available including AI Lab 4, Quantum Computing Lab, and VLSI Electronics Lab with full GPU node allocation ready.",
        priority: "low" as const,
        confidenceScore: 98.9,
        recommendations: [
          "Assign AI Lab 4 for elective project demonstration at 2:00 PM",
          "Enable Eco-Cooling mode on Quantum Computing Lab during idle window",
          "Notify Robotics Club of open slot in Automation Workshop 2",
        ],
        chart: {
          type: "bar" as const,
          title: "Laboratory Workstation Utilization (%)",
          xAxisKey: "lab",
          dataKey: "utilization",
          data: [
            { lab: "AI Lab 4", utilization: 0 },
            { lab: "Quantum Lab", utilization: 20 },
            { lab: "VLSI Lab", utilization: 15 },
            { lab: "Robotics Workshop", utilization: 0 },
            { lab: "Cybersecurity Lab", utilization: 85 },
            { lab: "Biotech Cleanroom", utilization: 92 },
          ],
        },
        table: {
          title: "Available Specialized Laboratories",
          headers: ["Laboratory Name", "Department", "Workstations", "GPU Clusters", "Status"],
          rows: [
            ["AI Lab 4", "Computer Science", "40 Workstations", "8x NVIDIA H100", "Vacant / Available"],
            ["Quantum Computing Lab", "Research Pavilion", "25 Workstations", "Quantum Simulator", "Vacant / Available"],
            ["VLSI Electronics Lab", "Electrical Eng", "30 Workstations", "FPGA Racks", "Vacant / Available"],
            ["Automation Workshop 2", "Mechanical Eng", "20 Workstations", "Robotic Arms", "Vacant / Available"],
          ],
          statusColumnIndex: 4,
        },
      },
    };
  }

  if (q.includes("underutilized") || q.includes("underutilized classrooms")) {
    return {
      text: "Historical sensor data shows 3 classrooms in the Arts & Humanities Block have averaged less than 25% occupancy over the past 14 days.",
      copilotCard: {
        summary: "Humanities Block Rooms 102, 104, and 108 average <25% occupancy during afternoon hours, presenting a major energy consolidation opportunity.",
        priority: "medium" as const,
        confidenceScore: 95.2,
        recommendations: [
          "Consolidate Friday afternoon lectures from 3 rooms into Main Hall A",
          "Adjust HVAC automated sensor profile to Eco Standby for Humanities Block",
          "Reassign Room 108 to PG Research Scholars group to improve utilization",
        ],
        chart: {
          type: "bar" as const,
          title: "Weekly Idle Hours by Classroom",
          xAxisKey: "room",
          dataKey: "idleHours",
          data: [
            { room: "Humanities Rm 102", idleHours: 32 },
            { room: "Humanities Rm 104", idleHours: 28 },
            { room: "Humanities Rm 108", idleHours: 35 },
            { room: "Science Hall S3", idleHours: 18 },
            { room: "Engineering Rm E1", idleHours: 12 },
          ],
        },
        table: {
          title: "Underutilized Classroom Telemetry",
          headers: ["Classroom", "Capacity", "Avg Occupancy", "Weekly Idle Hours", "Monthly Energy Wastage"],
          rows: [
            ["Humanities Room 108", "50 seats", "18%", "35 hrs", "$840 / mo"],
            ["Humanities Room 102", "60 seats", "22%", "32 hrs", "$760 / mo"],
            ["Humanities Room 104", "45 seats", "24%", "28 hrs", "$620 / mo"],
          ],
        },
      },
    };
  }

  if (q.includes("today's campus report") || q.includes("generate report") || q.includes("campus report")) {
    return {
      text: "Daily Executive Campus Summary Report #CR-2026-0731 has been synthesized with full institutional telemetry.",
      copilotCard: {
        summary: "Daily Executive Campus Report #CR-2026-0731 successfully compiled. Attendance is at 96.4%, Energy index is 94.2, and Security threat level is OPTIMAL.",
        priority: "medium" as const,
        confidenceScore: 99.9,
        recommendations: [
          "Share summary PDF with Chancellor Vance and Deans Council",
          "Archive today's attendance logs into NAAC audit vault",
          "Review energy conservation recommendation for Science Block B",
        ],
        codeBlock: {
          language: "json",
          filename: "campus_executive_summary_20260731.json",
          code: `{\n  "reportId": "CR-2026-0731",\n  "timestamp": "2026-07-31T10:45:00Z",\n  "activeStudentsOnCampus": 14892,\n  "overallAttendance": "96.4%",\n  "campusHealthScore": 94,\n  "activeSecurityAlerts": 3,\n  "hvacEnergyEfficiencyScore": 94.2,\n  "flaggedDepartment": "Mechanical Engineering (93.8%)",\n  "recommendationsCount": 5\n}`,
        },
        table: {
          title: "Daily Executive Metrics Overview",
          headers: ["Key Performance Indicator", "Current Value", "Target Baseline", "Variance", "Institutional Status"],
          rows: [
            ["Active Student Foot Traffic", "14,892", "14,500", "+2.7%", "Optimal"],
            ["Overall Attendance", "96.4%", "95.0%", "+1.4%", "Optimal"],
            ["Active Security Incident Level", "0 Critical Breach", "0 Critical", "0.0%", "Optimal"],
            ["HVAC Energy Efficiency", "94.2 Score", "90.0 Score", "+4.2%", "Optimal"],
            ["Library Peak Occupancy", "90%", "85%", "+5.0%", "Near Capacity"],
          ],
        },
      },
    };
  }

  if (q.includes("visitor statistics") || q.includes("visitors")) {
    return {
      text: "Campus Security Access system reports 184 registered visitors on campus today. 142 have completed their visits and checked out.",
      copilotCard: {
        summary: "184 registered visitors processed today. 42 visitors currently active on campus with temporary RFID guest badges.",
        priority: "medium" as const,
        confidenceScore: 97.4,
        recommendations: [
          "Auto-expire RFID badge #V-8902 at 6:00 PM for Main Admin guest",
          "Flag unregistered sedan (License #KA-03-EV-8812) parked in Zone 3",
          "Send visitor summary to Security Desk East Gate",
        ],
        chart: {
          type: "line" as const,
          title: "Hourly Visitor Check-Ins & Check-Outs",
          xAxisKey: "time",
          dataKey: "checkIns",
          data: [
            { time: "08:00 AM", checkIns: 24, checkOuts: 2 },
            { time: "09:00 AM", checkIns: 58, checkOuts: 12 },
            { time: "10:00 AM", checkIns: 62, checkOuts: 48 },
            { time: "11:00 AM", checkIns: 28, checkOuts: 50 },
            { time: "12:00 PM", checkIns: 12, checkOuts: 30 },
          ],
        },
        table: {
          title: "Active Visitors on Campus",
          headers: ["Visitor Name", "Purpose / Host", "Assigned Gate Badge", "Entry Time", "Badge Status"],
          rows: [
            ["Dr. Robert Langdon", "Guest Lecture (History)", "Badge #V-9012", "09:15 AM", "Active / Authorized"],
            ["Sarah Jenkins", "NIRF Accreditation Auditor", "Badge #V-9015", "09:30 AM", "Active / Escorted"],
            ["Vikramaditya Mehta", "Vendor Meeting (IT)", "Badge #V-9022", "10:05 AM", "Active / Authorized"],
            ["Elena Gilbert", "Parent Campus Tour", "Badge #V-9040", "10:20 AM", "Active / Authorized"],
          ],
        },
      },
    };
  }

  if (q.includes("consumes the most electricity") || q.includes("electricity") || q.includes("energy")) {
    return {
      text: "Science Block B currently consumes the highest electricity on campus at 48.6 kW, exceeding its baseline target by 22% due to heavy laboratory chiller loads.",
      copilotCard: {
        summary: "Science Block B is currently drawing 48.6 kW, exceeding baseline target by 22% due to high-load research chillers and cooling loops.",
        priority: "high" as const,
        confidenceScore: 98.2,
        recommendations: [
          "Pre-cool Labs during morning off-peak rates to save estimated $3,400/month",
          "Inspect HVAC compressor unit #3 on Science Block B roof",
          "Switch idle Physics Lab 2 equipment to Smart Standby",
        ],
        chart: {
          type: "bar" as const,
          title: "Real-time Power Draw by Campus Block (kW)",
          xAxisKey: "name",
          dataKey: "kw",
          data: [
            { name: "Science Block B", kw: 48.6, baseline: 38.0 },
            { name: "Engineering Block A", kw: 36.2, baseline: 35.0 },
            { name: "Main Admin", kw: 28.4, baseline: 26.0 },
            { name: "Central Library", kw: 22.1, baseline: 24.0 },
            { name: "Student Hostel C", kw: 19.8, baseline: 21.0 },
          ],
        },
        table: {
          title: "High Power Consumption Nodes",
          headers: ["Building Block", "Current Draw", "Baseline Target", "HVAC Load", "Efficiency Rating"],
          rows: [
            ["Science Block B", "48.6 kW", "38.0 kW", "84%", "Requires Audit"],
            ["Engineering Block A", "36.2 kW", "35.0 kW", "72%", "Optimal"],
            ["Main Admin", "28.4 kW", "26.0 kW", "60%", "Optimal"],
            ["Central Library", "22.1 kW", "24.0 kW", "48%", "Eco Saver"],
          ],
          statusColumnIndex: 4,
        },
      },
    };
  }

  // Fallback for general queries
  return {
    text: `I synthesized campus telemetry across 1,420 IoT sensors, attendance feeds, and security logs for: "${query}". All parameters are within normal institutional operating thresholds.`,
    copilotCard: {
      summary: `Decision Intelligence Synthesis completed for "${query}". Institutional metrics remain stable with 98.6% model confidence.`,
      priority: "low" as const,
      confidenceScore: 98.6,
      recommendations: [
        `Monitor sensor telemetry for continuous optimization regarding "${query}"`,
        "Export executive briefing PDF for administrative archives",
      ],
      table: {
        title: "Query Telemetry Context",
        headers: ["Parameter", "Live Value", "Baseline Target", "System Status"],
        rows: [
          ["Query Intent Match", "High Confidence", "100%", "Verified"],
          ["Campus Health Score", "94 / 100", "90 / 100", "Optimal"],
          ["Telemetry Nodes Active", "1,420 / 1,425", "1,400", "99.6% Online"],
        ],
      },
    },
  };
}
