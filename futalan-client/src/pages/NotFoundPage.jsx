import { Link, useRouteError } from "react-router-dom";

const NotFoundPage = () => {
  const error = useRouteError();

  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <div className="w-full max-w-2xl rounded-[28px] border border-white/10 bg-[#081018]/90 p-10 text-center shadow-xl">
        <p className="text-sm font-semibold uppercase tracking-[0.38em] text-[#b9d48a]">
          Error 404
        </p>

        <h1 className="mt-4 text-5xl font-black text-white">
          Page Not Found
        </h1>

        <p className="mt-5 text-base leading-8 text-zinc-300">
          The page you are trying to access does not exist, may have been moved,
          or the link might be broken.
        </p>

        {error?.statusText || error?.message ? (
          <p className="mt-3 text-sm text-zinc-500">
            {error.statusText || error.message}
          </p>
        ) : null}

        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex rounded-full border border-[#8db649] px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#dce7c4] transition hover:bg-[#8db649] hover:text-black"
          >
            Back Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;