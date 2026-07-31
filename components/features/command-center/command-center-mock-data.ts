export interface BuildingData {
  id: string;
  name: string;
  code: string;
  type: "academic" | "facility" | "residential" | "admin" | "sports";
  occupancy: number;
  capacity: number;
  healthStatus: "optimal" | "warning" | "critical";
  alertsCount: number;
  energyKw: number;
  energyStatus: "optimal" | "high_draw" | "eco_saver";
  securityStatus: "online" | "breach_warning" | "patrol_requested";
  aiScore: number;
  locationLabel: string;
  activeClassesCount: number;
  activeSensorsCount: number;
  temperature: number;
  co2Ppm: number;
  coordinates: { x: number; y: number }; // Percentage coordinates on interactive map grid
  description: string;
}

export const campusBuildings: BuildingData[] = [
  {
    id: "bldg-1",
    name: "Academic Block A",
    code: "BLOCK-A",
    type: "academic",
    occupancy: 2840,
    capacity: 3200,
    healthStatus: "optimal",
    alertsCount: 0,
    energyKw: 36.2,
    energyStatus: "optimal",
    securityStatus: "online",
    aiScore: 96,
    locationLabel: "North Quadrangle",
    activeClassesCount: 24,
    activeSensorsCount: 140,
    temperature: 21.8,
    co2Ppm: 680,
    coordinates: { x: 22, y: 28 },
    description: "Primary undergraduate engineering & lecture halls. Equipped with 4K AI facial verification cameras.",
  },
  {
    id: "bldg-2",
    name: "Academic Block B",
    code: "BLOCK-B",
    type: "academic",
    occupancy: 2150,
    capacity: 3000,
    healthStatus: "warning",
    alertsCount: 1,
    energyKw: 48.6,
    energyStatus: "high_draw",
    securityStatus: "online",
    aiScore: 88,
    locationLabel: "East Academic Wing",
    activeClassesCount: 18,
    activeSensorsCount: 125,
    temperature: 24.5,
    co2Ppm: 1240,
    coordinates: { x: 45, y: 24 },
    description: "Houses Computer Science & Mechanical Engineering departments. High chiller energy draw flagged.",
  },
  {
    id: "bldg-3",
    name: "Central Library",
    code: "LIB-MAIN",
    type: "facility",
    occupancy: 1350,
    capacity: 1500,
    healthStatus: "warning",
    alertsCount: 0,
    energyKw: 22.1,
    energyStatus: "eco_saver",
    securityStatus: "online",
    aiScore: 92,
    locationLabel: "Central Campus Plaza",
    activeClassesCount: 4,
    activeSensorsCount: 95,
    temperature: 20.5,
    co2Ppm: 810,
    coordinates: { x: 38, y: 52 },
    description: "Multi-tier digital repository & study suites. Reached 90% peak capacity during midterms.",
  },
  {
    id: "bldg-4",
    name: "Hostel Complex",
    code: "HSTL-BLC",
    type: "residential",
    occupancy: 3400,
    capacity: 4000,
    healthStatus: "optimal",
    alertsCount: 1,
    energyKw: 19.8,
    energyStatus: "eco_saver",
    securityStatus: "patrol_requested",
    aiScore: 94,
    locationLabel: "South Resident Zone",
    activeClassesCount: 0,
    activeSensorsCount: 210,
    temperature: 22.1,
    co2Ppm: 540,
    coordinates: { x: 75, y: 72 },
    description: "Student residential dormitories A, B & C. Recommended security patrol near Sector 4 gate.",
  },
  {
    id: "bldg-5",
    name: "Parking Area 1 & 2",
    code: "PRK-DECK",
    type: "facility",
    occupancy: 1180,
    capacity: 1250,
    healthStatus: "warning",
    alertsCount: 0,
    energyKw: 8.4,
    energyStatus: "eco_saver",
    securityStatus: "online",
    aiScore: 90,
    locationLabel: "West Gate Perimeter",
    activeClassesCount: 0,
    activeSensorsCount: 48,
    temperature: 26.0,
    co2Ppm: 420,
    coordinates: { x: 12, y: 65 },
    description: "Automated RFID & License Plate Recognition parking decks. Currently at 94% occupancy.",
  },
  {
    id: "bldg-6",
    name: "Grand Auditorium",
    code: "AUD-MAIN",
    type: "facility",
    occupancy: 380,
    capacity: 2000,
    healthStatus: "optimal",
    alertsCount: 0,
    energyKw: 18.4,
    energyStatus: "optimal",
    securityStatus: "online",
    aiScore: 97,
    locationLabel: "Admin Plaza North",
    activeClassesCount: 2,
    activeSensorsCount: 80,
    temperature: 21.0,
    co2Ppm: 490,
    coordinates: { x: 62, y: 35 },
    description: "2000-seat multi-purpose hall for university convocations, keynotes, and cultural events.",
  },
  {
    id: "bldg-7",
    name: "Research Laboratories",
    code: "LAB-RSCH",
    type: "academic",
    occupancy: 640,
    capacity: 1000,
    healthStatus: "optimal",
    alertsCount: 0,
    energyKw: 29.5,
    energyStatus: "optimal",
    securityStatus: "online",
    aiScore: 95,
    locationLabel: "Science Pavilion",
    activeClassesCount: 12,
    activeSensorsCount: 160,
    temperature: 18.5,
    co2Ppm: 510,
    coordinates: { x: 58, y: 60 },
    description: "Houses Quantum Computing, AI Lab 4, Biotech Cleanroom, and VLSI Microelectronics.",
  },
  {
    id: "bldg-8",
    name: "Sports Complex",
    code: "SPRT-ARENA",
    type: "sports",
    occupancy: 420,
    capacity: 1500,
    healthStatus: "optimal",
    alertsCount: 0,
    energyKw: 14.2,
    energyStatus: "eco_saver",
    securityStatus: "online",
    aiScore: 98,
    locationLabel: "East Recreation Park",
    activeClassesCount: 1,
    activeSensorsCount: 65,
    temperature: 22.8,
    co2Ppm: 460,
    coordinates: { x: 82, y: 32 },
    description: "Indoor Olympic pool, basketball arenas, gymnasium, and outdoor synthetic track fields.",
  },
  {
    id: "bldg-9",
    name: "Admin Block",
    code: "ADM-HQ",
    type: "admin",
    occupancy: 210,
    capacity: 350,
    healthStatus: "optimal",
    alertsCount: 0,
    energyKw: 12.8,
    energyStatus: "optimal",
    securityStatus: "online",
    aiScore: 99,
    locationLabel: "Central Campus Gateway",
    activeClassesCount: 0,
    activeSensorsCount: 90,
    temperature: 21.2,
    co2Ppm: 580,
    coordinates: { x: 30, y: 44 },
    description: "Office of Chancellor Vance, Vice Chancellors, Registrar, Financial Controller, and Campus IT.",
  },
];

export interface LiveActivityItem {
  id: string;
  time: string;
  event: string;
  building: string;
  category: "academic" | "attendance" | "security" | "visitor" | "facility";
  severity?: "normal" | "warning" | "critical";
}

export const liveActivityFeed: LiveActivityItem[] = [
  { id: "act-1", time: "09:02", event: "Class started: CS-701 Neural Networks", building: "Academic Block A", category: "academic", severity: "normal" },
  { id: "act-2", time: "09:05", event: "Attendance completed: 98.2% verified present", building: "Academic Block A", category: "attendance", severity: "normal" },
  { id: "act-3", time: "09:12", event: "Visitor entered: Dr. Robert Langdon (Badge #V-9012)", building: "Admin Block", category: "visitor", severity: "normal" },
  { id: "act-4", time: "09:18", event: "Lab occupied: AI Research Lab 4 (35 Workstations)", building: "Research Laboratories", category: "facility", severity: "normal" },
  { id: "act-5", time: "09:24", event: "Emergency drill started: Science Block B HVAC test", building: "Academic Block B", category: "security", severity: "warning" },
  { id: "act-6", time: "09:40", event: "Maintenance completed: Hall B201 CO2 vent filter", building: "Academic Block B", category: "facility", severity: "normal" },
  { id: "act-7", time: "09:55", event: "Library peak warning: Floor 2 occupancy reached 90%", building: "Central Library", category: "facility", severity: "warning" },
  { id: "act-8", time: "10:14", event: "Automated RFID proxy check flagged: 2 signals", building: "Academic Block A", category: "security", severity: "warning" },
];

export interface CommandRecommendation {
  id: string;
  title: string;
  description: string;
  priority: "critical" | "high" | "medium" | "low";
  impact: string;
  confidence: number;
  actionText: string;
}

export const commandRecommendations: CommandRecommendation[] = [
  {
    id: "cmd-rec-1",
    title: "Move CSE 3A to Block B",
    description: "Lecture Hall 201 CO2 levels are 1,240 ppm. Moving session to Room 402 optimizes air quality.",
    priority: "high",
    impact: "+35% Air Quality",
    confidence: 98,
    actionText: "Execute Re-allocation",
  },
  {
    id: "cmd-rec-2",
    title: "Building C has very low utilization",
    description: "Humanities Block Rooms 102 & 104 average <25% occupancy. Consolidate into Main Hall A.",
    priority: "medium",
    impact: "-18% Energy Draw",
    confidence: 94,
    actionText: "Consolidate Schedule",
  },
  {
    id: "cmd-rec-3",
    title: "Parking Area 1 is nearly full",
    description: "Capacity reached 94%. Redirect incoming faculty vehicles to Underground Parking Deck B.",
    priority: "medium",
    impact: "-80% Traffic Delay",
    confidence: 99,
    actionText: "Activate VMS Signage",
  },
  {
    id: "cmd-rec-4",
    title: "Schedule maintenance for Lab 4",
    description: "HVAC cooling compressor #2 efficiency dropped by 14% over 48 hours. Service required.",
    priority: "high",
    impact: "$1,200 Repair Saved",
    confidence: 92,
    actionText: "Issue Work Order",
  },
  {
    id: "cmd-rec-5",
    title: "Security patrol recommended near Hostel",
    description: "AI camera detected unusual foot traffic pattern near South Gate Sector 4 perimeter.",
    priority: "critical",
    impact: "+100% Perimeter Cover",
    confidence: 96,
    actionText: "Dispatch Patrol Unit #2",
  },
];

export const predictiveInsightsData = {
  tomorrowAttendance: { value: "97.1%", change: "+0.7%", confidence: 96 },
  expectedParkingDemand: { value: "92% Peak at 10:30 AM", status: "Heavy Ingress", confidence: 98 },
  expectedEnergyUsage: { value: "142 kW (Off-Peak Eco)", savings: "$4,200/mo potential", confidence: 95 },
  classroomDemand: { value: "38 of 42 Rooms Active", peakTime: "11:00 AM - 02:00 PM", confidence: 97 },
  libraryRushHours: { value: "01:30 PM - 05:00 PM", peakCapacity: "94% expected", confidence: 93 },
  labOccupancy: { value: "85% Peak Utilization", topLab: "AI & Quantum Labs", confidence: 99 },
};
