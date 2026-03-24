const articles = [
  {
    title: "Corporate Intelligence Systems",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80",
    text: "Modern enterprise platforms rely on intelligence, visual precision, and disciplined performance to maintain control across digital operations.",
  },
  {
    title: "Precision Interface Architecture",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=80",
    text: "Structured interface architecture improves maintainability, strengthens user flow, and creates more scalable design systems.",
  },
  {
    title: "Executive Technology Identity",
   image:
  "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80",
    text: "A strong corporate identity is built through controlled color systems, disciplined spacing, and refined visual hierarchy.",
  },
  {
    title: "Building a High-Tech Brand Presence",
    image:
      "https://images.unsplash.com/photo-1496171367470-9ed9a91ea931?auto=format&fit=crop&w=1400&q=80",
    text: "Professional digital presence comes from sharp typography, dark layered surfaces, and restrained accents that feel premium and authoritative.",
  },
];

const ArticlePage = () => {
  return (
    <div className="space-y-8">
      <section className="lex-panel rounded-2xl p-8">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#7faa3b]/30 bg-[#7faa3b]/10 px-3 py-1">
          <span className="h-2 w-2 rounded-full bg-[#8db649]" />
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#b7cf8d]">
            Research Archive Active
          </span>
        </div>

        <p className="text-sm uppercase tracking-[0.35em] text-[#9fb57a]">
          Executive Archive
        </p>

        <h1 className="mt-3 text-4xl font-black text-white">
          Technology, strategy, and corporate systems insight
        </h1>

        <p className="mt-4 max-w-3xl leading-8 text-zinc-300">
          This archive presents articles aligned with the Lex Corp identity:
          darker surfaces, controlled structure, and professional enterprise
          aesthetics built for executive-level digital presentation.
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        {articles.map((article) => (
          <article
            key={article.title}
            className="lex-panel overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1"
          >
            <div className="overflow-hidden border-b border-white/5">
              <img
                src={article.image}
                alt={article.title}
                className="h-64 w-full object-cover opacity-75"
              />
            </div>

            <div className="p-6">
              <div className="mb-4 inline-block rounded-full border border-[#7faa3b]/20 bg-[#7faa3b]/10 px-3 py-1 text-[11px] uppercase tracking-[0.28em] text-[#b7cf8d]">
                Internal Research
              </div>

              <h2 className="text-2xl font-black leading-tight text-white">
                {article.title}
              </h2>

              <p className="mt-4 leading-8 text-zinc-300">{article.text}</p>

              <button className="mt-6 rounded-lg border border-[#7faa3b]/30 bg-[#7faa3b]/10 px-5 py-3 text-sm font-bold uppercase tracking-[0.2em] text-[#d7e8b5] transition hover:bg-[#7faa3b]/20">
                Access File
              </button>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
};

export default ArticlePage;