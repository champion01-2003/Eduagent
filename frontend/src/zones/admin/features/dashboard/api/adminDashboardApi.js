
const dashboardStats = [
  {
    id: 1,
    title: "Total Students",
    value: "12,840",
    change: "+12.8%",
    trend: "up",
    description: "Compared to last month",
    icon: "users",
  },
  {
    id: 2,
    title: "Active Courses",
    value: "186",
    change: "+8.4%",
    trend: "up",
    description: "Compared to last month",
    icon: "book",
  },
  {
    id: 3,
    title: "Learning Sessions",
    value: "48,290",
    change: "+18.2%",
    trend: "up",
    description: "Compared to last month",
    icon: "activity",
  },
  {
    id: 4,
    title: "AI Requests",
    value: "96,420",
    change: "-3.2%",
    trend: "down",
    description: "Compared to last month",
    icon: "brain",
  },
];

const recentActivities = [
  {
    id: 1,
    user: "Aarav Sharma",
    initials: "AS",
    action: "enrolled in",
    target: "Advanced Java Programming",
    time: "2 minutes ago",
    type: "enrollment",
    color: "blue",
  },
  {
    id: 2,
    user: "Priya Verma",
    initials: "PV",
    action: "completed",
    target: "React Development Roadmap",
    time: "15 minutes ago",
    type: "completion",
    color: "green",
  },
  {
    id: 3,
    user: "Rahul Singh",
    initials: "RS",
    action: "submitted",
    target: "DSA Assignment #04",
    time: "32 minutes ago",
    type: "submission",
    color: "amber",
  },
  {
    id: 4,
    user: "Ananya Gupta",
    initials: "AG",
    action: "registered on",
    target: "EduAgent",
    time: "1 hour ago",
    type: "registration",
    color: "purple",
  },
  {
    id: 5,
    user: "Karan Mehta",
    initials: "KM",
    action: "started",
    target: "Machine Learning Fundamentals",
    time: "2 hours ago",
    type: "enrollment",
    color: "blue",
  },
];

const weeklyEngagement = [
  { day: "Mon", students: 1200, sessions: 840 },
  { day: "Tue", students: 1450, sessions: 1020 },
  { day: "Wed", students: 1320, sessions: 940 },
  { day: "Thu", students: 1680, sessions: 1190 },
  { day: "Fri", students: 1540, sessions: 1100 },
  { day: "Sat", students: 1920, sessions: 1420 },
  { day: "Sun", students: 1760, sessions: 1280 },
];

const courseDistribution = [
  { name: "Programming", value: 38 },
  { name: "Data Science", value: 24 },
  { name: "Web Development", value: 21 },
  { name: "AI & ML", value: 17 },
];

const systemServices = [
  {
    id: 1,
    name: "Frontend Application",
    status: "Operational",
    uptime: "99.9%",
    latency: "120 ms",
  },
  {
    id: 2,
    name: "Authentication Service",
    status: "Operational",
    uptime: "99.8%",
    latency: "86 ms",
  },
  {
    id: 3,
    name: "Learning Content Service",
    status: "Operational",
    uptime: "99.7%",
    latency: "145 ms",
  },
  {
    id: 4,
    name: "AI Agent Service",
    status: "Degraded",
    uptime: "98.2%",
    latency: "680 ms",
  },
];

export async function getDashboardStats() {
  return dashboardStats;
}

export async function getRecentActivities() {
  return recentActivities;
}

export async function getWeeklyEngagement() {
  return weeklyEngagement;
}

export async function getCourseDistribution() {
  return courseDistribution;
}

export async function getSystemServices() {
  return systemServices;
}
