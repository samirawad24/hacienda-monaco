import { footer, links, nav } from "@/content/site";

const socials = [
  { href: links.instagram, label: "Instagram" },
  { href: links.facebook, label: "Facebook" },
  { href: links.youtube, label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-mist/10 bg-night px-5 py-16 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 font-display text-lg text-gold-light">
              M
            </span>
            <span className="font-display text-xl text-cream">Hacienda Mónaco</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-mist/70">
            {footer.tagline}
          </p>
          <p className="mt-4 text-sm text-mist/60">{footer.location}</p>
        </div>

        <div className="md:justify-self-center">
          <h3 className="mb-4 text-xs uppercase tracking-[0.25em] text-gold-light">
            Explorar
          </h3>
          <ul className="space-y-2.5">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm text-mist/70 transition hover:text-gold-light"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:justify-self-end">
          <h3 className="mb-4 text-xs uppercase tracking-[0.25em] text-gold-light">
            Síguenos
          </h3>
          <ul className="space-y-2.5">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-mist/70 transition hover:text-gold-light"
                >
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-mist/70 transition hover:text-gold-light"
              >
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-7xl border-t border-mist/10 pt-6 text-center text-xs text-mist/50">
        {footer.rights}
      </div>
    </footer>
  );
}
