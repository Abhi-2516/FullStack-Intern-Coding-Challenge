import { useEffect, useState } from "react";
import DataTable from "../components/DataTable";
import api from "../services/api";

const StoreOwnerDashboardPage = () => {
  const [data, setData] = useState({ averageStoreRating: 0, ratings: [] });
  useEffect(() => {
    api.get("/store-owner/dashboard").then((res) => setData(res.data.data));
  }, []);
  return (
    <div>
      <h1 className="text-2xl font-semibold">Store Owner Dashboard</h1>
      <p className="my-4 rounded bg-white p-4 shadow">Average rating: {data.averageStoreRating}</p>
      <DataTable
        columns={[
          { key: "storeName", label: "Store" },
          { key: "rating", label: "Rating" },
          { key: "user", label: "User", render: (row) => `${row.user.name} (${row.user.email})` }
        ]}
        data={data.ratings}
      />
    </div>
  );
};

export default StoreOwnerDashboardPage;
