import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";
import { loginSchema } from "../utils/validation";

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, formState } = useForm({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (values) => {
    try {
      await login(values);
      const role = JSON.parse(localStorage.getItem("user"))?.role;
      navigate(role === "ADMIN" ? "/admin" : role === "STORE_OWNER" ? "/owner" : "/user");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="mx-auto mt-20 max-w-md rounded-xl bg-white p-6 shadow">
      <h1 className="mb-4 text-2xl font-semibold">Login</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <input placeholder="Email" {...register("email")} className="w-full rounded border p-2" />
        <input type="password" placeholder="Password" {...register("password")} className="w-full rounded border p-2" />
        <button disabled={formState.isSubmitting} className="w-full rounded bg-slate-900 p-2 text-white">
          Login
        </button>
      </form>
      <p className="mt-3 text-sm">
        No account? <Link to="/register">Register</Link>
      </p>
    </div>
  );
};

export default LoginPage;
