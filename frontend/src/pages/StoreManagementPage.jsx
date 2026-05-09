import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import DataTable from "../components/DataTable";
import Modal from "../components/Modal";
import api from "../services/api";

const emptyForm = { name: "", email: "", address: "", ownerId: "" };

const StoreManagementPage = () => {
  const [stores, setStores] = useState([]);
  const [owners, setOwners] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [open, setOpen] = useState(false);

  const fetchStores = async () => {
    const res = await api.get("/stores");
    setStores(res.data.data.items);
  };

  useEffect(() => {
    fetchStores();
    api.get("/users", { params: { role: "STORE_OWNER", limit: 100 } }).then((res) => setOwners(res.data.data.items));
  }, []);

  const createStore = async () => {
    try {
      await api.post("/stores", form);
      toast.success("Store created");
      setOpen(false);
      setForm(emptyForm);
      fetchStores();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed");
    }
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Store Management</h1>
      <button onClick={() => setOpen(true)} className="rounded bg-green-700 px-3 py-2 text-white">Add Store</button>
      <DataTable columns={[{ key: "name", label: "Name" }, { key: "email", label: "Email" }, { key: "address", label: "Address" }, { key: "overallRating", label: "Overall Rating" }]} data={stores} />
      <Modal title="Create Store" open={open} onClose={() => setOpen(false)}>
        <div className="space-y-2">
          {["name", "email", "address"].map((field) => (
            <input key={field} placeholder={field} value={form[field]} onChange={(e) => setForm((p) => ({ ...p, [field]: e.target.value }))} className="w-full rounded border p-2" />
          ))}
          <select className="w-full rounded border p-2" value={form.ownerId} onChange={(e) => setForm((p) => ({ ...p, ownerId: e.target.value }))}>
            <option value="">Select Store Owner</option>
            {owners.map((owner) => <option value={owner.id} key={owner.id}>{owner.name}</option>)}
          </select>
          <button onClick={createStore} className="rounded bg-slate-900 px-3 py-2 text-white">Create</button>
        </div>
      </Modal>
    </div>
  );
};

export default StoreManagementPage;
