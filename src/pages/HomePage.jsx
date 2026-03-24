import { Link } from "react-router-dom";

const stats = [
  { label: "Active Systems", value: "24+" },
  { label: "Global Sectors", value: "12" },
  { label: "Core Divisions", value: "36" },
  { label: "Strategic Clients", value: "08" },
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
    <div className="space-y-10">
      <section className="grid gap-8 lg:grid-cols-2">
        <div className="lex-panel rounded-2xl p-8">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#7faa3b]/30 bg-[#7faa3b]/10 px-3 py-1">
            <span className="h-2 w-2 rounded-full bg-[#8db649]" />
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#b7cf8d]">
              Corporate Systems Online
            </span>
          </div>

          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-[#9fb57a]">
            Lex Corp Initiative
          </p>

          <h1 className="mb-5 text-4xl font-black leading-tight text-white md:text-6xl">
            Strategic systems for executive intelligence.
          </h1>

          <p className="mb-8 max-w-xl text-base leading-8 text-zinc-300">
            Lex Corp presents a controlled corporate interface shaped by dark
            graphite surfaces, steel-toned details, and restrained green system
            accents. The result is a futuristic identity that feels powerful,
            refined, and comfortable to look at.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/about"
              className="lex-button-primary rounded-lg px-6 py-3 text-sm font-bold uppercase tracking-[0.2em] transition"
            >
              Explore Division
            </Link>

            <Link
              to="/articles"
              className="lex-button-secondary rounded-lg px-6 py-3 text-sm font-bold uppercase tracking-[0.2em] transition"
            >
              Research Archive
            </Link>
          </div>
        </div>

        <div className="lex-panel overflow-hidden rounded-2xl">
          <img
            src="https://images.unsplash.com/photo-1516321165247-4aa89a48be28?auto=format&fit=crop&w=1400&q=80"
            alt="Corporate control room"
            className="h-full min-h-[360px] w-full object-cover opacity-70"
          />
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        {stats.map((item) => (
          <div key={item.label} className="lex-panel rounded-2xl p-6">
            <p className="text-4xl font-black text-white">{item.value}</p>
            <p className="mt-3 text-sm uppercase tracking-[0.28em] text-[#9fb57a]">
              {item.label}
            </p>
          </div>
        ))}
      </section>

      <section className="space-y-5">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-[#9fb57a]">
            Core Advantages
          </p>
          <h2 className="mt-2 text-3xl font-black text-white">
            A colder and more executive design direction
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="lex-panel rounded-2xl p-6 transition hover:-translate-y-1"
            >
              <div className="mb-5 h-1 w-20 rounded-full bg-[#7faa3b]" />
              <h3 className="text-xl font-bold text-white">{feature.title}</h3>
              <p className="mt-4 leading-8 text-zinc-300">{feature.text}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;