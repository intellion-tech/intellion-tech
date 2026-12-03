// Intellion Tech — Central Structured Data Repository
// Multi-page architecture content model: concise, engineering-focused, zero fluff.

export interface ValuePillar {
  id: string;
  title: string;
  description: string;
  metric: string;
}

export interface ProgramItem {
  id: string;
  title: string;
  gradeBand: string;
  duration: string;
  summary: string;
  syllabus: [string, string, string];
  tools: [string, string, string];
}

export interface ImplementationStage {
  step: string;
  title: string;
  subtitle: string;
  grades: string;
  description: string;
}

export interface HardwareItem {
  id: string;
  name: string;
  category: "Microcontrollers" | "Sensors" | "AI & Vision" | "Electronics";
  spec: string;
}

export interface PartnerItem {
  id: string;
  name: string;
  role: string;
  url: string;
  displayUrl: string;
  logo: string;
}

export interface LeadershipMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  initials: string;
}

export interface GovernanceMember {
  name: string;
}

export interface FeaturedPartner {
  id: string;
  name: string;
  label: string;
  logo: string;
}

export interface NavigationRoute {
  label: string;
  href: string;
}

// 1. Multi-Page Navigation Routes
export const NAVIGATION_ROUTES: NavigationRoute[] = [
  { label: "Home", href: "/" },
  { label: "Programs", href: "/programs" },
  { label: "How It Works", href: "/methodology" },
  { label: "Lab Equipment", href: "/lab-hardware" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
];

export const CTA_ROUTE: NavigationRoute = {
  label: "Partner With Us",
  href: "/partner",
};

// 2. Three Core Value Pillars
export const VALUE_PILLARS: ValuePillar[] = [
  {
    id: "zero-burden",
    title: "Zero Teacher Burden",
    description: "We provide certified engineers, lesson plans, and full lab operations.",
    metric: "100% Managed",
  },
  {
    id: "real-hardware",
    title: "Real Engineering Hardware",
    description: "Students build with industrial microcontrollers, physical sensors, and working circuits.",
    metric: "Zero Plastic Toys",
  },
  {
    id: "timetable-fit",
    title: "40-Minute Timetable Fit",
    description: "Modular lessons slot directly into standard school periods and terms.",
    metric: "Turnkey Fit",
  },
];

// 3. Four Flagship AI & Robotics Programs (Grades 4–12)
export const FLAGSHIP_PROGRAMS: ProgramItem[] = [
  {
    id: "autonomous-robotics-ai",
    title: "Autonomous Robotics & AI",
    gradeBand: "Grades 4–6",
    duration: "12 Weeks",
    summary: "Build working circuits, autonomous rovers, and sensor-driven robotic systems.",
    syllabus: [
      "Circuit wiring & breadboard electrical basics",
      "Ultrasonic distance mapping and motor control",
      "Autonomous obstacle avoidance algorithms",
    ],
    tools: ["Arduino Uno R3", "Ultrasonic Sensors", "mBlock & C++"],
  },
  {
    id: "autonomous-systems-edge",
    title: "Autonomous Systems & Edge AI",
    gradeBand: "Grades 7–9",
    duration: "14 Weeks",
    summary: "Program microcontrollers with embedded logic for smart environmental automation.",
    syllabus: [
      "Dual motor drivers and PWM speed modulation",
      "Wireless telemetry and remote system logging",
      "Automated sensor alarms and perimeter security",
    ],
    tools: ["ESP32 Wi-Fi/BLE", "L298N Motor Drivers", "MicroPython"],
  },
  {
    id: "applied-ai-computer-vision",
    title: "Applied AI & Computer Vision",
    gradeBand: "Grades 10–12",
    duration: "12 Weeks",
    summary: "Train edge computer vision models for real-time tracking and detection.",
    syllabus: [
      "Real-time camera feeds and frame processing",
      "Facial contouring and gesture tracking models",
      "Deploying vision models on edge compute hardware",
    ],
    tools: ["OpenCV 4.x", "Python 3.11", "HD Camera Modules"],
  },
  {
    id: "turnkey-campus-lab",
    title: "Turnkey Campus AI & Robotics Lab",
    gradeBand: "Grades 4–12",
    duration: "Full Academic Year",
    summary: "Complete on-campus lab infrastructure, hardware equipment, and dedicated engineering instructors.",
    syllabus: [
      "School-wide progressive multi-grade curriculum",
      "Term project engineering and exhibitions",
      "Inter-school robotics league and capstone builds",
    ],
    tools: ["Custom Lab Benches", "Component Storage Kits", "Academic Portal"],
  },
];

// 4. Three Implementation Stages
export const IMPLEMENTATION_STAGES: ImplementationStage[] = [
  {
    step: "01",
    title: "Foundations & Logic",
    subtitle: "Computational Thinking & Circuits",
    grades: "Grades 4–6",
    description: "Master breadboards, electrical logic gates, and foundational block programming algorithms.",
  },
  {
    step: "02",
    title: "Hardware Prototyping",
    subtitle: "Embedded C++ & Actuators",
    grades: "Grades 7–9",
    description: "Wire real sensors, calibrate motor drivers, and write embedded C++ code.",
  },
  {
    step: "03",
    title: "Capstone Engineering",
    subtitle: "Computer Vision & Autonomous Rovers",
    grades: "Grades 10–12",
    description: "Deploy computer vision models on autonomous rovers for real-world tasks.",
  },
];

// 5. Twelve Hardware & Vision Lab Items
export const HARDWARE_LAB_ITEMS: HardwareItem[] = [
  {
    id: "arduino-uno",
    name: "Arduino Uno R3",
    category: "Microcontrollers",
    spec: "ATmega328P microcontroller with 14 digital I/O pins and PWM.",
  },
  {
    id: "esp32",
    name: "ESP32 Dual-Core",
    category: "Microcontrollers",
    spec: "240MHz Wi-Fi and Bluetooth SoC for wireless IoT automation.",
  },
  {
    id: "opencv",
    name: "OpenCV 4.x",
    category: "AI & Vision",
    spec: "Real-time computer vision library for edge tracking and detection.",
  },
  {
    id: "micropython",
    name: "MicroPython Runtime",
    category: "AI & Vision",
    spec: "Lean Python 3 implementation optimized to execute on microcontrollers.",
  },
  {
    id: "ultrasonic",
    name: "HC-SR04 Ultrasonic",
    category: "Sensors",
    spec: "Precision sonar distance measuring sensor from 2cm to 400cm.",
  },
  {
    id: "l298n",
    name: "L298N Dual H-Bridge",
    category: "Electronics",
    spec: "High-power motor driver module for dual DC motors and steppers.",
  },
  {
    id: "camera-module",
    name: "OV7670 Camera Module",
    category: "AI & Vision",
    spec: "Compact CMOS image sensor supporting VGA 640x480 video capture.",
  },
  {
    id: "servo-sg90",
    name: "SG90 Micro Servos",
    category: "Electronics",
    spec: "9g precision positional actuator with 180-degree rotation range.",
  },
  {
    id: "breadboard",
    name: "Solderless Breadboards",
    category: "Electronics",
    spec: "830-tie point modular prototyping platforms for safe hardware experimentation.",
  },
  {
    id: "ir-tracker",
    name: "TCRT5000 IR Trackers",
    category: "Sensors",
    spec: "Infrared reflective optical sensors for line-following autonomous rovers.",
  },
  {
    id: "arduino-ide",
    name: "Arduino IDE 2.x",
    category: "Electronics",
    spec: "Text-based embedded development environment with live serial plotter.",
  },
  {
    id: "lcd-display",
    name: "16x2 I2C LCD Display",
    category: "Electronics",
    spec: "Alphanumeric display module communicating over 2-wire serial protocol.",
  },
];

// 6. Strategic Partners
export const STRATEGIC_PARTNERS: PartnerItem[] = [
  {
    id: "ec-services",
    name: "EC Services Private Ltd.",
    role: "Official Corporate Sponsor",
    url: "https://www.ecservices.pk/",
    displayUrl: "www.ecservices.pk",
    logo: "/sponsors/ec-services.png",
  },
  {
    id: "pie-technologies",
    name: "Pie Technologies",
    role: "Official Technology Sponsor",
    url: "https://www.pie-technologies.com/",
    displayUrl: "www.pie-technologies.com",
    logo: "/sponsors/pie-technologies.png",
  },
];

// 7. About Us: Mission, Core Leadership, Advisor & Legal Team
export const ABOUT_MISSION =
  "Intellion Tech brings physical, hands-on AI, robotics, Arduino, and computer vision lab experiences directly to schools and institutions. We equip campuses with industrial microcontrollers, structured curricula, and engineering mentorship so students build working hardware systems inside standard school timetables.";

export const LEADERSHIP_TEAM: LeadershipMember[] = [
  {
    id: "muhammad-abdullah",
    name: "Muhammad Abdullah",
    role: "CEO & Founder",
    bio: "Leads institutional partnerships, academic strategy, and turnkey school lab expansion.",
    image: "/images/team/abdullah.jpg",
    initials: "MA",
  },
  {
    id: "muhammad-tayyab",
    name: "Muhammad Tayyab",
    role: "Director & Co-Founder",
    bio: "Directs hardware lab engineering, embedded curricula, and campus technical operations.",
    image: "/images/team/tayyab.jpg",
    initials: "MT",
  },
];

export const ADVISOR_TEAM: GovernanceMember[] = [
  { name: "Adv. Bilal Gondal" },
];

export const LEGAL_TEAM: GovernanceMember[] = [
  { name: "Adv. Huzaifa" },
  { name: "Adv. Zain Gondal" },
];

// 8. Featured Partner Strip (Homepage)
export const FEATURED_PARTNER: FeaturedPartner = {
  id: "allied-schools",
  name: "Allied Schools",
  label: "Official Training Partner",
  logo: "/images/partners/allied-schools.png",
};

// 9. Canonical Site URL for Metadata, Sitemap & Robots
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://intelliontech.com")
).replace(/\/+$/, "");

