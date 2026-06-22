const socials = [
  { label: "GitHub", href: "https://github.com/mahnoorazam" },
  { label: "LinkedIn", href: "https://linkedin.com/in/mahnoorazam" },
  { label: "Instagram", href: "https://instagram.com/mahnoorazam1231" },
  { label: "Email", href: "mailto:mahnoorazam90@gmail.com" },
];

export default function Footer() {
  return (
    <footer className="section-line px-6 py-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-muted text-sm font-mono">
          © {new Date().getFullYear()} Mahnoor Azam. All rights reserved.
        </p>
        <ul className="flex items-center gap-6">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={s.href.startsWith("http") ? "noreferrer" : undefined}
                className="text-muted text-sm hover:text-amber transition-colors"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
