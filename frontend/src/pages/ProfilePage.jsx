import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import { passwordSchema } from "../utils/validation";

const ProfilePage = () => {
  const { user } = useAuth();
  const { register, handleSubmit, formState } = useForm({ resolver: zodResolver(passwordSchema) });
  const onSubmit = async (values) => {
    try {
      await api.put("/users/update-password", values);
      toast.success("Password updated");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed");
    }
  };
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Profile</h1>
      <div className="rounded-xl bg-white p-4 shadow">
        <p><b>Name:</b> {user?.name}</p>
        <p><b>Email:</b> {user?.email}</p>
        <p><b>Address:</b> {user?.address}</p>
        <p><b>Role:</b> {user?.role}</p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="max-w-md space-y-2 rounded-xl bg-white p-4 shadow">
        <h2 className="text-lg font-semibold">Update Password</h2>
        <input type="password" {...register("currentPassword")} placeholder="Current password" className="w-full rounded border p-2" />
        <input type="password" {...register("newPassword")} placeholder="New password" className="w-full rounded border p-2" />
        <button disabled={formState.isSubmitting} className="rounded bg-slate-900 px-3 py-2 text-white">Update</button>
      </form>
    </div>
  );
};

export default ProfilePage;
