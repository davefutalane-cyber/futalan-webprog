const AboutPage = () => {
  return (
    <div className="space-y-10">
      <section className="grid gap-8 lg:grid-cols-2">
        <div className="lex-panel rounded-2xl p-8">
         <p className="text-sm uppercase tracking-[0.35em] lex-accent">
  About Lex Corp
</p>

          <h1 className="mt-3 text-4xl font-black text-white">
            A corporate technology brand built on precision and control
          </h1>

          <p className="mt-5 leading-8 text-slate-300">
            Lex Corp represents a high-level technology enterprise aesthetic.
            The design language is sleek, calculated, and futuristic, combining
            dark surfaces, blue energy accents, and structured layouts that
            communicate intelligence, authority, and innovation.
          </p>

          <p className="mt-4 leading-8 text-slate-300">
            This project applies React and Tailwind CSS to produce a website
            that feels like the digital identity of a major science and
            technology corporation.
          </p>
        </div>

        <div className="lex-panel overflow-hidden rounded-2xl">
          <img
            src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1400&q=80"
            alt="Technology command center"
            className="h-full min-h-[340px] w-full object-cover opacity-80"
          />
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <div className="lex-panel rounded-2xl p-6">
          <h2 className="text-xl font-bold text-white">Mission</h2>
          <p className="mt-3 leading-7 text-slate-300">
            To develop advanced interfaces that reflect innovation, authority,
            and world-class digital engineering.
          </p>
        </div>

        <div className="lex-panel rounded-2xl p-6">
          <h2 className="text-xl font-bold text-white">Vision</h2>
          <p className="mt-3 leading-7 text-slate-300">
            To lead the next generation of intelligent digital systems through
            strategic design and futuristic user experiences.
          </p>
        </div>

        <div className="lex-panel rounded-2xl p-6">
          <h2 className="text-xl font-bold text-white">Objective</h2>
          <p className="mt-3 leading-7 text-slate-300">
            To present a refined corporate technology website using modern
            frontend tools and a cinematic high-tech brand identity.
          </p>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;