
const usageSummary = {
  totalRequests: 18420,
  totalTokens: 2846000,
  averageTokensPerRequest: 154.5,
  successfulRequests: 17982,
  failedRequests: 438,
  averageLatency: 1.84,
  successRate: 97.6,
};

const tokenUsage = [
  { day: "Mon", input: 82000, output: 54000 },
  { day: "Tue", input: 96000, output: 63000 },
  { day: "Wed", input: 88000, output: 59000 },
  { day: "Thu", input: 112000, output: 76000 },
  { day: "Fri", input: 124000, output: 81000 },
  { day: "Sat", input: 138000, output: 92000 },
  { day: "Sun", input: 116000, output: 78000 },
];

const latency = [
  { day: "Mon", tutor: 1.2, roadmap: 1.8, quiz: 1.4 },
  { day: "Tue", tutor: 1.4, roadmap: 2.1, quiz: 1.5 },
  { day: "Wed", tutor: 1.3, roadmap: 1.9, quiz: 1.6 },
  { day: "Thu", tutor: 1.6, roadmap: 2.4, quiz: 1.8 },
  { day: "Fri", tutor: 1.5, roadmap: 2.2, quiz: 1.7 },
  { day: "Sat", tutor: 1.8, roadmap: 2.6, quiz: 2.0 },
  { day: "Sun", tutor: 1.4, roadmap: 2.0, quiz: 1.6 },
];

const traces = [
  {
    id: "TRC-1001",
    agent: "Learning Path Agent",
    user: "student01@eduagent.demo",
    task: "Generate a Java learning roadmap",
    status: "success",
    duration: 2.4,
    tokens: 1850,
    time: "2026-11-04 09:42:18",
    steps: [
      { name: "Request received", status: "completed", duration: "12 ms", detail: "Roadmap request validated." },
      { name: "Profile analysis", status: "completed", duration: "180 ms", detail: "Skill level and learning goals analyzed." },
      { name: "Curriculum planning", status: "completed", duration: "920 ms", detail: "Learning modules and dependencies prepared." },
      { name: "Roadmap generation", status: "completed", duration: "1.1 s", detail: "Structured roadmap generated." },
      { name: "Response returned", status: "completed", duration: "188 ms", detail: "Result prepared for the frontend." },
    ],
  },
  {
    id: "TRC-1002",
    agent: "AI Tutor Agent",
    user: "student02@eduagent.demo",
    task: "Explain Java inheritance",
    status: "success",
    duration: 1.6,
    tokens: 940,
    time: "2026-11-04 09:38:04",
    steps: [
      { name: "Request received", status: "completed", duration: "10 ms", detail: "Tutor question received." },
      { name: "Context retrieval", status: "completed", duration: "340 ms", detail: "Relevant learning context retrieved." },
      { name: "Answer generation", status: "completed", duration: "1.0 s", detail: "Explanation and example generated." },
      { name: "Response returned", status: "completed", duration: "250 ms", detail: "Answer delivered." },
    ],
  },
  {
    id: "TRC-1003",
    agent: "Quiz Generation Agent",
    user: "student03@eduagent.demo",
    task: "Create a DSA practice quiz",
    status: "failed",
    duration: 5.8,
    tokens: 0,
    time: "2026-11-04 09:31:40",
    steps: [
      { name: "Request received", status: "completed", duration: "15 ms", detail: "Quiz request validated." },
      { name: "Topic analysis", status: "completed", duration: "420 ms", detail: "DSA topic identified." },
      { name: "Question generation", status: "failed", duration: "5.3 s", detail: "Mock provider timeout." },
    ],
  },
  {
    id: "TRC-1004",
    agent: "Assessment Evaluation Agent",
    user: "student04@eduagent.demo",
    task: "Evaluate assignment submission",
    status: "running",
    duration: 0.9,
    tokens: 320,
    time: "2026-11-04 09:45:12",
    steps: [
      { name: "Request received", status: "completed", duration: "14 ms", detail: "Submission received." },
      { name: "Submission analysis", status: "running", duration: "890 ms", detail: "Evaluating submitted answer." },
      { name: "Feedback generation", status: "pending", duration: "—", detail: "Waiting for evaluation." },
    ],
  },
];

const errors = [
  {
    id: "ERR-501",
    agent: "Quiz Generation Agent",
    type: "Provider Timeout",
    message: "The AI provider did not respond within the configured time.",
    severity: "high",
    status: "open",
    time: "2026-11-04 09:31:45",
    traceId: "TRC-1003",
  },
  {
    id: "ERR-502",
    agent: "Learning Path Agent",
    type: "Validation Error",
    message: "Required learning goal was missing from the request.",
    severity: "medium",
    status: "resolved",
    time: "2026-11-03 16:24:10",
    traceId: "TRC-0994",
  },
  {
    id: "ERR-503",
    agent: "AI Tutor Agent",
    type: "Rate Limit",
    message: "The configured provider rate limit was reached.",
    severity: "high",
    status: "open",
    time: "2026-11-03 14:12:32",
    traceId: "TRC-0988",
  },
  {
    id: "ERR-504",
    agent: "Assessment Evaluation Agent",
    type: "Invalid Response",
    message: "The generated evaluation did not match the expected structure.",
    severity: "low",
    status: "resolved",
    time: "2026-11-02 11:08:19",
    traceId: "TRC-0972",
  },
];

const wait = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getAIUsageSummary() {
  await wait();
  return { ...usageSummary };
}

export async function getTokenUsage() {
  await wait();
  return tokenUsage.map((item) => ({ ...item }));
}

export async function getLatencyData() {
  await wait();
  return latency.map((item) => ({ ...item }));
}

export async function getAgentTraces() {
  await wait();
  return traces.map((trace) => ({
    ...trace,
    steps: trace.steps.map((step) => ({ ...step })),
  }));
}

export async function getErrorLogs() {
  await wait();
  return errors.map((error) => ({ ...error }));
}

export async function updateErrorStatus(id, status) {
  await wait();
  const error = errors.find((item) => item.id === id);

  if (!error) throw new Error("Error log not found");

  error.status = status;
  return { ...error };
}
