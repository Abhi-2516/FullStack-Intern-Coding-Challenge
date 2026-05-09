import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import DataTable from "../components/DataTable";
import Modal from "../components/Modal";
import api from "../services/api";

const defaultForm = { name: "", email: "", address: "", password: "", role: "USER" };

const UserManagementPage = () => {
  const [users, setUsers] = useState([]);
  const [query, setQuery] = useState({ name: "", email: "", address: "", role: "" });
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(defaultForm);

  const fetchUsers = async () => {
    const res = await api.get("/users", { params: { ...query, sortBy, sortOrder } });
    setUsers(res.data.data.items);
  };
  useEffect(() => {
    fetchUsers();
  }, [sortBy, sortOrder]);

  const createUser = async () => {
    try {
      await api.post("/users", form);
      setOpen(false);
      setForm(defaultForm);
      fetchUsers();
      toast.success("User created");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed");
    }
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">User Management</h1>
      <div className="grid gap-2 sm:grid-cols-5">
        {["name", "email", "address", "role"].map((field) => (
          <input key={field} placeholder={field} value={query[field]} onChange={(e) => setQuery((p) => ({ ...p, [field]: e.target.value }))} className="rounded border p-2" />
        ))}
        <button onClick={fetchUsers} className="rounded bg-slate-900 p-2 text-white">Filter</button>
      </div>
      <button onClick={() => setOpen(true)} className="rounded bg-green-700 px-3 py-2 text-white">Add User</button>
      <DataTable
        columns={[{ key: "name", label: "Name" }, { key: "email", label: "Email" }, { key: "address", label: "Address" }, { key: "role", label: "Role" }]}
        data={users}
        sortBy={sortBy}
        sortOrder={sortOrder}
        onSort={(key) => {
          if (sortBy === key) setSortOrder((p) => (p === "asc" ? "desc" : "asc"));
          else setSortBy(key);
        }}
      />
      <Modal title="Create User" open={open} onClose={() => setOpen(false)}>
        <div className="space-y-2">
          {["name", "email", "address", "password"].map((field) => (
            <input key={field} placeholder={field} value={form[field]} onChange={(e) => setForm((p) => ({ ...p, [field]: e.target.value }))} className="w-full rounded border p-2" />
          ))}
          <select value={form.role} onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))} className="w-full rounded border p-2">
            <option value="USER">USER</option><option value="ADMIN">ADMIN</option><option value="STORE_OWNER">STORE_OWNER</option>
          </select>
          <button onClick={createUser} className="rounded bg-slate-900 px-3 py-2 text-white">Create</button>
        </div>
      </Modal>
    </div>
  );
};

export default UserManagementPage;
