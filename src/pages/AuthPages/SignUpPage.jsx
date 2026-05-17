import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUser } from "../../services/UserService";

const blankForm = {
  firstName: "",
  lastName: "",
  email: "",
  username: "",
  password: "",
  contactNumber: "",
  age: "",
  role: "Viewer",
  gender: "Female",
  status: "Active",
};

const SignUpPage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState(blankForm);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const updateForm = (field, value) => {
    setForm((currentForm) => ({ ...currentForm, [field]: value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createUser(form);
      setMessage("Account created. You can now sign in.");
      setForm(blankForm);
      setTimeout(() => navigate("/signin"), 800);
    } catch (err) {
      setError(err.message);
      setMessage("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
          Sign Up
        </p>
        <h2 className="text-3xl font-bold text-white">Create account</h2>
        <p className="mt-2 text-sm leading-7 text-zinc-400">
          Fill in your information to register.
        </p>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-semibold uppercase tracking-[0.25em] text-[#b9d48a]">
          Full Name
        </label>
        <input
          type="text"
          placeholder="Enter your first name"
          required
          value={form.firstName}
          onChange={(event) => updateForm("firstName", event.target.value)}
          className="w-full rounded-2xl border border-white/10 bg-[#081018] px-4 py-3 text-white outline-none transition placeholder:text-zinc-500 focus:border-[#8db649]/50"
        />
      </div>

      <div className="space-y-2">
        <label className="text-xs font-semibold uppercase tracking-[0.25em] text-[#b9d48a]">
          Last Name
        </label>
        <input
          type="text"
          placeholder="Enter your last name"
          required
          value={form.lastName}
          onChange={(event) => updateForm("lastName", event.target.value)}
          className="w-full rounded-2xl border border-white/10 bg-[#081018] px-4 py-3 text-white outline-none transition placeholder:text-zinc-500 focus:border-[#8db649]/50"
        />
      </div>

      <div className="space-y-2">
        <label className="text-xs font-semibold uppercase tracking-[0.25em] text-[#b9d48a]">
          Email Address
        </label>
        <input
          type="email"
          placeholder="Enter your email"
          required
          value={form.email}
          onChange={(event) => updateForm("email", event.target.value)}
          className="w-full rounded-2xl border border-white/10 bg-[#081018] px-4 py-3 text-white outline-none transition placeholder:text-zinc-500 focus:border-[#8db649]/50"
        />
      </div>

      <div className="space-y-2">
        <label className="text-xs font-semibold uppercase tracking-[0.25em] text-[#b9d48a]">
          Username
        </label>
        <input
          type="text"
          placeholder="Create your username"
          required
          value={form.username}
          onChange={(event) => updateForm("username", event.target.value)}
          className="w-full rounded-2xl border border-white/10 bg-[#081018] px-4 py-3 text-white outline-none transition placeholder:text-zinc-500 focus:border-[#8db649]/50"
        />
      </div>

      <div className="space-y-2">
        <label className="text-xs font-semibold uppercase tracking-[0.25em] text-[#b9d48a]">
          Password
        </label>
        <input
          type="password"
          placeholder="Create your password"
          required
          minLength={8}
          value={form.password}
          onChange={(event) => updateForm("password", event.target.value)}
          className="w-full rounded-2xl border border-white/10 bg-[#081018] px-4 py-3 text-white outline-none transition placeholder:text-zinc-500 focus:border-[#8db649]/50"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-[0.25em] text-[#b9d48a]">
            Contact
          </label>
          <input
            type="tel"
            placeholder="09171234567"
            required
            pattern="[0-9]{11}"
            value={form.contactNumber}
            onChange={(event) => updateForm("contactNumber", event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-[#081018] px-4 py-3 text-white outline-none transition placeholder:text-zinc-500 focus:border-[#8db649]/50"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-[0.25em] text-[#b9d48a]">
            Age
          </label>
          <input
            type="number"
            min="1"
            placeholder="21"
            required
            value={form.age}
            onChange={(event) => updateForm("age", event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-[#081018] px-4 py-3 text-white outline-none transition placeholder:text-zinc-500 focus:border-[#8db649]/50"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-[0.25em] text-[#b9d48a]">
            Role
          </label>
          <select
            value={form.role}
            onChange={(event) => updateForm("role", event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-[#081018] px-4 py-3 text-white outline-none transition focus:border-[#8db649]/50"
          >
            <option>Viewer</option>
            <option>Editor</option>
            <option>Admin</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-[0.25em] text-[#b9d48a]">
            Gender
          </label>
          <select
            value={form.gender}
            onChange={(event) => updateForm("gender", event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-[#081018] px-4 py-3 text-white outline-none transition focus:border-[#8db649]/50"
          >
            <option>Female</option>
            <option>Male</option>
          </select>
        </div>
      </div>

      {error && (
        <p className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {error}
        </p>
      )}

      {message && (
        <p className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
          {message}
        </p>
      )}

      <button
        type="submit"
        className="w-full rounded-xl bg-[#8db649] px-6 py-3 text-xs font-bold uppercase tracking-[0.24em] text-black transition hover:bg-[#7aa63c]"
      >
        Sign Up
      </button>

      <p className="text-sm leading-7 text-zinc-400">
        Already have an account?{" "}
        <Link
          to="/signin"
          className="font-semibold text-[#b9d48a] hover:text-white"
        >
          Sign in here
        </Link>
      </p>
    </form>
  );
};

export default SignUpPage;
