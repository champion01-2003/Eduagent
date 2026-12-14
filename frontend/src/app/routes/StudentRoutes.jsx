
import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import StudentLayout from "../../zones/student/layouts/StudentLayout";
import StudentDashboardPage from "../../zones/student/features/dashboard/pages/StudentDashboardPage";
import MyRoadmapsPage from "../../zones/student/features/roadmap/pages/MyRoadmapsPage";
import GenerateRoadmapPage from "../../zones/student/features/roadmap/pages/GenerateRoadmapPage";
import RoadmapDetailsPage from "../../zones/student/features/roadmap/pages/RoadmapDetailsPage";
import AITutorPage from "../../zones/student/features/tutor/pages/AITutorPage";
import CoursesPage from "../../zones/student/features/courses/pages/CoursesPage";
import CourseDetailsPage from "../../zones/student/features/courses/pages/CourseDetailsPage";
import LearningLibraryPage from "../../zones/student/features/library/pages/LearningLibraryPage";
import QuizzesPage from "../../zones/student/features/quizzes/pages/QuizzesPage";
import AssignmentsPage from "../../zones/student/features/assignments/pages/AssignmentsPage";
import ProgressPage from "../../zones/student/features/progress/pages/ProgressPage";
import AchievementsPage from "../../zones/student/features/achievements/pages/AchievementsPage";
import StudyPlannerPage from "../../zones/student/features/planner/pages/StudyPlannerPage";
import StudentProfilePage from "../../zones/student/features/profile/pages/StudentProfilePage";
import RemindersPage from "../../zones/student/features/reminders/pages/RemindersPage";
import StudentSettingsPage from "../../zones/student/features/settings/pages/StudentSettingsPage";

export default function StudentRoutes() {
  return (
    <Routes>
      <Route element={<ProtectedRoute />}>
        <Route element={<StudentLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<StudentDashboardPage />} />
          <Route path="roadmaps" element={<MyRoadmapsPage />} />
          <Route path="roadmap/generate" element={<GenerateRoadmapPage />} />
          <Route path="roadmap/:roadmapId" element={<RoadmapDetailsPage />} />
          <Route path="tutor" element={<AITutorPage />} />
          <Route path="courses" element={<CoursesPage />} />
          <Route path="courses/:courseId" element={<CourseDetailsPage />} />
          <Route path="library" element={<LearningLibraryPage />} />
          <Route path="quizzes" element={<QuizzesPage />} />
          <Route path="assignments" element={<AssignmentsPage />} />
          <Route path="progress" element={<ProgressPage />} />
          <Route path="achievements" element={<AchievementsPage />} />
          <Route path="planner" element={<StudyPlannerPage />} />
          <Route path="profile" element={<StudentProfilePage />} />
          <Route path="reminders" element={<RemindersPage />} />
          <Route path="settings" element={<StudentSettingsPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
