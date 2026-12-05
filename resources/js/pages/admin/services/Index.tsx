import { Head, Link, router } from '@inertiajs/react';
import { AlertTriangle, Pencil, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { DataTable, type DataTableColumn, type DataTableFilterField } from '@/components/DataTable';
import { Button } from '@/components/ui/button';
import AdminLayout from '@/layouts/AdminLayout';
import type { PaginatedData, TableFilters } from '@/types/admin';

export interface Service {
    id: number;
    title: string;
    description: string;
    is_active: boolean;
    created_at?: string;
}

interface ServicesIndexProps {
    services: PaginatedData<Service>;
    filters: TableFilters;
}

const SERVICE_FILTER_FIELDS: DataTableFilterField[] = [
    {
        key: 'status',
        label: 'Status',
        options: [
            { label: 'Semua Status', value: '' },
            { label: 'Aktif', value: 'active' },
            { label: 'Nonaktif', value: 'inactive' },
        ],
    },
];

export default function Index({ services, filters }: ServicesIndexProps) {
    const [deletingService, setDeletingService] = useState<Service | null>(null);

    function confirmDelete() {
        if (!deletingService) {
            return;
        }
        router.delete(`/admin/services/${deletingService.id}`, {
            onFinish: () => setDeletingService(null),
        });
    }

    const columns: DataTableColumn<Service>[] = [
        {
            key: 'title',
            label: 'Judul Layanan',
            sortKey: 'title',
            cellClassName: 'font-semibold text-gray-800 dark:text-gray-100',
            render: (service) => service.title,
        },
        {
            key: 'description',
            label: 'Deskripsi',
            cellClassName: 'max-w-md truncate text-sm text-gray-500 dark:text-gray-400',
            render: (service) => service.description,
        },
        {
            key: 'is_active',
            label: 'Status',
            sortKey: 'is_active',
            render: (service) =>
                service.is_active ? (
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-500 dark:text-emerald-400">
                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                        Aktif
                    </span>
                ) : (
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-rose-500 dark:text-rose-400">
                        <span className="h-2 w-2 rounded-full bg-rose-500" />
                        Nonaktif
                    </span>
                ),
        },
        {
            key: 'actions',
            label: '',
            headerClassName: 'w-24 text-right',
            cellClassName: 'text-right',
            render: (service) => (
                <div className="inline-flex items-center gap-1">
                    <Link
                        href={`/admin/services/${service.id}/edit`}
                        title="Edit Layanan"
                        aria-label={`Edit ${service.title}`}
                        className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-indigo-600 dark:hover:bg-gray-700/60 dark:hover:text-indigo-400"
                    >
                        <Pencil className="h-4 w-4" />
                    </Link>
                    <button
                        type="button"
                        onClick={() => setDeletingService(service)}
                        title="Hapus Layanan"
                        aria-label={`Hapus ${service.title}`}
                        className="cursor-pointer rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-rose-600 dark:hover:bg-gray-700/60 dark:hover:text-rose-400"
                    >
                        <Trash2 className="h-4 w-4" />
                    </button>
                </div>
            ),
        },
    ];

    return (
        <AdminLayout breadcrumbs={[{ label: 'Layanan' }]}>
            <Head title="Kelola Layanan" />

            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Kelola Layanan</h1>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    Atur daftar layanan perusahaan yang tampil di halaman company profile.
                </p>
            </div>

            <DataTable
                title="Daftar Layanan"
                data={services}
                columns={columns}
                filters={filters}
                baseUrl="/admin/services"
                rowKey={(service) => service.id}
                searchPlaceholder="Cari layanan..."
                emptyMessage="Belum ada layanan yang ditemukan."
                filterFields={SERVICE_FILTER_FIELDS}
                primaryAction={{
                    label: 'Tambah Layanan',
                    href: '/admin/services/create',
                }}
            />

            {deletingService && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 p-4">
                    <div className="w-full max-w-md rounded-lg border border-gray-100 bg-white p-6 shadow-xl dark:border-gray-700 dark:bg-gray-800">
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400">
                            <AlertTriangle className="h-6 w-6" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">Hapus Layanan?</h3>
                        <p className="mt-1.5 text-sm text-gray-500 dark:text-gray-400">
                            Apakah Anda yakin ingin menghapus layanan{' '}
                            <span className="font-semibold text-gray-800 dark:text-gray-200">
                                {deletingService.title}
                            </span>
                            ?
                        </p>
                        <div className="mt-6 flex justify-end gap-2.5">
                            <Button type="button" variant="outline" onClick={() => setDeletingService(null)}>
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
