import { Link, usePage } from '@inertiajs/react';
import { ChevronRight, Home, LayoutGrid, Monitor, Users, X } from 'lucide-react';
import { type ReactNode, useState } from 'react';

interface NavSubItem {
    label: string;
    href: string;
}

interface NavItem {
    key: string;
    label: string;
    href?: string;
    exact?: boolean;
    icon: ReactNode;
    children?: NavSubItem[];
}

interface NavGroup {
    title?: string;
    items: NavItem[];
}

const navGroups: NavGroup[] = [
    {
        items: [
            {
                key: 'dashboard',
                label: 'Dashboard',
                href: '/admin',
                exact: true,
                icon: <Home className="h-5 w-5 shrink-0" />,
            },
            {
                key: 'services',
                label: 'Layanan',
                href: '/admin/services',
                icon: <LayoutGrid className="h-5 w-5 shrink-0" />,
            },
            {
                key: 'users',
                label: 'Manajemen User',
                href: '/admin/users',
                icon: <Users className="h-5 w-5 shrink-0" />,
            },
        ],
    },
    {
        title: 'Akses Cepat',
        items: [
            {
                key: 'website',
                label: 'Lihat Website',
                href: '/',
                exact: true,
                icon: <Monitor className="h-5 w-5 shrink-0" />,
            },
        ],
    },
];

function isPathActive(currentUrl: string, href?: string, exact?: boolean): boolean {
    if (!href) {
        return false;
    }
    const cleanPath = currentUrl.split('?')[0] ?? currentUrl;
    if (exact) {
        return cleanPath === href;
    }
    return cleanPath === href || cleanPath.startsWith(`${href}/`);
}

interface AdminSidebarProps {
    collapsed: boolean;
    mobileOpen: boolean;
    onCloseMobile: () => void;
}

export function AdminSidebar({ collapsed, mobileOpen, onCloseMobile }: AdminSidebarProps) {
    const { url } = usePage();
    const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({});

    function toggleSubmenu(key: string) {
        setOpenMenus((prev) => ({ ...prev, [key]: !prev[key] }));
    }

    function renderMenuList(isCollapsedDesktop: boolean, isMobile: boolean) {
        return navGroups.map((group, groupIdx) => (
            <div key={group.title ?? `group-${groupIdx}`} className="space-y-1">
                {group.title && !isCollapsedDesktop && (
                    <div className="px-3.5 pt-4 pb-1 text-[11px] font-semibold tracking-wider text-gray-400 uppercase dark:text-gray-500">
                        {group.title}
                    </div>
                )}

                {group.items.map((item) => {
                    if (item.children && item.children.length > 0) {
                        const childActive = item.children.some((sub) => isPathActive(url, sub.href));
                        const isOpen = openMenus[item.key] ?? childActive;

                        return (
                            <div key={item.key}>
                                <button
                                    type="button"
                                    onClick={() => toggleSubmenu(item.key)}
                                    title={isCollapsedDesktop ? item.label : undefined}
                                    className={`flex w-full items-center rounded-lg py-2.5 text-sm transition-colors ${
                                        isCollapsedDesktop ? 'justify-center px-0' : 'justify-between px-3.5'
                                    } ${
                                        childActive
                                            ? 'bg-indigo-50 font-semibold text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400'
                                            : 'font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700/50 dark:hover:text-white'
                                    }`}
                                >
                                    <div className="flex items-center gap-3">
                                        {item.icon}
                                        {!isCollapsedDesktop && <span>{item.label}</span>}
                                    </div>
                                    {!isCollapsedDesktop && (
                                        <ChevronRight
                                            className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-90' : ''}`}
                                        />
                                    )}
                                </button>

                                {!isCollapsedDesktop && isOpen && (
                                    <div className="space-y-1 py-1 pr-2 pl-11">
                                        {item.children.map((sub) => {
                                            const subActive = isPathActive(url, sub.href);
                                            return (
                                                <Link
                                                    key={sub.href}
                                                    href={sub.href}
                                                    onClick={isMobile ? onCloseMobile : undefined}
                                                    className={`block rounded-lg px-3 py-2 text-sm transition-colors ${
                                                        subActive
                                                            ? 'font-semibold text-indigo-600 dark:text-indigo-400'
                                                            : 'font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-700/50 dark:hover:text-white'
                                                    }`}
                                                >
                                                    {sub.label}
                                                </Link>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        );
                    }

                    const active = isPathActive(url, item.href, item.exact);
                    return (
                        <Link
                            key={item.key}
                            href={item.href ?? '#'}
                            onClick={isMobile ? onCloseMobile : undefined}
                            title={isCollapsedDesktop ? item.label : undefined}
                            className={`flex items-center gap-3 rounded-lg py-2.5 text-sm transition-colors ${
                                isCollapsedDesktop ? 'justify-center px-0' : 'px-3.5'
                            } ${
                                active
                                    ? 'bg-indigo-50 font-semibold text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400'
                                    : 'font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700/50 dark:hover:text-white'
                            }`}
                        >
                            {item.icon}
                            {!isCollapsedDesktop && <span>{item.label}</span>}
                        </Link>
                    );
                })}
            </div>
        ));
    }

    return (
        <>
            {/* Desktop Sidebar */}
            <aside
                className={`sticky top-0 z-20 hidden h-screen shrink-0 flex-col border-r border-gray-200 bg-white transition-all duration-300 md:flex dark:border-gray-700 dark:bg-gray-800 ${
                    collapsed ? 'w-[80px]' : 'w-[290px]'
                }`}
            >
                <div
                    className={`flex h-16 items-center border-b border-gray-100 transition-all duration-300 dark:border-gray-700/50 ${
                        collapsed ? 'justify-center px-2' : 'justify-start px-6'
                    }`}
                >
                    <Link
                        href="/admin"
                        className={`flex h-full items-center ${collapsed ? 'w-full justify-center' : ''}`}
                    >
                        {collapsed ? (
                            <div className="flex items-center justify-center">
                                <img
                                    src="/img/logo/B-logo.png"
                                    alt="Bytecode"
                                    className="block h-8 w-auto dark:hidden"
                                />
                                <img
                                    src="/img/logo/B-logo-white.png"
                                    alt="Bytecode"
                                    className="hidden h-8 w-auto dark:block"
                                />
                            </div>
                        ) : (
                            <div className="flex items-center">
                                <img
                                    src="/img/logo/Bytecode.png"
                                    alt="Bytecode"
                                    className="block h-8 w-auto dark:hidden"
                                />
                                <img
                                    src="/img/logo/Bytecode1.png"
                                    alt="Bytecode"
                                    className="hidden h-8 w-auto dark:block"
                                />
                            </div>
                        )}
                    </Link>
                </div>

                <div className="custom-scrollbar flex-1 space-y-1 overflow-y-auto px-4 py-4">
                    {renderMenuList(collapsed, false)}
                </div>
            </aside>

            {/* Mobile Drawer Overlay */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 z-40 bg-gray-900/60 md:hidden"
                    onClick={onCloseMobile}
                    aria-hidden="true"
                />
            )}

            {/* Mobile Slide-Over Drawer */}
            <div
                className={`fixed top-0 bottom-0 left-0 z-50 flex w-[300px] flex-col bg-white shadow-2xl transition-transform duration-300 ease-in-out md:hidden dark:bg-gray-800 ${
                    mobileOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <div className="flex h-16 items-center justify-between border-b border-gray-100 px-6 dark:border-gray-700">
                    <Link href="/admin" onClick={onCloseMobile} className="flex items-center">
                        <img src="/img/logo/Bytecode.png" alt="Bytecode" className="block h-8 w-auto dark:hidden" />
                        <img src="/img/logo/Bytecode1.png" alt="Bytecode" className="hidden h-8 w-auto dark:block" />
                    </Link>
                    <button
                        type="button"
                        onClick={onCloseMobile}
                        aria-label="Tutup navigasi"
                        className="p-2 text-gray-400 hover:text-gray-700 dark:hover:text-white"
                    >
                        <X className="h-6 w-6" />
                    </button>
                </div>

                <div className="custom-scrollbar flex-1 space-y-1 overflow-y-auto px-4 py-4">
                    {renderMenuList(false, true)}
                </div>
            </div>
        </>
    );
}
