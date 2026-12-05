import { Link, usePage } from '@inertiajs/react';
import { CheckCircle2, Menu, PanelLeft, X } from 'lucide-react';
import { type ReactNode, useEffect, useState } from 'react';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { ThemeToggle } from '@/components/admin/ThemeToggle';
import { HeaderUserActions } from '@/components/admin/UserDropdown';
import type { BreadcrumbItem, SharedProps } from '@/types/admin';

interface AdminLayoutProps {
    children: ReactNode;
    breadcrumbs?: BreadcrumbItem[];
}

export default function AdminLayout({ children, breadcrumbs = [{ label: 'Home' }] }: AdminLayoutProps) {
    const { auth, status } = usePage<SharedProps>().props;
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
    const [dismissedStatus, setDismissedStatus] = useState<string | null>(null);

    useEffect(() => {
        try {
            if (localStorage.getItem('sidebar-collapsed') === 'true') {
                setSidebarCollapsed(true);
            }
        } catch {
            // Ignore storage restrictions
        }
    }, []);

    function toggleSidebar() {
        setSidebarCollapsed((prev) => {
            const next = !prev;
            try {
                localStorage.setItem('sidebar-collapsed', String(next));
            } catch {
                // Ignore storage restrictions
            }
            return next;
        });
    }

    const activeStatus = typeof status === 'string' && status.length > 0 && status !== dismissedStatus ? status : null;

    return (
        <div className="flex min-h-screen flex-auto bg-gray-50 font-sans text-gray-600 antialiased dark:bg-gray-900 dark:text-gray-300">
            <AdminSidebar
                collapsed={sidebarCollapsed}
                mobileOpen={mobileDrawerOpen}
                onCloseMobile={() => setMobileDrawerOpen(false)}
            />

            {/* Main Wrapper */}
            <div className="flex min-w-0 flex-1 flex-col">
                {/* Sticky Top Header */}
                <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-6 md:px-8 dark:border-gray-700 dark:bg-gray-800">
                    {/* Header Start */}
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setMobileDrawerOpen(true)}
                            aria-label="Buka navigasi"
                            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700 focus:outline-none md:hidden dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
                        >
                            <Menu className="h-6 w-6" />
                        </button>

                        <button
                            type="button"
                            onClick={toggleSidebar}
                            aria-label="Toggle sidebar"
                            className="hidden rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700 focus:outline-none md:inline-flex dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
                        >
                            <PanelLeft className="h-5 w-5" />
                        </button>

                        <nav
                            className="hidden items-center gap-2 text-xs font-medium text-gray-400 sm:flex"
                            aria-label="Breadcrumb"
                        >
                            <Link
                                href="/admin"
                                className="transition-colors hover:text-gray-600 dark:hover:text-gray-300"
                            >
                                Dashboard
                            </Link>
                            {breadcrumbs.map((crumb, idx) => {
                                const isLast = idx === breadcrumbs.length - 1;
                                return (
                                    <span key={`${crumb.label}-${idx}`} className="inline-flex items-center gap-2">
                                        <span>/</span>
                                        {crumb.href && !isLast ? (
                                            <Link
                                                href={crumb.href}
                                                className="transition-colors hover:text-gray-600 dark:hover:text-gray-300"
                                            >
                                                {crumb.label}
                                            </Link>
                                        ) : (
                                            <span className="font-semibold text-gray-700 dark:text-gray-200">
                                                {crumb.label}
                                            </span>
                                        )}
                                    </span>
                                );
                            })}
                        </nav>
                    </div>

                    {/* Header End */}
                    <div className="flex items-center gap-2 sm:gap-3">
                        <ThemeToggle />
                        <HeaderUserActions user={auth.user} />
                    </div>
                </header>

                {/* Main Content Area */}
                <main id="main-content" className="flex-1 p-4 sm:p-6 md:p-8">
                    {activeStatus && (
                        <div className="mb-6 flex items-center justify-between gap-3 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300">
                            <div className="flex items-center gap-2.5">
                                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
                                <span>{activeStatus}</span>
                            </div>
                            <button
                                type="button"
                                onClick={() => setDismissedStatus(activeStatus)}
                                aria-label="Tutup pesan"
                                className="rounded-md p-1 text-emerald-600 hover:bg-emerald-100 dark:text-emerald-400 dark:hover:bg-emerald-900/50"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>
                    )}

                    {children}
                </main>

                {/* Footer */}
                <footer className="flex h-16 items-center justify-between border-t border-gray-200 px-4 text-xs text-gray-500 sm:px-6 md:px-8 dark:border-gray-700 dark:text-gray-400">
                    <span>
                        Copyright &copy; 2026{' '}
                        <span className="font-semibold text-gray-700 dark:text-gray-300">Bytecode</span>. All rights
                        reserved.
                    </span>
                    <div className="hidden items-center gap-3 sm:flex">
                        <Link href="/admin" className="hover:text-gray-700 dark:hover:text-gray-300">
                            Dashboard
                        </Link>
                        <span>|</span>
                        <Link href="/" className="hover:text-gray-700 dark:hover:text-gray-300">
                            Lihat Website
                        </Link>
                    </div>
                </footer>
            </div>
        </div>
    );
}
