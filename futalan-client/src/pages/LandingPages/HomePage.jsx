import { Link } from "react-router-dom";

const stats = [
  { value: "24+", label: "Active Systems" },
  { value: "12", label: "Global Sectors" },
  { value: "36", label: "Core Divisions" },
  { value: "08", label: "Strategic Clients" },
];

const features = [
  {
    title: "Executive Control",
    text: "Lex Corp interfaces are built with a disciplined visual structure that reflects control, strategy, and authority.",
  },
  {
    title: "Precision Architecture",
    text: "Each component is arranged for consistency, maintainability, and a more refined enterprise-grade presentation.",
  },
  {
    title: "Corporate Futurism",
    text: "The design language is dark, minimal, and intelligent, using restrained accents instead of aggressive neon effects.",
  },
];

const HomePage = () => {
  return (
    <div className="space-y-7">
      <section className="grid gap-5 lg:grid-cols-[1fr_0.95fr]">
        <div className="rounded-[26px] border border-white/10 bg-[#081018]/90 p-6 shadow-xl md:p-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#8db649]/30 bg-[#8db649]/10 px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#b9d48a]">
            <span className="h-2 w-2 rounded-full bg-[#8db649]" />
            Corporate Systems Online
          </div>

          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.38em] text-[#b9d48a]">
            Lex Corp Initiative
          </p>

          <h1 className="mt-4 max-w-xl text-5xl font-black leading-[1.05] text-white md:text-6xl">
            Strategic systems for executive intelligence.
          </h1>

          <p className="mt-6 max-w-xl text-sm leading-9 text-zinc-300 md:text-base">
            Lex Corp presents a controlled corporate interface shaped by dark
            graphite surfaces, steel-toned details, and restrained green system
            accents. The result is a futuristic identity that feels powerful,
            refined, and comfortable to look at.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/articles">
              <button className="rounded-xl bg-[#8db649] px-6 py-3 text-xs font-bold uppercase tracking-[0.24em] text-black transition hover:bg-[#7aa63c]">
                Explore Division
              </button>
            </Link>

            <Link to="/about">
              <button className="rounded-xl border border-white/15 bg-transparent px-6 py-3 text-xs font-bold uppercase tracking-[0.24em] text-zinc-100 transition hover:border-[#8db649]/40 hover:bg-white/5">
                Research Archive
              </button>
            </Link>
          </div>
        </div>

        <div className="overflow-hidden rounded-[26px] border border-white/10 bg-[#081018]/90 shadow-xl">
          <img
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80"
            alt="Corporate workstation"
            className="h-full min-h-[420px] w-full object-cover"
          />
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.label}
            className="rounded-[22px] border border-white/10 bg-[#081018]/90 p-5 shadow-lg"
          >
            <h2 className="text-5xl font-black leading-none text-white">
              {item.value}
            </h2>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#b9d48a]">
              {item.label}
            </p>
          </div>
        ))}
      </section>

      <section className="space-y-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.38em] text-[#b9d48a]">
            Core Advantages
          </p>
          <h2 className="mt-2 text-4xl font-black leading-tight text-white">
            A colder and more executive design direction
          </h2>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-[22px] border border-white/10 bg-[#081018]/90 p-6 shadow-lg"
            >
              <h3 className="text-2xl font-bold text-white">{feature.title}</h3>
              <p className="mt-4 text-sm leading-8 text-zinc-300">
                {feature.text}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;