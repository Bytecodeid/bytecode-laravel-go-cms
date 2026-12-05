import { Head, Link, router, usePage } from '@inertiajs/react';
import { AlertTriangle, Pencil, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { DataTable, type DataTableColumn } from '@/components/DataTable';
import { Button } from '@/components/ui/button';
import AdminLayout from '@/layouts/AdminLayout';
import type { AuthUser, PaginatedData, SharedProps, TableFilters } from '@/types/admin';

interface UsersIndexProps {
    users: PaginatedData<AuthUser>;
    filters: TableFilters;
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

export default function Index({ users, filters }: UsersIndexProps) {
    const { auth } = usePage<SharedProps>().props;
    const [deletingUser, setDeletingUser] = useState<AuthUser | null>(null);

    function confirmDelete() {
        if (!deletingUser) {
            return;
        }
        router.delete(`/admin/users/${deletingUser.id}`, {
            onFinish: () => setDeletingUser(null),
        });
    }

    const columns: DataTableColumn<AuthUser>[] = [
        {
            key: 'name',
            label: 'Pengguna',
            sortKey: 'name',
            render: (user) => {
                const isCurrentUser = auth.user?.id === user.id;
                return (
                    <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-xs font-bold text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-400">
                            {getInitials(user.name)}
                        </div>
                        <div className="flex items-center gap-2 font-semibold text-gray-800 dark:text-gray-100">
                            <span>{user.name}</span>
                            {isCurrentUser && (
                                <span className="rounded-md bg-indigo-50 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-400">
                                    Anda
                                </span>
                            )}
                        </div>
                    </div>
                );
            },
        },
        {
            key: 'email',
            label: 'Email',
            sortKey: 'email',
            cellClassName: 'text-sm text-gray-500 dark:text-gray-400',
            render: (user) => user.email,
        },
        {
            key: 'status',
            label: 'Status',
            render: () => (
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-500 dark:text-emerald-400">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    Aktif
                </span>
            ),
        },
        {
            key: 'created_at',
            label: 'Terdaftar',
            sortKey: 'created_at',
            cellClassName: 'text-sm text-gray-500 dark:text-gray-400',
            render: (user) => formatDate(user.created_at),
        },
        {
            key: 'actions',
            label: '',
            headerClassName: 'w-24 text-right',
            cellClassName: 'text-right',
            render: (user) => {
                const isCurrentUser = auth.user?.id === user.id;
                return (
                    <div className="inline-flex items-center gap-1">
                        <Link
                            href={`/admin/users/${user.id}/edit`}
                            title="Edit User"
                            aria-label={`Edit ${user.name}`}
                            className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-indigo-600 dark:hover:bg-gray-700/60 dark:hover:text-indigo-400"
                        >
                            <Pencil className="h-4 w-4" />
                        </Link>
                        {!isCurrentUser && (
                            <button
                                type="button"
                                onClick={() => setDeletingUser(user)}
                                title="Hapus User"
                                aria-label={`Hapus ${user.name}`}
                                className="cursor-pointer rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-rose-600 dark:hover:bg-gray-700/60 dark:hover:text-rose-400"
                            >
                                <Trash2 className="h-4 w-4" />
                            </button>
                        )}
                    </div>
                );
            },
        },
    ];

    return (
        <AdminLayout breadcrumbs={[{ label: 'Manajemen User' }]}>
            <Head title="Manajemen User" />

            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Manajemen User</h1>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    Kelola daftar pengguna yang memiliki akses ke panel administrasi Bytecode.
                </p>
            </div>

            <DataTable
                title="Daftar Pengguna"
                data={users}
                columns={columns}
                filters={filters}
                baseUrl="/admin/users"
                rowKey={(user) => user.id}
                searchPlaceholder="Cari pengguna..."
                emptyMessage="Tidak ada data user yang ditemukan."
                primaryAction={{
                    label: 'Tambah User',
                    href: '/admin/users/create',
                }}
            />

            {deletingUser && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 p-4">
                    <div className="w-full max-w-md rounded-lg border border-gray-100 bg-white p-6 shadow-xl dark:border-gray-700 dark:bg-gray-800">
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400">
                            <AlertTriangle className="h-6 w-6" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">Hapus Akun User?</h3>
                        <p className="mt-1.5 text-sm text-gray-500 dark:text-gray-400">
                            Apakah Anda yakin ingin menghapus akun{' '}
                            <span className="font-semibold text-gray-800 dark:text-gray-200">{deletingUser.name}</span>{' '}
                            ({deletingUser.email})? Tindakan ini tidak dapat dibatalkan.
                        </p>
                        <div className="mt-6 flex justify-end gap-2.5">
                            <Button type="button" variant="outline" onClick={() => setDeletingUser(null)}>
                                Batal
                            </Button>
                            <Button type="button" variant="destructive" onClick={confirmDelete}>
                                Ya, Hapus
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
