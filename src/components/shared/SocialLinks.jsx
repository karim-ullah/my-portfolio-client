const SocialLinks = ({ socials, className = "", iconOnly = false }) => {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {socials.map((social) => {
        const Icon = social.icon;

        if (!social.href) {
          return (
            <span
              key={social.label}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 text-sm font-medium text-slate-500"
              aria-disabled="true"
              title={`Replace ${social.placeholder}`}
            >
              <Icon aria-hidden="true" />
              {iconOnly ? <span className="sr-only">{social.label}</span> : social.label}
            </span>
          );
        }

        return (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 text-sm font-medium text-slate-300 outline-none transition hover:border-sky-400/50 hover:text-white focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <Icon aria-hidden="true" />
            {iconOnly ? <span className="sr-only">{social.label}</span> : social.label}
          </a>
        );
      })}
    </div>
  );
};

export default SocialLinks;
