"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
    { href: "/", label: "Cover", opacity: "opacity-75" },
    { href: "/intel", label: "Intel", opacity: "opacity-75" },
    { href: "/archives", label: "Archives", opacity: "opacity-70" },
    { href: "/network", label: "Network", opacity: "opacity-80" },
] as const;

export function Navbar() {
    const pathname = usePathname();

    return (
        <nav
            aria-label="Primary"
            className="shrink-0 uppercase tracking-widest md:sticky md:top-0 md:self-start"
        >
            {/*
              compact (<640): 2x2 tabs · medium (640–767): 4 tabs in a row ·
              expanded (768+): vertical binder tabs on the right edge
            */}
            <ul className="grid grid-cols-2 sm:grid-cols-4 md:flex md:flex-col md:items-center gap-1 md:gap-2 p-2 md:p-0 md:mt-24">
                {links.map(({ href, label, opacity }) => {
                    const active = pathname === href;
                    return (
                        <li key={href} className="flex">
                            <Link
                                href={href}
                                aria-current={active ? "page" : undefined}
                                className={`flex items-center gap-2 w-full md:w-40 min-h-11 border-t-2 p-2 text-base sm:text-lg md:text-xl border-foreground border-b-2 border-r-2 ${
                                    active
                                        ? "bg-redaction opacity-95 text-background"
                                        : `${opacity} hover:opacity-100 focus-visible:opacity-100`
                                }`}
                            >
                                {active && <span aria-hidden="true">&gt;</span>}
                                {label}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
