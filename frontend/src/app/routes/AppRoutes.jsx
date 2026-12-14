
import { Route, Routes } from "react-router-dom";

import GeneralLayout from "../../zones/general/layouts/GeneralLayout";
import GeneralRoutes from "./GeneralRoutes";
import StudentRoutes from "./StudentRoutes";
import AdminRoutes from "./AdminRoutes";
import { AuthProvider } from "../../shared/hooks/useAuth.jsx";

export default function AppRoutes() {
  return (
    <AuthProvider>
      <Routes>
        <Route element={<GeneralLayout />}>
          <Route path="/*" element={<GeneralRoutes />} />
        </Route>

        <Route path="/student/*" element={<StudentRoutes />} />
        <Route path="/admin/*" element={<AdminRoutes />} />
      </Routes>
    </AuthProvider>
  );
}
