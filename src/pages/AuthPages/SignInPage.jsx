import { Link } from "react-router-dom";
import AuthLayout from "../../layouts/AuthLayout";

const SignInPage = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Signed in!");
  };

  return (
    <AuthLayout
      title="Secure sign in for executive systems"
      subtitle="Access the Lex Luthor Corporation interface using your secure account credentials."
    >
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
            className="w-full rounded-xl border border-white/10 bg-[#081018] px-4 py-3 text-white"
          />
        </div>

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
    </AuthLayout>
  );
};

export default SignInPage;