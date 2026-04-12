import { Link } from "react-router-dom";
import AuthLayout from "../../layouts/AuthLayout";

const SignUpPage = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <AuthLayout
      title="Create a new executive access account"
      subtitle="Register a new profile while preserving the same corporate visual identity from Lab Activity 3. This page fulfills the required sign up enhancement for Lab Activity 4."
    >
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
            placeholder="Enter your full name"
            required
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
            className="w-full rounded-2xl border border-white/10 bg-[#081018] px-4 py-3 text-white outline-none transition placeholder:text-zinc-500 focus:border-[#8db649]/50"
          />
        </div>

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
    </AuthLayout>
  );
};

export default SignUpPage;