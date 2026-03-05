"use client";

import { useState } from "react";
import Link from "next/link";

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-md">
            <div className="mx-auto flex h-14 max-w-[1800px] items-center justify-between px-4 md:px-6">
                {/* Logo */}
                <Link href="/" className="text-lg font-semibold tracking-tight text-gray-900">
                    Frezyn
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden items-center gap-8 md:flex">
                    <Link
                        href="/"
                        className="text-xs font-medium uppercase tracking-widest text-gray-500 transition-colors hover:text-gray-900"
                    >
                        Catalog
                    </Link>
                    <Link
                        href="/"
                        className="text-xs font-medium uppercase tracking-widest text-gray-500 transition-colors hover:text-gray-900"
                    >
                        Lookbook
                    </Link>
                    <Link
                        href="/"
                        className="text-xs font-medium uppercase tracking-widest text-gray-500 transition-colors hover:text-gray-900"
                    >
                        Collections
                    </Link>
                    <Link
                        href="/"
                        className="text-xs font-medium uppercase tracking-widest text-gray-500 transition-colors hover:text-gray-900"
                    >
                        About
                    </Link>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="flex h-8 w-8 items-center justify-center md:hidden"
                    aria-label="Toggle menu"
                >
                    <div className="flex flex-col gap-1">
                        <span
                            className={`block h-px w-5 bg-gray-900 transition-all duration-300 ${menuOpen ? "translate-y-[3px] rotate-45" : ""
                                }`}
                        />
                        <span
                            className={`block h-px w-5 bg-gray-900 transition-all duration-300 ${menuOpen ? "-translate-y-[2px] -rotate-45" : ""
                                }`}
                        />
                    </div>
                </button>
            </div>

            {/* Mobile Nav */}
            <div
                className={`overflow-hidden border-t border-gray-200 bg-white transition-all duration-300 md:hidden ${menuOpen ? "max-h-64" : "max-h-0 border-t-0"
                    }`}
            >
                <nav className="flex flex-col px-4 py-4">
                    <Link
                        href="/"
                        onClick={() => setMenuOpen(false)}
                        className="py-3 text-sm font-medium uppercase tracking-widest text-gray-500 transition-colors hover:text-gray-900"
                    >
                        Catalog
                    </Link>
                    <Link
                        href="/"
                        onClick={() => setMenuOpen(false)}
                        className="py-3 text-sm font-medium uppercase tracking-widest text-gray-500 transition-colors hover:text-gray-900"
                    >
                        Lookbook
                    </Link>
                    <Link
                        href="/"
                        onClick={() => setMenuOpen(false)}
                        className="py-3 text-sm font-medium uppercase tracking-widest text-gray-500 transition-colors hover:text-gray-900"
                    >
                        Collections
                    </Link>
                    <Link
                        href="/"
                        onClick={() => setMenuOpen(false)}
                        className="py-3 text-sm font-medium uppercase tracking-widest text-gray-500 transition-colors hover:text-gray-900"
                    >
                        About
                    </Link>
                </nav>
            </div>
        </header>
    );
}
