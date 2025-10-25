import Link from 'next/link';
import Image from 'next/image';
import { Menu } from 'lucide-react';

const navLinks = [
  { label: 'Docs', href: 'https://hub.guardrailsai.com', external: true },
  { label: 'API', href: '/blog', external: false },
  { label: 'Support', href: '/docs', external: false },
];

const socialLinks = [
  {
    href: 'https://github.com/guardrails-ai/guardrails',
    src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/a1cf2c17-b21e-4987-b986-b62b1dfba64c-guardrailsai-com/assets/svgs/github_2e165451-1.svg',
    alt: 'GitHub logo',
    width: 24,
    height: 24,
  },
  {
    href: 'https://discord.gg/kVZEnR4WQK',
    src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/a1cf2c17-b21e-4987-b986-b62b1dfba64c-guardrailsai-com/assets/svgs/discord_a20276f8-2.svg',
    alt: 'Discord logo',
    width: 30,
    height: 24,
  },
];

const Navigation = () => {
  const linkClass =
    'text-lg font-normal text-red-600 hover:opacity-80 transition-opacity';

  return (
    <nav className="flex justify-between items-center py-6 px-6 lg:px-12 xl:px-24 w-full bg-black border-b border-red-600/50">
      <Link href="/">
        <Image
          src="/favicon.png"
          alt="Guardrail Sentinel Logo"
          width={80}
          height={32}
        />
      </Link>

      <div className="hidden lg:flex items-center gap-6 xl:gap-12">
        <ul className="flex items-center gap-6 xl:gap-16">
          {navLinks.map((link) =>
            link.external ? (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {link.label}
                </a>
              </li>
            ) : (
              <li key={link.label}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            )
          )}
        </ul>

        <div className="w-px h-6 bg-red-600/50"></div>

        <ul className="flex items-center gap-6 xl:gap-8">
          {socialLinks.map((social) => (
            <li key={social.alt}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
              >
                <Image
                  src={social.src}
                  alt={social.alt}
                  width={social.width}
                  height={social.height}
                />
              </a>
            </li>
          ))}

          <li>
            <a
              href="/api/auth/login"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-red-600 text-black text-base font-medium transition-all hover:brightness-95 px-6 py-3"
            >
              Log in
            </a>
          </li>
        </ul>
      </div>

      <div className="lg:hidden">
        <button aria-label="Open menu" className="p-2">
          <Menu className="h-6 w-6 text-red-600" />
        </button>
      </div>
    </nav>
  );
};

export default Navigation;
