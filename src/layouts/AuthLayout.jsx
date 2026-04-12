const AuthLayout = ({ title, subtitle, children }) => {
  return (
    <section className="mx-auto max-w-7xl">
      <div className="grid gap-8 lg:grid-cols-2 lg:items-stretch">
        <div className="flex min-h-[520px] flex-col justify-between rounded-[28px] border border-white/10 bg-[#081018]/90 p-8 shadow-xl md:p-10">
          <div>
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