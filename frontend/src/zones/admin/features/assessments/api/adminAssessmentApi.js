
const questions = [
  {
    id: "Q001",
    title: "Which keyword is used to inherit a class in Java?",
    type: "mcq",
    subject: "Java",
    topic: "OOP",
    difficulty: "easy",
    marks: 2,
    options: ["implements", "extends", "inherits", "super"],
    answer: 1,
    explanation: "The extends keyword is used for class inheritance in Java.",
    status: "published",
  },
  {
    id: "Q002",
    title: "What is the time complexity of binary search?",
    type: "mcq",
    subject: "DSA",
    topic: "Searching",
    difficulty: "medium",
    marks: 3,
    options: ["O(n)", "O(n log n)", "O(log n)", "O(1)"],
    answer: 2,
    explanation: "Binary search halves the search space in each iteration.",
    status: "published",
  },
  {
    id: "Q003",
    title: "Explain the difference between process and thread.",
    type: "short",
    subject: "Operating Systems",
    topic: "Process Management",
    difficulty: "medium",
    marks: 5,
    options: [],
    answer: "",
    explanation: "",
    status: "draft",
  },
  {
    id: "Q004",
    title: "Which protocol is used for secure web communication?",
    type: "mcq",
    subject: "Networking",
    topic: "Protocols",
    difficulty: "easy",
    marks: 2,
    options: ["HTTP", "FTP", "HTTPS", "SMTP"],
    answer: 2,
    explanation: "HTTPS uses TLS to secure HTTP communication.",
    status: "published",
  },
];

const quizzes = [
  {
    id: "QUIZ001",
    title: "Java Fundamentals Quiz",
    subject: "Java",
    questions: 10,
    duration: 20,
    totalMarks: 20,
    status: "published",
    attempts: 320,
  },
  {
    id: "QUIZ002",
    title: "DSA Weekly Assessment",
    subject: "DSA",
    questions: 15,
    duration: 30,
    totalMarks: 40,
    status: "published",
    attempts: 185,
  },
  {
    id: "QUIZ003",
    title: "Database Basics",
    subject: "DBMS",
    questions: 8,
    duration: 15,
    totalMarks: 16,
    status: "draft",
    attempts: 0,
  },
];

const assignments = [
  {
    id: "ASG001",
    title: "Java OOP Implementation",
    course: "Complete Java Programming",
    dueDate: "2026-11-15",
    submissions: 86,
    totalStudents: 120,
    status: "published",
  },
  {
    id: "ASG002",
    title: "Binary Search Problems",
    course: "Data Structures and Algorithms",
    dueDate: "2026-11-20",
    submissions: 42,
    totalStudents: 100,
    status: "published",
  },
  {
    id: "ASG003",
    title: "React Component Assignment",
    course: "React Development Masterclass",
    dueDate: "2026-11-28",
    submissions: 0,
    totalStudents: 0,
    status: "draft",
  },
];

const wait = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getQuestions() {
  await wait();
  return [...questions];
}

export async function getQuestionById(id) {
  await wait();
  return questions.find((item) => item.id === id) || null;
}

export async function saveQuestion(data) {
  await wait();

  if (data.id) {
    const index = questions.findIndex((item) => item.id === data.id);
    if (index < 0) throw new Error("Question not found");
    questions[index] = { ...questions[index], ...data };
    return questions[index];
  }

  const created = { ...data, id: `Q${Date.now().toString().slice(-6)}` };
  questions.unshift(created);
  return created;
}

export async function removeQuestion(id) {
  await wait();
  const index = questions.findIndex((item) => item.id === id);
  if (index < 0) throw new Error("Question not found");
  questions.splice(index, 1);
}

export async function importQuestions(items) {
  await wait();
  const imported = items.map((item, index) => ({
    ...item,
    id: `QIMP${Date.now()}${index}`,
    status: "draft",
  }));
  questions.unshift(...imported);
  return imported;
}

export async function getQuizzes() {
  await wait();
  return [...quizzes];
}

export async function getQuizById(id) {
  await wait();
  return quizzes.find((item) => item.id === id) || null;
}

export async function saveQuiz(data) {
  await wait();

  if (data.id) {
    const index = quizzes.findIndex((item) => item.id === data.id);
    if (index < 0) throw new Error("Quiz not found");
    quizzes[index] = { ...quizzes[index], ...data };
    return quizzes[index];
  }

  const created = {
    ...data,
    id: `QUIZ${Date.now().toString().slice(-6)}`,
    attempts: 0,
  };
  quizzes.unshift(created);
  return created;
}

export async function removeQuiz(id) {
  await wait();
  const index = quizzes.findIndex((item) => item.id === id);
  if (index < 0) throw new Error("Quiz not found");
  quizzes.splice(index, 1);
}

export async function getAssignments() {
  await wait();
  return [...assignments];
}

export async function saveAssignment(data) {
  await wait();

  if (data.id) {
    const index = assignments.findIndex((item) => item.id === data.id);
    if (index < 0) throw new Error("Assignment not found");
    assignments[index] = { ...assignments[index], ...data };
    return assignments[index];
  }

  const created = {
    ...data,
    id: `ASG${Date.now().toString().slice(-6)}`,
    submissions: 0,
    totalStudents: 0,
  };
  assignments.unshift(created);
  return created;
}

export async function removeAssignment(id) {
  await wait();
  const index = assignments.findIndex((item) => item.id === id);
  if (index < 0) throw new Error("Assignment not found");
  assignments.splice(index, 1);
}
