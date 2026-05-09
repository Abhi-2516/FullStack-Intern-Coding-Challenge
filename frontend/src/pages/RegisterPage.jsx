import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";
import { registerSchema } from "../utils/validation";

const RegisterPage = () => {
  const { register: signup } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, formState } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: "USER" }
  });
  const onSubmit = async (values) => {
    try {
      await signup(values);
      toast.success("Registered successfully");
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    }
  };
  return (
    <div className="mx-auto mt-10 max-w-xl rounded-xl bg-white p-6 shadow">
      <h1 className="mb-4 text-2xl font-semibold">Register</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <input placeholder="Name (20-60 chars)" {...register("name")} className="w-full rounded border p-2" />
        <input placeholder="Email" {...register("email")} className="w-full rounded border p-2" />
        <textarea placeholder="Address" {...register("address")} className="w-full rounded border p-2" />
        <input type="password" placeholder="Password" {...register("password")} className="w-full rounded border p-2" />
        <select {...register("role")} className="w-full rounded border p-2">
          <option value="USER">Normal User</option>
          <option value="STORE_OWNER">Store Owner</option>
          <option value="ADMIN">Admin</option>
        </select>
        <button disabled={formState.isSubmitting} className="w-full rounded bg-slate-900 p-2 text-white">
          Create Account
        </button>
      </form>
      <p className="mt-3 text-sm">
        Already registered? <Link to="/login">Login</Link>
      </p>
    </div>
  );
};

export default RegisterPage;
