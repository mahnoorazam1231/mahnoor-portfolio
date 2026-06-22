const channels = [
  { label: "Email", value: "mahnoorazam90@gmail.com", href: "mailto:mahnoorazam90@gmail.com" },
  { label: "Phone", value: "+92 333 4315483", href: "tel:+923334315483" },
  { label: "LinkedIn", value: "linkedin.com/in/mahnoorazam", href: "https://linkedin.com/in/mahnoorazam" },
  { label: "GitHub", value: "github.com/mahnoorazam", href: "https://github.com/mahnoorazam" },
];

export default function Contact() {
  function handleSubmit(e) {
    e.preventDefault();
    // UI only for now — wire this up to a form service (e.g. Formspree)
    // or a backend endpoint once one exists.
    alert("Thanks for reaching out! This form is UI-only for now — please email me directly.");
  }

  return (
    <section id="contact" className="section-line px-6 py-24 max-w-6xl mx-auto">
      <div className="grid md:grid-cols-[0.8fr_1.2fr] gap-12">
        <div>
          <p className="eyebrow mb-4">Contact</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold leading-tight mb-6">
            Have a project in mind?
            <br /> Let's talk.
          </h2>
          <p className="text-muted leading-relaxed mb-8">
            I'm currently open to internships, freelance design or
            development work, and collaborations. Reach out through
            whichever channel works for you.
          </p>

          <ul className="space-y-3">
            {channels.map((c) => (
              <li key={c.label} className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-mint w-16 shrink-0">
                  {c.label}
                </span>
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noreferrer" : undefined}
                  className="text-paper hover:text-amber transition-colors break-all"
                >
                  {c.value}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="bg-panel border border-line rounded-2xl p-6 sm:p-8 space-y-5">
          <div>
            <label htmlFor="name" className="font-mono text-xs text-muted block mb-2">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              placeholder="Your name"
              className="w-full bg-ink border border-line rounded-lg px-4 py-3 text-sm text-paper placeholder:text-muted/60 focus:border-amber outline-none transition-colors"
            />
          </div>

          <div>
            <label htmlFor="email" className="font-mono text-xs text-muted block mb-2">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="you@example.com"
              className="w-full bg-ink border border-line rounded-lg px-4 py-3 text-sm text-paper placeholder:text-muted/60 focus:border-amber outline-none transition-colors"
            />
          </div>

          <div>
            <label htmlFor="message" className="font-mono text-xs text-muted block mb-2">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              placeholder="Tell me a bit about your project..."
              className="w-full bg-ink border border-line rounded-lg px-4 py-3 text-sm text-paper placeholder:text-muted/60 focus:border-amber outline-none transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-amber text-ink font-mono text-sm px-6 py-3 rounded-lg hover:bg-amber-soft transition-colors"
          >
            Send message
          </button>
        </form>
      </div>
    </section>
  );
}
