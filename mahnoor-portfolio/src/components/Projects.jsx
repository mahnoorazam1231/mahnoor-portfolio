const projects = [
  {
    title: "Agent-Based Modeling for AI Simulations",
    description:
      "Simulated decision-making and interaction patterns between autonomous agents, turning core AI coursework into a working, visual simulation.",
    tags: ["Python", "Agent-Based Modeling"],
    pattern: "from-mint/20 via-ink to-ink",
    github: "https://github.com/mahnoorazam/agent-based-modeling",
    live: null,
  },
  {
    title: "Real-Time Object Tracking with OpenCV",
    description:
      "A real-time object detection and tracking pipeline covering frame processing, contour detection, and tracking algorithms.",
    tags: ["Python", "OpenCV"],
    pattern: "from-amber/20 via-ink to-ink",
    github: "https://github.com/mahnoorazam/opencv-object-tracking",
    live: null,
  },
  {
    title: "Crown Beds UK — E-commerce Website",
    description:
      "Designed and developed a responsive e-commerce site for a UK-based furniture retailer, from layout to storefront polish.",
    tags: ["React", "E-commerce", "UI/UX"],
    pattern: "from-mint/15 via-ink to-ink",
    github: "https://github.com/mahnoorazam/crown-beds-uk",
    live: "https://crownbedsuk.com",
  },
  {
    title: "Glowing Impulse — Business Website",
    description:
      "Built a modern, responsive business website for a EU-based client, with a focus on clean UI and fast performance.",
    tags: ["React", "Responsive Design"],
    pattern: "from-amber/15 via-ink to-ink",
    github: "https://github.com/mahnoorazam/glowing-impulse",
    live: "https://glowingimpulse.eu",
  },
];

function ProjectVisual({ pattern, title }) {
  return (
    <div
      className={`h-44 rounded-xl bg-gradient-to-br ${pattern} border border-line flex items-center justify-center`}
    >
      <span className="font-mono text-xs text-muted px-4 text-center">
        {title.split(" — ")[0]}
      </span>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section-line px-6 py-24 max-w-6xl mx-auto">
      <p className="eyebrow mb-4">Projects</p>
      <h2 className="font-display text-3xl md:text-4xl font-semibold mb-12 max-w-2xl">
        A few things I've built and shipped.
      </h2>

      <div className="grid sm:grid-cols-2 gap-6">
        {projects.map((p) => (
          <article
            key={p.title}
            className="bg-panel border border-line rounded-2xl p-5 flex flex-col gap-4 hover:border-mint/60 transition-colors"
          >
            <ProjectVisual pattern={p.pattern} title={p.title} />

            <div>
              <h3 className="font-display text-lg font-semibold mb-2">
                {p.title}
              </h3>
              <p className="text-muted text-sm leading-relaxed">
                {p.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="font-mono text-[11px] uppercase tracking-wide text-mint border border-mint/30 rounded-full px-2.5 py-1"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex gap-3 mt-auto pt-2">
              <a
                href={p.github}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs border border-line rounded-full px-4 py-2 hover:border-amber hover:text-amber transition-colors"
              >
                View on GitHub
              </a>
              {p.live && (
                <a
                  href={p.live}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-xs border border-line rounded-full px-4 py-2 hover:border-mint hover:text-mint transition-colors"
                >
                  Live site
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
