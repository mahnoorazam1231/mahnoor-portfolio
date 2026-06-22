import AgentNetwork from "./AgentNetwork";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-32 md:pt-40 pb-20 px-6 max-w-6xl mx-auto grid md:grid-cols-[1.1fr_0.9fr] gap-12 items-center"
    >
      <div>
        <p className="eyebrow mb-5">AI student · MERN developer · designer</p>
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.05] tracking-tight">
          Hi, I'm Mahnoor —
          <br />
          I build systems that{" "}
          <span className="text-mint">think</span> and interfaces that{" "}
          <span className="text-amber">feel right</span>.
        </h1>

        <p className="mt-6 text-muted text-base md:text-lg max-w-xl">
          A BS Artificial Intelligence student at COMSATS University Lahore,
          working across the MERN stack and freelance graphic design — with
          a growing focus on agent-based modeling and computer vision.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="bg-amber text-ink font-mono text-sm px-6 py-3 rounded-full hover:bg-amber-soft transition-colors"
          >
            View my work
          </a>
          <a
            href="#contact"
            className="border border-line text-paper font-mono text-sm px-6 py-3 rounded-full hover:border-mint hover:text-mint transition-colors"
          >
            Get in touch
          </a>
        </div>
      </div>

      <div className="relative">
        <div className="relative mx-auto w-56 h-56 md:w-72 md:h-72">
          <div className="absolute inset-0 rounded-full bg-panel border border-line overflow-hidden">
            <AgentNetwork />
          </div>
          <div className="absolute -bottom-3 -right-3 bg-ink border border-line rounded-2xl px-4 py-2">
            <p className="font-mono text-xs text-mint">● Open to internships</p>
          </div>
        </div>
        <p className="text-center text-muted text-xs mt-6 font-mono">
          live simulation — autonomous agents, drawn from my own
          agent-based modeling project
        </p>
      </div>
    </section>
  );
}
