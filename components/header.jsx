"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/posts", label: "Posts" },
  { href: "/login", label: "Longin" },
];
const Header = () => {
  const pathname = usePathname();

  return (
    <header
      className="flex h-16 items-center justify-between border-b
            border-zinc-200 px-4 sm:px-6"
    >
      <Link href="/" className="text-lg font-bold tracking-tight text-zinc-900">
        Next Blog
      </Link>

      <nav
        className="flex items-center gap-4 text-lg font-bold
              text-zinc-950"
      >
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname === href ? "page" : undefined}
            className="text-zinc-950 transition-colors hover:text-[#1D4ED8] aria-[current=page]:text-[#1D4ED8]"
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
};

export default Header;
