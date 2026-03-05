import Link from "next/link";

export default function Footer() {
    return (
        <footer className="border-t border-gray-200 bg-white">
            <div className="mx-auto max-w-[1800px] px-4 py-12 md:px-6">
                <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
                    {/* Brand */}
                    <div className="col-span-2 md:col-span-1">
                        <Link href="/" className="text-lg font-semibold tracking-tight text-gray-900">
                            Frezyn
                        </Link>
                        <p className="mt-3 max-w-xs text-xs leading-relaxed text-gray-500">
                            A curated visual catalog celebrating modern design, timeless
                            silhouettes, and the art of understated elegance.
                        </p>
                    </div>

                    {/* Collections */}
                    <div>
                        <h3 className="text-xs font-medium uppercase tracking-widest text-gray-900">
                            Collections
                        </h3>
                        <ul className="mt-4 space-y-2">
                            {["Spring / Summer", "Autumn / Winter", "Resort", "Pre-Fall"].map(
                                (label) => (
                                    <li key={label}>
                                        <Link
                                            href="/"
                                            className="text-xs text-gray-500 transition-colors hover:text-gray-900"
                                        >
                                            {label}
                                        </Link>
                                    </li>
                                )
                            )}
                        </ul>
                    </div>

                    {/* Explore */}
                    <div>
                        <h3 className="text-xs font-medium uppercase tracking-widest text-gray-900">
                            Explore
                        </h3>
                        <ul className="mt-4 space-y-2">
                            {["Lookbook", "Editorials", "Behind the Scenes", "Archive"].map(
                                (label) => (
                                    <li key={label}>
                                        <Link
                                            href="/"
                                            className="text-xs text-gray-500 transition-colors hover:text-gray-900"
                                        >
                                            {label}
                                        </Link>
                                    </li>
                                )
                            )}
                        </ul>
                    </div>

                    {/* Information */}
                    <div>
                        <h3 className="text-xs font-medium uppercase tracking-widest text-gray-900">
                            Information
                        </h3>
                        <ul className="mt-4 space-y-2">
                            {["About", "Contact", "Press", "Careers"].map((label) => (
                                <li key={label}>
                                    <Link
                                        href="/"
                                        className="text-xs text-gray-500 transition-colors hover:text-gray-900"
                                    >
                                        {label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom */}
                <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-6 md:flex-row">
                    <p className="text-[11px] tracking-wide text-gray-400">
                        © {new Date().getFullYear()} OJAN. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        {["Instagram", "Pinterest", "Twitter"].map((social) => (
                            <Link
                                key={social}
                                href="/"
                                className="text-[11px] tracking-wide text-gray-400 transition-colors hover:text-gray-900"
                            >
                                {social}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
