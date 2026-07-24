import SocialLinks from "@/components/shared/SocialLinks";
import { navLinks, profile, socials } from "@/data/portfolio";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <div className="border-t border-white/10 bg-slate-950 py-10">
      <div className="container grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <h2 className="text-xl font-bold text-white">{profile.name}</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
            Full-Stack Developer building fast and scalable web products.
          </p>
          <p className="mt-4 text-sm text-slate-500">
            © {year} {profile.name}. All rights reserved.
          </p>
        </div>

        <div className="flex flex-col gap-5 md:items-end">
          <nav className="flex flex-wrap gap-x-4 gap-y-2" aria-label="Footer navigation">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="rounded-md text-sm font-medium text-slate-400 outline-none transition hover:text-white focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <SocialLinks socials={socials} iconOnly />
          <a
            href="#home"
            className="w-fit rounded-md text-sm font-medium text-sky-300 outline-none transition hover:text-white focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            Back to top
          </a>
        </div>
      </div>
    </div>
  );
};

export default Footer;
