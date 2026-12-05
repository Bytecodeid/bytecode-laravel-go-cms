import { Head, Link, useForm } from '@inertiajs/react';
import { Check } from 'lucide-react';
import type { FormEvent } from 'react';
import { Button, buttonVariants } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import AdminLayout from '@/layouts/AdminLayout';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        description: '',
        is_active: true,
    });

    function handleSubmit(e: FormEvent) {
        e.preventDefault();
        post('/admin/services');
    }

    return (
        <AdminLayout breadcrumbs={[{ label: 'Layanan', href: '/admin/services' }, { label: 'Tambah Layanan' }]}>
            <Head title="Tambah Layanan" />

            <div className="mx-auto max-w-2xl">
                <div className="mb-6">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Tambah Layanan Baru</h2>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        Tambahkan layanan perusahaan yang ingin ditampilkan pada halaman publik.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5 rounded-lg border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800"
                >
                    <div className="space-y-1.5">
                        <Label htmlFor="title" className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                            Judul Layanan
                        </Label>
                        <Input
                            id="title"
                            type="text"
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                            placeholder="Contoh: Web Development"
                            required
                            aria-invalid={Boolean(errors.title)}
                            className="h-10 bg-white px-3.5 dark:bg-gray-900"
                        />
                        {errors.title && (
                            <p className="text-xs font-medium text-rose-600 dark:text-rose-400">{errors.title}</p>
                        )}
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="description" className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                            Deskripsi
                        </Label>
                        <Textarea
                            id="description"
                            rows={4}
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                            placeholder="Jelaskan layanan perusahaan..."
                            required
                            aria-invalid={Boolean(errors.description)}
                            className="min-h-28 bg-white px-3.5 py-2.5 dark:bg-gray-900"
                        />
                        {errors.description && (
                            <p className="text-xs font-medium text-rose-600 dark:text-rose-400">{errors.description}</p>
                        )}
                    </div>

                    <div className="flex items-center gap-2.5">
                        <Checkbox
                            id="is_active"
                            checked={data.is_active}
                            onCheckedChange={(checked) => setData('is_active', Boolean(checked))}
                        />
                        <Label
                            htmlFor="is_active"
                            className="cursor-pointer text-sm font-normal text-gray-700 dark:text-gray-300"
                        >
                            Tampilkan di halaman publik (Aktif)
                        </Label>
                    </div>

                    <div className="flex items-center justify-end gap-3 border-t border-gray-100 pt-4 dark:border-gray-700">
                        <Link href="/admin/services" className={buttonVariants({ variant: 'outline' })}>
                            Batal
                        </Link>
                        <Button type="submit" disabled={processing}>
                            <Check className="h-4 w-4" />
                            <span>{processing ? 'Menyimpan...' : 'Simpan'}</span>
                        </Button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
