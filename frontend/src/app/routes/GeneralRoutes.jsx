import { Route, Routes } from "react-router-dom";

// General Zone pages
import HomePage from "../../zones/general/features/home/pages/HomePage";
import CourseCatalogPage from "../../zones/general/features/catalog/pages/CourseCatalogPage";
import PublicRoadmapsPage from "../../zones/general/features/roadmaps/pages/PublicRoadmapsPage";
import ResourcesPage from "../../zones/general/features/resources/pages/ResourcesPage";
import AboutPage from "../../zones/general/features/about/pages/AboutPage";
import ContactPage from "../../zones/general/features/contact/pages/ContactPage";
import LoginPage from "../../zones/general/features/auth/pages/LoginPage";
import RegisterPage from "../../zones/general/features/auth/pages/RegisterPage";
import ForgotPasswordPage from "../../zones/general/features/auth/pages/ForgotPasswordPage";
import ResetPasswordPage from "../../zones/general/features/auth/pages/ResetPasswordPage";
import UnauthorizedPage from "../../zones/general/features/auth/pages/UnauthorizedPage";

export default function GeneralRoutes() {
  return (
    <Routes>
      {/* Public landing page */}
      <Route path="/" element={<HomePage />} />

      {/* Public learning pages */}
      <Route path="/courses" element={<CourseCatalogPage />} />
      <Route path="/roadmaps" element={<PublicRoadmapsPage />} />
      <Route path="/resources" element={<ResourcesPage />} />

      {/* Information pages */}
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />

      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route path="/unauthorized" element={<UnauthorizedPage />} />
    </Routes>
  );
}
