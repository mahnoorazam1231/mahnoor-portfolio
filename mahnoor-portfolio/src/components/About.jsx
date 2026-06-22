const education = [
  {
    degree: "BS, Artificial Intelligence",
    school: "COMSATS University Islamabad — Lahore Campus",
    period: "2024 — Present",
  },
  {
    degree: "Intermediate",
    school: "Punjab Group of Colleges, Bahawalpur",
    period: "2021 — 2023",
  },
  {
    degree: "Matriculation",
    school: "Army Public School, Bahawalpur",
    period: "2018 — 2020",
  },
];

export default function About() {
  return (
    <section id="about" className="section-line px-6 py-24 max-w-6xl mx-auto">
      <div className="grid md:grid-cols-[0.8fr_1.2fr] gap-12">
        <div>
          <p className="eyebrow mb-4">About me</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold leading-tight">
            Equal parts AI student,
            <br /> builder, and designer.
          </h2>
        </div>

        <div className="space-y-10">
          <p className="text-muted leading-relaxed">
            I'm an Artificial Intelligence student at COMSATS University,
            and alongside my degree I work as a freelance graphic designer
            and MERN stack developer. I like the cross-section between the
            two worlds — exploring practical AI applications like
            agent-based modeling and OpenCV object tracking, then bringing
            that same attention to detail into clean, usable interfaces.
            I support my studies through freelance design and development
            work, and I'm always looking for the next real project to
            learn from.
          </p>

          <div>
            <h3 className="font-display text-lg font-semibold mb-4">
              Education
            </h3>
            <ul className="space-y-4">
              {education.map((e) => (
                <li
                  key={e.degree}
                  className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 border-b border-line pb-3"
                >
                  <div>
                    <p className="text-paper font-medium">{e.degree}</p>
                    <p className="text-muted text-sm">{e.school}</p>
                  </div>
                  <p className="font-mono text-xs text-mint shrink-0">
                    {e.period}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold mb-3">
              What I'm working toward
            </h3>
            <p className="text-muted leading-relaxed">
              Short term, I'm deepening my full-stack skills through hands-on
              internships and freelance client work. Longer term, I want to
              build a career where AI research and product engineering
              meet — designing systems that are technically sound and
              genuinely pleasant to use.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
