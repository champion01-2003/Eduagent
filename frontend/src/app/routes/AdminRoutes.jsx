import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";

import AdminLayout from "../../zones/admin/layouts/AdminLayout";

// Dashboard
import AdminDashboardPage from "../../zones/admin/features/dashboard/pages/AdminDashboardPage";

// User management
import UserListPage from "../../zones/admin/features/users/pages/UserListPage";
import UserDetailPage from "../../zones/admin/features/users/pages/UserDetailPage";

// Content management
import CourseManagementPage from "../../zones/admin/features/content/pages/CourseManagementPage";
import CourseEditorPage from "../../zones/admin/features/content/pages/CourseEditorPage";
import TopicManagementPage from "../../zones/admin/features/content/pages/TopicManagementPage";
import ResourceManagementPage from "../../zones/admin/features/content/pages/ResourceManagementPage";
import ResourceUploadPage from "../../zones/admin/features/content/pages/ResourceUploadPage";

// Assessments
import QuestionBankPage from "../../zones/admin/features/assessments/pages/QuestionBankPage";
import QuestionEditorPage from "../../zones/admin/features/assessments/pages/QuestionEditorPage";
import QuizManagementPage from "../../zones/admin/features/assessments/pages/QuizManagementPage";
import QuizBuilderPage from "../../zones/admin/features/assessments/pages/QuizBuilderPage";
import AssignmentManagementPage from "../../zones/admin/features/assessments/pages/AssignmentManagementPage";

// Analytics
import LearningAnalyticsPage from "../../zones/admin/features/analytics/pages/LearningAnalyticsPage";
import EngagementReportsPage from "../../zones/admin/features/analytics/pages/EngagementReportsPage";

// AI monitoring
import AIUsagePage from "../../zones/admin/features/ai-monitoring/pages/AIUsagePage";
import ErrorLogsPage from "../../zones/admin/features/ai-monitoring/pages/ErrorLogsPage";

// Moderation
import ModerationDashboardPage from "../../zones/admin/features/moderation/pages/ModerationDashboardPage";
import ReportedContentPage from "../../zones/admin/features/moderation/pages/ReportedContentPage";
import UserReportsPage from "../../zones/admin/features/moderation/pages/UserReportsPage";
import ModerationHistoryPage from "../../zones/admin/features/moderation/pages/ModerationHistoryPage";

export default function AdminRoutes() {
  return (
    <Routes>
      <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
        <Route element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />

          <Route path="dashboard" element={<AdminDashboardPage />} />

          {/* User management */}
          <Route path="users">
            <Route index element={<UserListPage />} />
            <Route path=":userId" element={<UserDetailPage />} />
          </Route>

          {/* Content management */}
          <Route path="content">
            <Route index element={<Navigate to="courses" replace />} />
            <Route path="courses" element={<CourseManagementPage />} />
            <Route path="courses/:courseId/edit" element={<CourseEditorPage />} />
            <Route path="courses/:courseId/topics" element={<TopicManagementPage />} />
            <Route path="resources" element={<ResourceManagementPage />} />
            <Route path="resources/upload" element={<ResourceUploadPage />} />
          </Route>

          {/* Assessments */}
          <Route path="assessments">
            <Route index element={<Navigate to="questions" replace />} />
            <Route path="questions" element={<QuestionBankPage />} />
            <Route path="questions/new" element={<QuestionEditorPage />} />
            <Route path="questions/:questionId/edit" element={<QuestionEditorPage />} />
            <Route path="quizzes" element={<QuizManagementPage />} />
            <Route path="quizzes/new" element={<QuizBuilderPage />} />
            <Route path="quizzes/:quizId/edit" element={<QuizBuilderPage />} />
            <Route path="assignments" element={<AssignmentManagementPage />} />
          </Route>

          {/* Analytics */}
          <Route path="analytics">
            <Route index element={<Navigate to="learning" replace />} />
            <Route path="learning" element={<LearningAnalyticsPage />} />
            <Route path="engagement" element={<EngagementReportsPage />} />
          </Route>

          {/* AI monitoring */}
          <Route path="ai-monitoring">
            <Route index element={<Navigate to="usage" replace />} />
            <Route path="usage" element={<AIUsagePage />} />
            <Route path="errors" element={<ErrorLogsPage />} />
          </Route>

          {/* Moderation */}
          <Route path="moderation">
            <Route index element={<ModerationDashboardPage />} />
            <Route path="content" element={<ReportedContentPage />} />
            <Route path="users" element={<UserReportsPage />} />
            <Route path="history" element={<ModerationHistoryPage />} />
          </Route>

          {/* Unknown admin route */}
          <Route path="*" element={<Navigate to="dashboard" replace />} />
        </Route>
      </Route>
    </Routes>
  );
}
