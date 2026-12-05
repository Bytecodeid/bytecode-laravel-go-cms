import { Head, Link, useForm } from '@inertiajs/react';
import { Check, Eye, EyeOff } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { Button, buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AdminLayout from '@/layouts/AdminLayout';
import type { AuthUser } from '@/types/admin';

export default function Edit({ user }: { user: AuthUser }) {
    const [showPassword, setShowPassword] = useState(false);
    const { data, setData, put, processing, errors } = useForm({
        name: user.name,
        email: user.email,
        password: '',
        password_confirmation: '',
    });

    function handleSubmit(e: FormEvent) {
        e.preventDefault();
        put(`/admin/users/${user.id}`);
    }

    return (
        <AdminLayout breadcrumbs={[{ label: 'Manajemen User', href: '/admin/users' }, { label: 'Edit User' }]}>
            <Head title={`Edit User - ${user.name}`} />

            <div className="mx-auto max-w-2xl">
                <div className="mb-6">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Edit Data User</h2>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        Perbarui informasi profil atau ganti password pengguna{' '}
                        <span className="font-semibold">{user.name}</span>.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5 rounded-lg border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800"
                >
                    <div className="border-b border-gray-100 pb-3 dark:border-gray-700">
                        <h3 className="text-base font-bold text-gray-900 dark:text-gray-100">Informasi Profil</h3>
                        <p className="mt-0.5 text-xs text-gray-400">
                            Perubahan nama dan email akan langsung diterapkan.
                        </p>
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="name" className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                            Nama Lengkap
                        </Label>
                        <Input
                            id="name"
                            type="text"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            required
                            aria-invalid={Boolean(errors.name)}
                            className="h-10 bg-white px-3.5 dark:bg-gray-900"
                        />
                        {errors.name && (
                            <p className="text-xs font-medium text-rose-600 dark:text-rose-400">{errors.name}</p>
                        )}
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="email" className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                            Alamat Email
                        </Label>
                        <Input
                            id="email"
                            type="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            required
                            aria-invalid={Boolean(errors.email)}
                            className="h-10 bg-white px-3.5 dark:bg-gray-900"
                        />
                        {errors.email && (
                            <p className="text-xs font-medium text-rose-600 dark:text-rose-400">{errors.email}</p>
                        )}
                    </div>

                    <div className="border-t border-gray-100 pt-4 dark:border-gray-700">
                        <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100">Ubah Password (Opsional)</h3>
                        <p className="mt-0.5 mb-4 text-xs text-gray-400">
                            Kosongkan kolom password jika tidak ingin mengganti password saat ini.
                        </p>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="space-y-1.5">
                                <Label
                                    htmlFor="password"
                                    className="text-xs font-semibold text-gray-700 dark:text-gray-300"
                                >
                                    Password Baru
                                </Label>
                                <div className="relative">
                                    <Input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        autoComplete="new-password"
                                        value={data.password}
                                        onChange={(e) => setData('password', e.target.value)}
                                        placeholder="Minimal 8 karakter"
                                        aria-invalid={Boolean(errors.password)}
                                        className="h-10 bg-white pr-10 pl-3.5 dark:bg-gray-900"
                                    />
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon-sm"
                                        onClick={() => setShowPassword((prev) => !prev)}
                                        aria-label="Toggle password"
                                        className="absolute top-1/2 right-1.5 -translate-y-1/2 text-gray-400 hover:bg-transparent hover:text-gray-600 dark:hover:bg-transparent dark:hover:text-gray-200"
                                    >
                                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                    </Button>
                                </div>
                                {errors.password && (
                                    <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
                                        {errors.password}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1.5">
                                <Label
                                    htmlFor="password_confirmation"
                                    className="text-xs font-semibold text-gray-700 dark:text-gray-300"
                                >
                                    Konfirmasi Password Baru
                                </Label>
                                <Input
                                    id="password_confirmation"
                                    type={showPassword ? 'text' : 'password'}
                                    autoComplete="new-password"
                                    value={data.password_confirmation}
                                    onChange={(e) => setData('password_confirmation', e.target.value)}
                                    placeholder="Ulangi password baru"
                                    className="h-10 bg-white px-3.5 dark:bg-gray-900"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-end gap-3 border-t border-gray-100 pt-4 dark:border-gray-700">
                        <Link href="/admin/users" className={buttonVariants({ variant: 'outline' })}>
                            Batal
                        </Link>
                        <Button type="submit" disabled={processing}>
                            <Check className="h-4 w-4" />
                            <span>{processing ? 'Menyimpan...' : 'Simpan Perubahan'}</span>
                        </Button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
