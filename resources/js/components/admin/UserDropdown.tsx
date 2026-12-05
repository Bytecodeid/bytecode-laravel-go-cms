import { Link } from '@inertiajs/react';
import { Bell, CheckCircle2, ChevronDown, Info, LogOut, User, Users } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { AuthUser } from '@/types/admin';

function getInitials(name: string): string {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) {
        return 'AD';
    }
    if (parts.length === 1) {
        return (parts[0] ?? 'AD').slice(0, 2).toUpperCase();
    }
    return `${parts[0]?.[0] ?? ''}${parts[parts.length - 1]?.[0] ?? ''}`.toUpperCase();
}

interface NotificationItem {
    id: string;
    title: string;
    time: string;
    read: boolean;
}

const initialNotifications: NotificationItem[] = [
    {
        id: '1',
        title: 'Selamat datang di panel admin Bytecode.',
        time: 'Baru saja',
        read: false,
    },
    {
        id: '2',
        title: 'Sistem autentikasi dan manajemen user siap digunakan.',
        time: '5 menit lalu',
        read: false,
    },
    {
        id: '3',
        title: 'Keamanan sesi diaktifkan secara optimal.',
        time: 'Hari ini',
        read: true,
    },
];

export function HeaderUserActions({ user }: { user: AuthUser | null }) {
    const [openDropdown, setOpenDropdown] = useState<'user' | 'notifications' | null>(null);
    const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);
    const containerRef = useRef<HTMLDivElement>(null);

    const hasUnread = notifications.some((item) => !item.read);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setOpenDropdown(null);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    function markAllRead() {
        setNotifications((prev) => prev.map((item) => ({ ...item, read: true })));
    }

    function markOneRead(id: string) {
        setNotifications((prev) => prev.map((item) => (item.id === id ? { ...item, read: true } : item)));
    }

    const displayName = user?.name ?? 'Admin';
    const displayEmail = user?.email ?? 'admin@bytecode.id';
    const initials = getInitials(displayName);

    return (
        <div ref={containerRef} className="flex items-center gap-3">
            {/* Notification Dropdown */}
            <div className="relative">
                <button
                    type="button"
                    onClick={() => setOpenDropdown((prev) => (prev === 'notifications' ? null : 'notifications'))}
                    aria-label="Notifikasi"
                    className="relative rounded-full p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 focus:outline-none dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
                >
                    <Bell className="h-5 w-5" />
                    {hasUnread && (
                        <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-gray-800" />
                        </span>
                    )}
                </button>

                {openDropdown === 'notifications' && (
                    <div className="absolute right-0 z-50 mt-2 w-80 overflow-hidden rounded-2xl border border-gray-100 bg-white text-sm shadow-xl sm:w-96 dark:border-gray-700 dark:bg-gray-800">
                        <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3.5 dark:border-gray-700">
                            <h3 className="text-base font-bold text-gray-900 dark:text-gray-100">Notifikasi</h3>
                            <button
                                type="button"
                                onClick={markAllRead}
                                title="Tandai semua dibaca"
                                className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-700/50 dark:hover:text-gray-200"
                            >
                                <CheckCircle2 className="h-5 w-5" />
                            </button>
                        </div>

                        <div className="custom-scrollbar max-h-[290px] divide-y divide-gray-100 overflow-y-auto dark:divide-gray-700/60">
                            {notifications.map((item) => (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => markOneRead(item.id)}
                                    className="flex w-full items-start gap-3.5 p-4 text-left transition-colors hover:bg-gray-50/80 dark:hover:bg-gray-700/40"
                                >
                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-400">
                                        <Info className="h-4 w-4" />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="text-xs leading-snug font-medium text-gray-700 dark:text-gray-200">
                                            {item.title}
                                        </p>
                                        <span className="mt-1 block text-[11px] text-gray-400 dark:text-gray-500">
                                            {item.time}
                                        </span>
                                    </div>
                                    <div className="shrink-0 pt-1">
                                        <span
                                            className={`block h-2 w-2 rounded-full ${
                                                item.read ? 'bg-gray-300 dark:bg-gray-600' : 'bg-indigo-600'
                                            }`}
                                        />
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* User Profile Dropdown */}
            <div className="relative">
                <button
                    type="button"
                    onClick={() => setOpenDropdown((prev) => (prev === 'user' ? null : 'user'))}
                    className="flex items-center gap-2 rounded-full p-1 transition-colors hover:bg-gray-100 focus:outline-none dark:hover:bg-gray-700"
                >
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white ring-2 ring-indigo-500/20">
                        {initials}
                    </div>
                    <div className="hidden text-left text-xs leading-tight md:block">
                        <div className="max-w-[120px] truncate font-bold text-gray-800 dark:text-gray-100">
                            {displayName}
                        </div>
                        <div className="text-[11px] text-gray-400 capitalize">admin</div>
                    </div>
                    <ChevronDown className="hidden h-4 w-4 text-gray-400 md:block" />
                </button>

                {openDropdown === 'user' && (
                    <div className="absolute right-0 z-50 mt-2 w-56 rounded-xl border border-gray-100 bg-white py-1.5 text-sm shadow-xl dark:border-gray-700 dark:bg-gray-800">
                        <div className="border-b border-gray-100 px-4 py-3 dark:border-gray-700">
                            <p className="text-xs font-medium text-gray-400">Signed in as</p>
                            <p className="truncate font-bold text-gray-900 dark:text-gray-100">{displayName}</p>
                            <p className="truncate text-xs text-gray-500 dark:text-gray-400">{displayEmail}</p>
                        </div>

                        <div className="py-1">
                            {user && (
                                <Link
                                    href={`/admin/users/${user.id}/edit`}
                                    onClick={() => setOpenDropdown(null)}
                                    className="flex items-center gap-3 px-4 py-2 text-gray-700 transition-colors hover:bg-gray-50 dark:text-gray-200 dark:hover:bg-gray-700/60"
                                >
                                    <User className="h-4 w-4 text-gray-400" />
                                    <span>Profile</span>
                                </Link>
                            )}

                            <Link
                                href="/admin/users"
                                onClick={() => setOpenDropdown(null)}
                                className="flex items-center gap-3 px-4 py-2 text-gray-700 transition-colors hover:bg-gray-50 dark:text-gray-200 dark:hover:bg-gray-700/60"
                            >
                                <Users className="h-4 w-4 text-gray-400" />
                                <span>Manajemen User</span>
                            </Link>

                            <Link
                                href="/logout"
                                method="post"
                                as="button"
                                className="flex w-full items-center gap-3 px-4 py-2 text-left text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
                            >
                                <LogOut className="h-4 w-4" />
                                <span>Sign Out</span>
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
