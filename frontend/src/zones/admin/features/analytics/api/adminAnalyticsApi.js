
const overview = {
  totalLearners: 2480,
  activeLearners: 1846,
  averageCompletion: 72.8,
  averageStudyHours: 8.4,
  learnerGrowth: 12.6,
  engagementGrowth: 8.2,
};

const engagement = [
  { day: "Mon", active: 420, sessions: 610 },
  { day: "Tue", active: 510, sessions: 720 },
  { day: "Wed", active: 480, sessions: 690 },
  { day: "Thu", active: 620, sessions: 850 },
  { day: "Fri", active: 570, sessions: 790 },
  { day: "Sat", active: 740, sessions: 980 },
  { day: "Sun", active: 680, sessions: 910 },
];

const completion = [
  { course: "Java Programming", enrolled: 520, completed: 390, rate: 75 },
  { course: "Data Structures", enrolled: 460, completed: 299, rate: 65 },
  { course: "React Development", enrolled: 380, completed: 304, rate: 80 },
  { course: "DBMS", enrolled: 340, completed: 238, rate: 70 },
  { course: "Operating Systems", enrolled: 280, completed: 168, rate: 60 },
];

const cohorts = [
  { id: "C001", name: "B.Tech CSE - 2026", learners: 420, active: 368, completion: 82, avgScore: 86 },
  { id: "C002", name: "B.Tech IT - 2026", learners: 350, active: 294, completion: 76, avgScore: 81 },
  { id: "C003", name: "B.Tech ECE - 2026", learners: 310, active: 248, completion: 69, avgScore: 78 },
  { id: "C004", name: "BCA - 2026", learners: 280, active: 224, completion: 73, avgScore: 80 },
  { id: "C005", name: "MCA - 2026", learners: 240, active: 210, completion: 88, avgScore: 91 },
];

const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getAnalyticsOverview() {
  await delay();
  return { ...overview };
}

export async function getEngagementData(period = "week") {
  await delay();

  if (period === "month") {
    return [
      { day: "Week 1", active: 1180, sessions: 1620 },
      { day: "Week 2", active: 1320, sessions: 1810 },
      { day: "Week 3", active: 1460, sessions: 2050 },
      { day: "Week 4", active: 1846, sessions: 2480 },
    ];
  }

  if (period === "year") {
    return [
      { day: "Jan", active: 850, sessions: 1100 },
      { day: "Feb", active: 920, sessions: 1240 },
      { day: "Mar", active: 1080, sessions: 1450 },
      { day: "Apr", active: 1160, sessions: 1580 },
      { day: "May", active: 1320, sessions: 1740 },
      { day: "Jun", active: 1480, sessions: 1960 },
      { day: "Jul", active: 1580, sessions: 2140 },
      { day: "Aug", active: 1690, sessions: 2260 },
      { day: "Sep", active: 1760, sessions: 2390 },
      { day: "Oct", active: 1846, sessions: 2480 },
      { day: "Nov", active: 1900, sessions: 2590 },
      { day: "Dec", active: 2050, sessions: 2810 },
    ];
  }

  return [...engagement];
}

export async function getCourseCompletion() {
  await delay();
  return completion.map((item) => ({ ...item }));
}

export async function getCohortPerformance() {
  await delay();
  return cohorts.map((item) => ({ ...item }));
}

export async function getEngagementReport(period = "week") {
  await delay();
  const trend = await getEngagementData(period);

  return {
    period,
    generatedAt: new Date().toISOString(),
    overview: { ...overview },
    engagement: trend,
    courses: completion.map((item) => ({ ...item })),
    cohorts: cohorts.map((item) => ({ ...item })),
  };
}
