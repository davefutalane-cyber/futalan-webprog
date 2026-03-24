const Logo = () => {
  return (
    <div className="flex items-center gap-4">
      <div className="lex-panel-soft lex-border-green flex h-16 w-16 items-center justify-center rounded-xl p-2">
        <svg
          viewBox="0 0 100 100"
          className="h-full w-full object-contain"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Lex Corp inspired logo"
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

            <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow
                dx="0"
                dy="0"
                stdDeviation="2"
                floodColor="#8db649"
                floodOpacity="0.28"
              />
            </filter>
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
            filter="url(#softGlow)"
          />

          <path
            d="M39 34 L57 24 L57 34 L39 44 Z"
            fill="#95b85a"
            opacity="0.9"
          />
        </svg>
      </div>

      <div className="min-w-0">
        <h1 className="lex-title truncate text-lg font-extrabold text-zinc-100">
          Lex Luthor Corporation
        </h1>
        <p className="truncate text-xs uppercase tracking-[0.35em] text-[#9fb57a]">
          Executive Systems Division
        </p>
      </div>
    </div>
  );
};

export default Logo;