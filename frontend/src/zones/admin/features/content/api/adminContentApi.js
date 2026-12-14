
const courses = [
  {
    id: "CRS001",
    title: "Complete Java Programming",
    category: "Programming",
    level: "Beginner",
    instructor: "Rahul Singh",
    status: "published",
    lessons: 24,
    students: 1250,
    description: "Learn Java fundamentals, OOP, collections and practical programming.",
    topics: [
      { id: "T1", title: "Java Fundamentals", lessons: ["Introduction to Java", "Variables and Data Types", "Operators"] },
      { id: "T2", title: "Object Oriented Programming", lessons: ["Classes and Objects", "Inheritance", "Polymorphism"] },
    ],
  },
  {
    id: "CRS002",
    title: "Data Structures and Algorithms",
    category: "Computer Science",
    level: "Intermediate",
    instructor: "Priya Verma",
    status: "published",
    lessons: 32,
    students: 980,
    description: "Master essential data structures and problem-solving techniques.",
    topics: [
      { id: "T3", title: "Arrays and Strings", lessons: ["Array Basics", "String Operations"] },
      { id: "T4", title: "Trees and Graphs", lessons: ["Binary Trees", "Graph Traversal"] },
    ],
  },
  {
    id: "CRS003",
    title: "React Development Masterclass",
    category: "Web Development",
    level: "Intermediate",
    instructor: "Aarav Sharma",
    status: "draft",
    lessons: 18,
    students: 0,
    description: "Build modern frontend applications using React.",
    topics: [],
  },
  {
    id: "CRS004",
    title: "Database Management Systems",
    category: "Computer Science",
    level: "Beginner",
    instructor: "Shivani Patel",
    status: "review",
    lessons: 20,
    students: 340,
    description: "Understand relational databases, SQL and database design.",
    topics: [],
  },
];

const resources = [
  { id: "RES001", title: "Java Programming Notes", type: "PDF", category: "Programming", size: "2.4 MB", status: "published" },
  { id: "RES002", title: "DSA Practice Sheet", type: "PDF", category: "Computer Science", size: "1.2 MB", status: "published" },
  { id: "RES003", title: "React Documentation", type: "Link", category: "Web Development", size: "External", status: "draft" },
];

const wait = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getCourses() {
  await wait();
  return [...courses];
}

export async function getCourseById(id) {
  await wait();
  return courses.find((course) => course.id === id) || null;
}

export async function saveCourse(data) {
  await wait();

  if (data.id) {
    const index = courses.findIndex((course) => course.id === data.id);
    if (index < 0) throw new Error("Course not found");
    courses[index] = { ...courses[index], ...data };
    return courses[index];
  }

  const created = {
    ...data,
    id: `CRS${Date.now().toString().slice(-6)}`,
    lessons: 0,
    students: 0,
    topics: [],
  };

  courses.unshift(created);
  return created;
}

export async function removeCourse(id) {
  await wait();
  const index = courses.findIndex((course) => course.id === id);
  if (index < 0) throw new Error("Course not found");
  courses.splice(index, 1);
}

export async function updateCourseStatus(id, status) {
  const course = await getCourseById(id);
  if (!course) throw new Error("Course not found");
  return saveCourse({ ...course, status });
}

export async function getResources() {
  await wait();
  return [...resources];
}

export async function saveResource(data) {
  await wait();

  const created = {
    ...data,
    id: `RES${Date.now().toString().slice(-6)}`,
    size: data.file?.name || "External",
  };

  resources.unshift(created);
  return created;
}

export async function removeResource(id) {
  await wait();
  const index = resources.findIndex((resource) => resource.id === id);
  if (index < 0) throw new Error("Resource not found");
  resources.splice(index, 1);
}
