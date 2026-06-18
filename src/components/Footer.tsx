import profile from "../data/profile.json"

const socials = [
  { label: "GitHub", href: profile.social.github, icon: "github" },
  { label: "LinkedIn", href: profile.social.linkedin, icon: "linkedin" },
  { label: "Instagram", href: profile.social.instagram, icon: "instagram" },
  { label: "Discord", href: profile.social.discord, icon: "discord" },
]

function iconPath(name: string) {
  return `https://cdn.simpleicons.org/${name}/a1a1aa`
}

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted">
          &copy; {new Date().getFullYear()} {profile.name} — Construido con React + TypeScript
        </p>
        <div className="flex items-center gap-4">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="text-muted hover:text-ink transition-colors"
            >
              <img src={iconPath(s.icon)} alt="" width={18} height={18} loading="lazy" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
