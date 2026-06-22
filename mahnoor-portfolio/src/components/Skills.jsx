const skillGroups = [
  {
    label: "Frontend",
    skills: ["React.js", "Tailwind CSS", "JavaScript", "REST APIs"],
  },
  {
    label: "Backend",
    skills: ["Node.js", "Express.js", "MongoDB"],
  },
  {
    label: "AI & Tools",
    skills: ["Python", "OpenCV / Object Tracking", "Agent-Based Modeling", "Git & GitHub"],
  },
  {
    label: "Design",
    skills: ["Adobe Photoshop", "Adobe Illustrator", "Graphic Design"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section-line px-6 py-24 max-w-6xl mx-auto">
      <p className="eyebrow mb-4">Skills</p>
      <h2 className="font-display text-3xl md:text-4xl font-semibold mb-12 max-w-2xl">
        Tools I reach for, from model to markup.
      </h2>

      <div className="grid sm:grid-cols-2 gap-x-12 gap-y-10">
        {skillGroups.map((group) => (
          <div key={group.label}>
            <h3 className="font-mono text-xs uppercase tracking-widest text-mint mb-4">
              {group.label}
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="border border-line rounded-full px-4 py-2 text-sm text-paper hover:border-amber hover:text-amber transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
