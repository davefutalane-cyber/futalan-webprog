const AuthLayout = ({ title, subtitle, children }) => {
  return (
    <section className="mx-auto max-w-7xl">
      <div className="grid gap-8 lg:grid-cols-2 lg:items-stretch">
        <div className="flex min-h-[520px] flex-col justify-between overflow-hidden rounded-[28px] border border-white/10 bg-[#081018]/90 shadow-xl">
          <div className="p-8 md:p-10">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.38em] text-[#b9d48a]">
              Corporate Access
            </p>

            <h1 className="max-w-[540px] text-4xl font-black leading-[1.08] text-white md:text-[3.7rem]">
              {title}
            </h1>

            <div className="mt-8 max-w-[560px] space-y-5 text-[15px] leading-9 text-zinc-300">
              <p>{subtitle}</p>
            </div>
          </div>

          <div className="relative min-h-[260px] border-t border-white/10">
            <div className="absolute inset-0 bg-gradient-to-t from-[#081018] via-[#081018]/35 to-transparent" />
            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80"
              alt="Corporate office workspace"
              className="h-full w-full object-cover"
            />

            <div className="absolute bottom-0 left-0 right-0 p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#d8e6b7]">
                Executive Network
              </p>
              <p className="mt-2 max-w-md text-sm leading-7 text-zinc-200">
                Secure access to reporting, dashboard monitoring, and user
                management within the Lex Luthor Corporation interface.
              </p>
            </div>
          </div>
        </div>

        <div className="flex min-h-[520px] items-center rounded-[28px] border border-white/10 bg-[#081018]/90 p-6 shadow-xl md:p-8">
          <div className="w-full rounded-[24px] border border-white/10 bg-[#0b1520]/90 p-6 shadow-lg md:p-8">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AuthLayout;
