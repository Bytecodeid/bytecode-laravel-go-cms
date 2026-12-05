import { useEffect, useState } from 'react';

const NAV_LINKS = [
    { href: '#home', label: 'Beranda' },
    { href: '#services', label: 'Solusi Kami' },
    { href: '#about', label: 'Tentang Kami' },
    { href: '#clients', label: 'Project' },
    { href: '#blog', label: 'Blog' },
];

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    useEffect(() => {
        if (!mobileMenuOpen) {
            return;
        }

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setMobileMenuOpen(false);
            }
        };

        document.body.classList.add('overflow-hidden');
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.classList.remove('overflow-hidden');
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [mobileMenuOpen]);

    const closeMenu = () => setMobileMenuOpen(false);

    return (
        <>
            <header
                id="site-header"
                className={`sticky top-0 z-50 w-full bg-white py-4 transition-all duration-300 ${
                    scrolled ? 'shadow-lg' : 'md:py-8'
                }`}
            >
                <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-4 md:px-8">
                    <a href="#home" className="inline-flex items-center gap-2.5" aria-label="logo">
                        <img src="/img/logo/Bytecode.png" alt="Bytecode Logo" className="h-10 w-auto md:h-12" />
                    </a>

                    <nav className="hidden gap-12 lg:flex">
                        {NAV_LINKS.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                className="text-lg font-semibold text-gray-600 transition hover:text-brand"
                            >
                                {item.label}
                            </a>
                        ))}
                    </nav>

                    <div className="flex items-center gap-4">
                        <a
                            href="#footer"
                            className="hidden rounded-lg bg-brand px-8 py-3 text-center text-sm font-semibold text-white transition hover:bg-brand-hover md:text-base lg:inline-block"
                        >
                            Hubungi Kami
                        </a>

                        <button
                            id="menu-open"
                            type="button"
                            onClick={() => setMobileMenuOpen(true)}
                            aria-expanded={mobileMenuOpen}
                            aria-controls="mobile-menu"
                            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-gray-100 px-4 py-2.5 text-sm font-bold text-gray-700 hover:bg-gray-200 lg:hidden"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-6 w-6"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                                    clipRule="evenodd"
                                />
                            </svg>
                            Menu
                        </button>
                    </div>
                </div>
            </header>

            <div
                id="mobile-menu"
                className={`fixed inset-0 z-[60] flex transition-transform duration-300 ease-in-out lg:hidden ${
                    mobileMenuOpen ? 'translate-x-0' : 'pointer-events-none translate-x-full'
                }`}
                aria-hidden={!mobileMenuOpen}
            >
                <div id="menu-backdrop" onClick={closeMenu} className="fixed inset-0 bg-black/50 backdrop-blur-sm" />

                <div className="relative ml-auto flex h-full w-full max-w-sm grow flex-col bg-white p-8 shadow-2xl">
                    <div className="mb-12 flex items-center justify-between">
                        <img src="/img/logo/Bytecode.png" alt="Bytecode Logo" className="h-10 w-auto" />
                        <button
                            id="menu-close"
                            type="button"
                            onClick={closeMenu}
                            className="cursor-pointer rounded-full p-2 text-gray-500 hover:bg-gray-100"
                            aria-label="Tutup menu"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-8 w-8"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                        </button>
                    </div>

                    <nav className="flex flex-col gap-6">
                        {NAV_LINKS.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                onClick={closeMenu}
                                className="text-2xl font-bold text-gray-800 transition hover:text-brand"
                            >
                                {item.label}
                            </a>
                        ))}
                    </nav>

                    <div className="mt-auto flex flex-col gap-4">
                        <a
                            href="#footer"
                            onClick={closeMenu}
                            className="rounded-xl bg-brand px-8 py-4 text-center text-lg font-bold text-white shadow-lg shadow-brand/20"
                        >
                            Hubungi Kami
                        </a>
                    </div>
                </div>
            </div>
        </>
    );
}
