const Logo = () => {
  return (
    <div className="flex items-center gap-4">
      <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-[#9fb57a]/30 bg-[#0f1318] p-2 shadow-lg">
        <svg
          viewBox="0 0 100 100"
          className="h-full w-full object-contain"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Logo"
          role="img"
        >
          <defs>
            <linearGradient id="outerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#d7dde3" />
              <stop offset="50%" stopColor="#7b8792" />
              <stop offset="100%" stopColor="#2f353c" />
            </linearGradient>

            <linearGradient id="innerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a8c96a" />
              <stop offset="100%" stopColor="#5e7d2d" />
            </linearGradient>
          </defs>

          <rect
            x="8"
            y="8"
            width="84"
            height="84"
            rx="18"
            fill="#0f1318"
            stroke="#20262d"
            strokeWidth="2"
          />

          <path
            d="M28 24 L68 24 L68 34 L39 34 L39 68 L69 68 L69 78 L28 78 Z"
            fill="url(#outerGrad)"
          />

          <path
            d="M57 24 L76 24 L76 78 L57 78 L57 68 L66 68 L66 34 L57 34 Z"
            fill="url(#innerGrad)"
          />

          <path
            d="M39 34 L57 24 L57 34 L39 44 Z"
            fill="#95b85a"
            opacity="0.9"
          />
        </svg>
      </div>

      <div>
        <h1 className="text-2xl font-black uppercase tracking-[0.12em] text-zinc-100">
          Lex Luthor Corporation
        </h1>
        <p className="text-xs uppercase tracking-[0.35em] text-[#9fb57a]">
          Executive Systems Division
        </p>
      </div>
    </div>
  );
};

export default Logo;