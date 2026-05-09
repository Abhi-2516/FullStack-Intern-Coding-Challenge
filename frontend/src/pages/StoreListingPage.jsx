import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import DataTable from "../components/DataTable";
import api from "../services/api";

const StoreListingPage = ({ embedded = false }) => {
  const [rows, setRows] = useState([]);
  const [search, setSearch] = useState({ name: "", address: "" });
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");
  const [page, setPage] = useState(1);

  const fetchData = async () => {
    const res = await api.get("/stores", { params: { ...search, sortBy, sortOrder, page, limit: 10 } });
    setRows(res.data.data.items);
  };

  useEffect(() => {
    fetchData();
  }, [sortBy, sortOrder, page]);

  const submitRating = async (storeId, value, ratingId) => {
    try {
      if (ratingId) await api.put(`/ratings/${ratingId}`, { rating: Number(value) });
      else await api.post("/ratings", { storeId, rating: Number(value) });
      toast.success("Rating saved");
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || "Rating failed");
    }
  };

  const toggleSort = (key) => {
    if (sortBy === key) setSortOrder((p) => (p === "asc" ? "desc" : "asc"));
    else {
      setSortBy(key);
      setSortOrder("asc");
    }
  };

  return (
    <div className={embedded ? "" : "space-y-4"}>
      {!embedded && <h1 className="text-2xl font-semibold">Store Listing</h1>}
      <div className="grid gap-2 sm:grid-cols-3">
        <input value={search.name} onChange={(e) => setSearch((p) => ({ ...p, name: e.target.value }))} placeholder="Search by name" className="rounded border p-2" />
        <input value={search.address} onChange={(e) => setSearch((p) => ({ ...p, address: e.target.value }))} placeholder="Search by address" className="rounded border p-2" />
        <button onClick={fetchData} className="rounded bg-slate-900 p-2 text-white">
          Search
        </button>
      </div>
      <DataTable
        columns={[
          { key: "name", label: "Store Name" },
          { key: "address", label: "Address" },
          { key: "overallRating", label: "Overall Rating" },
          {
            key: "userRating",
            label: "Your Rating",
            render: (row) => (
              <div className="flex gap-2">
                <input defaultValue={row.userRating || ""} type="number" min="1" max="5" className="w-16 rounded border p-1" id={`rating-${row.id}`} />
                <button onClick={() => submitRating(row.id, document.getElementById(`rating-${row.id}`).value, row.userRatingId)} className="rounded bg-blue-600 px-2 py-1 text-white">
                  Save
                </button>
              </div>
            )
          }
        ]}
        data={rows}
        sortBy={sortBy}
        sortOrder={sortOrder}
        onSort={toggleSort}
      />
      <div className="flex gap-2">
        <button onClick={() => setPage((p) => Math.max(1, p - 1))} className="rounded border px-3 py-1">
          Prev
        </button>
        <button onClick={() => setPage((p) => p + 1)} className="rounded border px-3 py-1">
          Next
        </button>
      </div>
    </div>
  );
};

export default StoreListingPage;
