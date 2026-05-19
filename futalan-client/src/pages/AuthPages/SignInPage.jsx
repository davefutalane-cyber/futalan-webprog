import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../services/UserService";

const SignInPage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const updateForm = (field, value) => {
    setForm((currentForm) => ({ ...currentForm, [field]: value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await loginUser(form);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
          Sign In
        </p>
        <h2 className="text-3xl font-bold text-white">Welcome back</h2>
        <p className="mt-2 text-sm text-zinc-400">
          Enter your credentials to continue.
        </p>
      </div>

      <div>
        <label className="mb-2 block text-xs uppercase text-[#b9d48a]">
          Email
        </label>
        <input
          type="email"
          required
          placeholder="Enter your email"
          value={form.email}
          onChange={(event) => updateForm("email", event.target.value)}
          className="w-full rounded-xl border border-white/10 bg-[#081018] px-4 py-3 text-white"
        />
      </div>

      <div>
        <label className="mb-2 block text-xs uppercase text-[#b9d48a]">
          Password
        </label>
        <input
          type="password"
          required
          placeholder="Enter your password"
          value={form.password}
          onChange={(event) => updateForm("password", event.target.value)}
          className="w-full rounded-xl border border-white/10 bg-[#081018] px-4 py-3 text-white"
        />
      </div>

      {error && (
        <p className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {error}
        </p>
      )}

      <button className="w-full rounded-xl bg-[#8db649] py-3 font-bold text-black">
        Sign In
      </button>

      <p className="text-sm text-zinc-400">
        Don&apos;t have an account?{" "}
        <Link to="/signup" className="font-semibold text-[#b9d48a]">
          Sign up
        </Link>
      </p>
    </form>
  );
};

export default SignInPage;
