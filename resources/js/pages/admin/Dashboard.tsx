import { Head, Link, usePage } from '@inertiajs/react';
import { CheckCircle2, Layers, LayoutGrid, ShieldCheck, Users } from 'lucide-react';
import AdminLayout from '@/layouts/AdminLayout';
import type { AuthUser, SharedProps } from '@/types/admin';

interface ServiceSummary {
    id: number;
    title: string;
    description: string;
    is_active: boolean;
}

interface DashboardProps {
    stats: {
        totalUsers: number;
        totalServices: number;
        activeServices: number;
        laravelVersion: string;
    };
    recentUsers: AuthUser[];
    recentServices: ServiceSummary[];
}

function getInitials(name: string): string {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) {
        return 'U';
    }
    if (parts.length === 1) {
        return (parts[0] ?? 'U').slice(0, 2).toUpperCase();
    }
    return `${parts[0]?.[0] ?? ''}${parts[parts.length - 1]?.[0] ?? ''}`.toUpperCase();
}

function formatDate(iso?: string): string {
    if (!iso) {
        return '-';
    }
    const parsed = new Date(iso);
    if (Number.isNaN(parsed.getTime())) {
        return '-';
    }
    return parsed.toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    });
}

export default function Dashboard({ stats, recentUsers, recentServices }: DashboardProps) {
    const { auth } = usePage<SharedProps>().props;
    const userName = auth.user?.name ?? 'Admin';

    return (
        <AdminLayout breadcrumbs={[{ label: 'Home' }]}>
            <Head title="Dashboard Admin" />

            {/* Welcome Banner */}
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Welcome Back, {userName}! 👋</h2>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    Berikut ringkasan status workspace, pengguna, dan layanan pada aplikasi Anda.
                </p>
            </div>

            {/* KPI Metric Cards */}
            <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-lg border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-gray-700 dark:bg-gray-800">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold tracking-wider text-gray-400 uppercase">
                            Total Users
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400">
                            <Users className="h-5 w-5" />
                        </div>
                    </div>
                    <div className="mt-4 flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stats.totalUsers}</span>
                        <span className="inline-flex items-center rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400">
                            Terdaftar
                        </span>
                    </div>
                </div>

                <div className="rounded-lg border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-gray-700 dark:bg-gray-800">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold tracking-wider text-gray-400 uppercase">
                            Total Layanan
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                            <LayoutGrid className="h-5 w-5" />
                        </div>
                    </div>
                    <div className="mt-4 flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                            {stats.totalServices}
                        </span>
                        <span className="inline-flex items-center rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                            Katalog
                        </span>
                    </div>
                </div>

                <div className="rounded-lg border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-gray-700 dark:bg-gray-800">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold tracking-wider text-gray-400 uppercase">
                            Layanan Aktif
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400">
                            <CheckCircle2 className="h-5 w-5" />
                        </div>
                    </div>
                    <div className="mt-4 flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                            {stats.activeServices}
                        </span>
                        <span className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400">
                            Publik
                        </span>
                    </div>
                </div>

                <div className="rounded-lg border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-gray-700 dark:bg-gray-800">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold tracking-wider text-gray-400 uppercase">
                            System Status
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400">
                            <ShieldCheck className="h-5 w-5" />
                        </div>
                    </div>
                    <div className="mt-4 flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">99.98%</span>
                        <span className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400">
                            Optimal
                        </span>
                    </div>
                </div>
            </div>

            {/* Quick Navigation Overview Card */}
            <div className="mb-8 rounded-lg border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                        <span className="rounded-lg bg-indigo-50 p-2 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400">
                            <Layers className="h-5 w-5" />
                        </span>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                            Navigasi Cepat Modul Admin
                        </h3>
                    </div>
                    <span className="rounded-md bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                        Laravel Go v{stats.laravelVersion}
                    </span>
                </div>

                <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">
                    Pilih modul di bawah ini untuk mengelola konten website dan akun pengguna secara langsung.
                </p>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <Link
                        href="/admin/users"
                        className="flex flex-col justify-between rounded-lg border border-gray-100 p-4 transition-all hover:border-indigo-500/50 hover:bg-indigo-50/20 dark:border-gray-700 dark:hover:bg-indigo-900/10"
                    >
                        <div>
                            <span className="text-xs font-bold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
                                Users & Access
                            </span>
                            <h4 className="mt-1 font-bold text-gray-900 dark:text-gray-100">Manajemen User</h4>
                            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                Tambah, perbarui, dan kelola hak akses pengguna panel admin.
                            </p>
                        </div>
                        <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                            Buka modul &rarr;
                        </span>
                    </Link>

                    <Link
                        href="/admin/services"
                        className="flex flex-col justify-between rounded-lg border border-gray-100 p-4 transition-all hover:border-indigo-500/50 hover:bg-indigo-50/20 dark:border-gray-700 dark:hover:bg-indigo-900/10"
                    >
                        <div>
                            <span className="text-xs font-bold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
                                Company Profile
                            </span>
                            <h4 className="mt-1 font-bold text-gray-900 dark:text-gray-100">Kelola Layanan</h4>
                            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                Atur daftar layanan perusahaan yang ditampilkan ke pengunjung.
                            </p>
                        </div>
                        <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                            Buka modul &rarr;
                        </span>
                    </Link>

                    <Link
                        href="/"
                        className="flex flex-col justify-between rounded-lg border border-gray-100 p-4 transition-all hover:border-indigo-500/50 hover:bg-indigo-50/20 dark:border-gray-700 dark:hover:bg-indigo-900/10"
                    >
                        <div>
                            <span className="text-xs font-bold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
                                Public Frontend
                            </span>
                            <h4 className="mt-1 font-bold text-gray-900 dark:text-gray-100">Lihat Website</h4>
                            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                Tinjau tampilan halaman depan publik aplikasi secara langsung.
                            </p>
                        </div>
                        <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                            Buka halaman &rarr;
                        </span>
                    </Link>
                </div>
            </div>

            {/* Recent Users & Recent Services Grid */}
            <div className="grid grid-cols-1 gap-8 xl:grid-cols-2">
                {/* Recent Users Table */}
                <div className="overflow-hidden rounded-lg border border-gray-100 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
                    <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4 dark:border-gray-700">
                        <h3 className="font-bold text-gray-900 dark:text-gray-100">User Terbaru</h3>
                        <Link
                            href="/admin/users"
                            className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                        >
                            Lihat semua
                        </Link>
                    </div>
                    <div className="custom-scrollbar overflow-x-auto">
                        <table className="w-full text-left text-sm text-gray-500 dark:text-gray-400">
                            <thead className="bg-gray-50 text-xs font-semibold tracking-wider text-gray-400 uppercase dark:bg-gray-700/50">
                                <tr>
                                    <th className="px-6 py-3.5">User</th>
                                    <th className="px-6 py-3.5">Status</th>
                                    <th className="px-6 py-3.5">Terdaftar</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                {recentUsers.length === 0 ? (
                                    <tr>
                                        <td colSpan={3} className="px-6 py-8 text-center text-xs text-gray-400">
                                            Belum ada data user.
                                        </td>
                                    </tr>
                                ) : (
                                    recentUsers.map((user) => (
                                        <tr key={user.id} className="hover:bg-gray-50/60 dark:hover:bg-gray-700/30">
                                            <td className="flex items-center gap-3 px-6 py-4">
                                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-xs font-bold text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-400">
                                                    {getInitials(user.name)}
                                                </div>
                                                <div className="min-w-0">
                                                    <div className="truncate font-bold text-gray-900 dark:text-gray-100">
                                                        {user.name}
                                                    </div>
                                                    <div className="truncate text-xs text-gray-400">{user.email}</div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-500 dark:text-emerald-400">
                                                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                                                    Aktif
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-xs">{formatDate(user.created_at)}</td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Recent Services Table */}
                <div className="overflow-hidden rounded-lg border border-gray-100 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
                    <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4 dark:border-gray-700">
                        <h3 className="font-bold text-gray-900 dark:text-gray-100">Layanan Terbaru</h3>
                        <Link
                            href="/admin/services"
                            className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                        >
                            Kelola layanan
                        </Link>
                    </div>
                    <div className="custom-scrollbar overflow-x-auto">
                        <table className="w-full text-left text-sm text-gray-500 dark:text-gray-400">
                            <thead className="bg-gray-50 text-xs font-semibold tracking-wider text-gray-400 uppercase dark:bg-gray-700/50">
                                <tr>
                                    <th className="px-6 py-3.5">Layanan</th>
                                    <th className="px-6 py-3.5">Status</th>
                                    <th className="px-6 py-3.5 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                {recentServices.length === 0 ? (
                                    <tr>
                                        <td colSpan={3} className="px-6 py-8 text-center text-xs text-gray-400">
                                            Belum ada layanan yang ditambahkan.
                                        </td>
                                    </tr>
                                ) : (
                                    recentServices.map((service) => (
                                        <tr key={service.id} className="hover:bg-gray-50/60 dark:hover:bg-gray-700/30">
                                            <td className="px-6 py-4">
                                                <div className="font-bold text-gray-900 dark:text-gray-100">
                                                    {service.title}
                                                </div>
                                                <div className="max-w-xs truncate text-xs text-gray-400">
                                                    {service.description}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                {service.is_active ? (
                                                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-500 dark:text-emerald-400">
                                                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                                                        Aktif
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-rose-500 dark:text-rose-400">
                                                        <span className="h-2 w-2 rounded-full bg-rose-500" />
                                                        Nonaktif
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <Link
                                                    href={`/admin/services/${service.id}/edit`}
                                                    className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                                                >
                                                    Edit
                                                </Link>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
