
const mockUsers = [
  {
    id: "USR001",
    name: "Aarav Sharma",
    email: "aarav.sharma@example.com",
    role: "student",
    status: "active",
    joinedAt: "2026-08-12",
    lastActive: "2026-11-03",
    courses: 5,
    completion: 78,
    avatar: "AS",
    department: "Computer Science",
    year: "Final Year",
  },
  {
    id: "USR002",
    name: "Priya Verma",
    email: "priya.verma@example.com",
    role: "student",
    status: "active",
    joinedAt: "2026-08-18",
    lastActive: "2026-11-04",
    courses: 4,
    completion: 92,
    avatar: "PV",
    department: "Information Technology",
    year: "Third Year",
  },
  {
    id: "USR003",
    name: "Rahul Singh",
    email: "rahul.singh@example.com",
    role: "instructor",
    status: "active",
    joinedAt: "2026-07-22",
    lastActive: "2026-11-02",
    courses: 8,
    completion: 0,
    avatar: "RS",
    department: "Computer Science",
    year: "Faculty",
  },
  {
    id: "USR004",
    name: "Sneha Gupta",
    email: "sneha.gupta@example.com",
    role: "student",
    status: "inactive",
    joinedAt: "2026-06-10",
    lastActive: "2026-09-28",
    courses: 2,
    completion: 35,
    avatar: "SG",
    department: "Electronics",
    year: "Second Year",
  },
  {
    id: "USR005",
    name: "Admin User",
    email: "admin@eduagent.demo",
    role: "admin",
    status: "active",
    joinedAt: "2026-05-01",
    lastActive: "2026-11-04",
    courses: 0,
    completion: 0,
    avatar: "AU",
    department: "Administration",
    year: "Staff",
  },
  {
    id: "USR006",
    name: "Karan Mehta",
    email: "karan.mehta@example.com",
    role: "student",
    status: "pending",
    joinedAt: "2026-11-01",
    lastActive: "Never",
    courses: 0,
    completion: 0,
    avatar: "KM",
    department: "Computer Science",
    year: "First Year",
  },
];

const delay = (ms = 300) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export async function getUsers() {
  await delay();
  return [...mockUsers];
}

export async function getUserById(id) {
  await delay();
  return mockUsers.find((user) => user.id === id) || null;
}

export async function createUser(userData) {
  await delay();

  const newUser = {
    ...userData,
    id: `USR${Date.now().toString().slice(-6)}`,
    avatar: userData.name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase(),
    joinedAt: new Date().toISOString().slice(0, 10),
    lastActive: "Never",
    courses: 0,
    completion: 0,
  };

  mockUsers.unshift(newUser);
  return newUser;
}

export async function updateUser(id, updates) {
  await delay();

  const index = mockUsers.findIndex((user) => user.id === id);
  if (index === -1) throw new Error("User not found");

  mockUsers[index] = { ...mockUsers[index], ...updates };
  return mockUsers[index];
}

export async function deleteUser(id) {
  await delay();

  const index = mockUsers.findIndex((user) => user.id === id);
  if (index === -1) throw new Error("User not found");

  mockUsers.splice(index, 1);
  return true;
}

export async function updateUserStatus(id, status) {
  return updateUser(id, { status });
}
