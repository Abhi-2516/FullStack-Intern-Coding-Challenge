import { useEffect, useState } from "react";
import api from "../services/api";

const AdminDashboardPage = () => {
  const [stats, setStats] = useState({ totalUsers: 0, totalStores: 0, totalRatings: 0 });
  useEffect(() => {
    api.get("/admin/dashboard").then((res) => setStats(res.data.data));
  }, []);
  return (
    <div>
      <h1 className="mb-4 text-2xl font-semibold">Admin Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        {Object.entries(stats).map(([key, value]) => (
          <div key={key} className="rounded-xl bg-white p-4 shadow">
            <p className="text-sm text-slate-500">{key}</p>
            <p className="text-2xl font-bold">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboardPage;
