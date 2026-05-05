const AboutPage = () => {
  return (
    <section className="mx-auto max-w-7xl space-y-10">
      <div className="grid gap-8 lg:grid-cols-2 lg:items-stretch">
        <div className="flex min-h-[420px] flex-col justify-between rounded-[28px] border border-white/10 bg-[#081018]/90 p-8 shadow-xl md:p-10">
          <div>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.38em] text-[#b9d48a]">
              About Lex Corp
            </p>

            <h1 className="max-w-[540px] text-4xl font-black leading-[1.08] text-white md:text-[3.7rem]">
              A corporate technology brand built on precision and control
            </h1>

            <div className="mt-8 max-w-[560px] space-y-5 text-[15px] leading-9 text-zinc-300">
              <p>
                Lex Corp represents a high-level technology enterprise
                aesthetic. The design language is sleek, calculated, and
                futuristic, combining dark surfaces, blue energy accents, and
                structured layouts that communicate intelligence, authority, and
                innovation.
              </p>

              <p>
                This project applies React and Tailwind CSS to produce a website
                that feels like the digital identity of a major science and
                technology corporation.
              </p>
            </div>
          </div>
        </div>

        <div className="min-h-[420px] overflow-hidden rounded-[28px] border border-white/10 bg-[#081018]/90 shadow-xl">
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80"
            alt="Corporate technology office"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-[24px] border border-white/10 bg-[#081018]/90 p-6 shadow-lg">
          <h2 className="mb-4 text-2xl font-bold text-white">Mission</h2>
          <p className="text-lg leading-9 text-zinc-300">
            To develop advanced interfaces that reflect innovation, authority,
            and world-class digital engineering.
          </p>
        </div>

        <div className="rounded-[24px] border border-white/10 bg-[#081018]/90 p-6 shadow-lg">
          <h2 className="mb-4 text-2xl font-bold text-white">Vision</h2>
          <p className="text-lg leading-9 text-zinc-300">
            To lead the next generation of intelligent digital systems through
            strategic design and futuristic user experiences.
          </p>
        </div>

        <div className="rounded-[24px] border border-white/10 bg-[#081018]/90 p-6 shadow-lg">
          <h2 className="mb-4 text-2xl font-bold text-white">Objective</h2>
          <p className="text-lg leading-9 text-zinc-300">
            To present a refined corporate technology website using modern
            frontend tools and a cinematic high-tech brand identity.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;