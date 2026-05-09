import { Navigate, Route, Routes } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";
import RegisterPage from "./pages/RegisterPage";
import StoreListingPage from "./pages/StoreListingPage";
import StoreManagementPage from "./pages/StoreManagementPage";
import StoreOwnerDashboardPage from "./pages/StoreOwnerDashboardPage";
import UserDashboardPage from "./pages/UserDashboardPage";
import UserManagementPage from "./pages/UserManagementPage";
import ProtectedRoute from "./routes/ProtectedRoute";

const App = () => (
  <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route path="/register" element={<RegisterPage />} />
    <Route
      path="/"
      element={
        <ProtectedRoute roles={["ADMIN", "USER", "STORE_OWNER"]}>
          <DashboardLayout />
        </ProtectedRoute>
      }
    >
      <Route path="admin" element={<ProtectedRoute roles={["ADMIN"]}><AdminDashboardPage /></ProtectedRoute>} />
      <Route path="users/manage" element={<ProtectedRoute roles={["ADMIN"]}><UserManagementPage /></ProtectedRoute>} />
      <Route path="stores/manage" element={<ProtectedRoute roles={["ADMIN"]}><StoreManagementPage /></ProtectedRoute>} />
      <Route path="user" element={<ProtectedRoute roles={["USER"]}><UserDashboardPage /></ProtectedRoute>} />
      <Route path="stores" element={<ProtectedRoute roles={["USER"]}><StoreListingPage /></ProtectedRoute>} />
      <Route path="owner" element={<ProtectedRoute roles={["STORE_OWNER"]}><StoreOwnerDashboardPage /></ProtectedRoute>} />
      <Route path="profile" element={<ProfilePage />} />
      <Route path="" element={<Navigate to="/login" />} />
    </Route>
    <Route path="*" element={<Navigate to="/login" />} />
  </Routes>
);

export default App;
