import { Link, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const DashboardLayout = () => {
  const { user, logout } = useAuth();
  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <p className="font-semibold">Store Rating Platform</p>
          <div className="flex items-center gap-3 text-sm">
            <Link to="/profile">Profile</Link>
            {user?.role === "ADMIN" && (
              <>
                <Link to="/admin">Dashboard</Link>
                <Link to="/stores/manage">Store Management</Link>
                <Link to="/users/manage">User Management</Link>
              </>
            )}
            {user?.role === "USER" && (
              <>
                <Link to="/user">Dashboard</Link>
                <Link to="/stores">Stores</Link>
              </>
            )}
            {user?.role === "STORE_OWNER" && <Link to="/owner">Owner Dashboard</Link>}
            <button onClick={logout} className="rounded bg-slate-900 px-3 py-1 text-white">
              Logout
            </button>
          </div>
        </div>
      </nav>
      <main className="mx-auto max-w-6xl p-4">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
