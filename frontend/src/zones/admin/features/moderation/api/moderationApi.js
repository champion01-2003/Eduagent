
let reportedContent = [
  {
    id: "RPT-1001",
    title: "Java Programming Notes",
    type: "Learning Resource",
    category: "Copyright concern",
    reporter: "student01@eduagent.demo",
    reportedBy: "Student",
    description: "This resource may contain copyrighted material.",
    severity: "medium",
    status: "pending",
    submittedAt: "2026-11-04 09:30",
    owner: "Instructor A",
  },
  {
    id: "RPT-1002",
    title: "DSA Practice Discussion",
    type: "Discussion",
    category: "Inappropriate content",
    reporter: "student02@eduagent.demo",
    reportedBy: "Student",
    description: "The discussion contains inappropriate language.",
    severity: "high",
    status: "pending",
    submittedAt: "2026-11-04 08:15",
    owner: "Student 204",
  },
  {
    id: "RPT-1003",
    title: "Operating Systems Tutorial",
    type: "Course Lesson",
    category: "Incorrect information",
    reporter: "student03@eduagent.demo",
    reportedBy: "Student",
    description: "Some explanations appear technically inaccurate.",
    severity: "low",
    status: "under_review",
    submittedAt: "2026-11-03 16:40",
    owner: "Instructor B",
  },
  {
    id: "RPT-1004",
    title: "React Learning Guide",
    type: "Learning Resource",
    category: "Spam",
    reporter: "student04@eduagent.demo",
    reportedBy: "Student",
    description: "The resource contains repeated promotional links.",
    severity: "medium",
    status: "pending",
    submittedAt: "2026-11-03 12:20",
    owner: "Instructor C",
  },
  {
    id: "RPT-1005",
    title: "Database Assignment",
    type: "Assignment",
    category: "Other",
    reporter: "student05@eduagent.demo",
    reportedBy: "Student",
    description: "The assignment instructions are unclear.",
    severity: "low",
    status: "resolved",
    submittedAt: "2026-11-02 11:10",
    owner: "Instructor D",
  },
];

let userReports = [
  {
    id: "USR-2001",
    reportedUser: "student204@eduagent.demo",
    reportedBy: "student018@eduagent.demo",
    reason: "Harassment",
    description: "Repeated inappropriate messages in a discussion.",
    severity: "high",
    status: "pending",
    submittedAt: "2026-11-04 08:45",
  },
  {
    id: "USR-2002",
    reportedUser: "student312@eduagent.demo",
    reportedBy: "student045@eduagent.demo",
    reason: "Spam",
    description: "Repeated promotional posts in course discussions.",
    severity: "medium",
    status: "under_review",
    submittedAt: "2026-11-03 15:25",
  },
  {
    id: "USR-2003",
    reportedUser: "student128@eduagent.demo",
    reportedBy: "student090@eduagent.demo",
    reason: "Impersonation",
    description: "The profile may be impersonating another learner.",
    severity: "high",
    status: "resolved",
    submittedAt: "2026-11-02 10:10",
  },
];

let moderationHistory = [
  {
    id: "ACT-3001",
    target: "Database Assignment",
    targetType: "Content",
    action: "Approved",
    moderator: "Admin",
    reason: "Reviewed and found acceptable.",
    date: "2026-11-02 11:30",
  },
  {
    id: "ACT-3002",
    target: "Reported User",
    targetType: "User",
    action: "Warning Issued",
    moderator: "Admin",
    reason: "First reported policy violation.",
    date: "2026-11-01 14:20",
  },
];

const wait = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getReportedContent() {
  await wait();
  return reportedContent.map((item) => ({ ...item }));
}

export async function getUserReports() {
  await wait();
  return userReports.map((item) => ({ ...item }));
}

export async function getModerationHistory() {
  await wait();
  return moderationHistory.map((item) => ({ ...item }));
}

export async function getModerationStats() {
  await wait();

  const all = [...reportedContent, ...userReports];

  return {
    totalReports: all.length,
    pending: all.filter((item) => item.status === "pending").length,
    underReview: all.filter((item) => item.status === "under_review").length,
    resolved: all.filter((item) => item.status === "resolved").length,
  };
}

export async function updateContentReport(id, status, reason = "") {
  await wait();

  const item = reportedContent.find((report) => report.id === id);
  if (!item) throw new Error("Content report not found");

  item.status = status;

  moderationHistory.unshift({
    id: `ACT-${Date.now()}`,
    target: item.title,
    targetType: "Content",
    action: status === "approved" ? "Approved" : status === "rejected" ? "Rejected" : "Under Review",
    moderator: "Admin",
    reason: reason || "Status updated by administrator.",
    date: new Date().toLocaleString(),
  });

  return { ...item };
}

export async function updateUserReport(id, status, reason = "") {
  await wait();

  const item = userReports.find((report) => report.id === id);
  if (!item) throw new Error("User report not found");

  item.status = status;

  moderationHistory.unshift({
    id: `ACT-${Date.now()}`,
    target: item.reportedUser,
    targetType: "User",
    action: status === "resolved" ? "Report Resolved" : "Under Review",
    moderator: "Admin",
    reason: reason || "Report status updated by administrator.",
    date: new Date().toLocaleString(),
  });

  return { ...item };
}
