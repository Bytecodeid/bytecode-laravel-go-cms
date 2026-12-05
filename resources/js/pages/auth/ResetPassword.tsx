import { Head, Link, useForm } from '@inertiajs/react';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthLayout from '@/layouts/AuthLayout';

interface ResetPasswordProps {
    token: string;
    email: string;
}

export default function ResetPassword({ token, email }: ResetPasswordProps) {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        token,
        email: email ?? '',
        password: '',
        password_confirmation: '',
    });

    function handleSubmit(e: FormEvent) {
        e.preventDefault();
        post('/reset-password');
    }

    return (
        <AuthLayout title="Set new password" subtitle="Password baru Anda harus memiliki minimal 8 karakter.">
            <Head title="Reset Password" />

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                    <Label
                        htmlFor="email"
                        className="text-xs font-semibold tracking-wider text-gray-700 uppercase dark:text-gray-300"
                    >
                        Email
                    </Label>
                    <div className="relative">
                        <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-400">
                            <Mail className="h-4 w-4" />
                        </span>
                        <Input
                            id="email"
                            type="email"
                            autoComplete="username"
                            readOnly={Boolean(email)}
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            placeholder="admin@bytecode.id"
                            required
                            aria-invalid={Boolean(errors.email)}
                            className={`h-10 pr-4 pl-10 ${
                                email
                                    ? 'bg-gray-50 text-gray-500 dark:bg-gray-900/50 dark:text-gray-400'
                                    : 'bg-white dark:bg-gray-700/50'
                            }`}
                        />
                    </div>
                    {errors.email && (
                        <p className="text-xs font-medium text-rose-600 dark:text-rose-400">{errors.email}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <Label
                        htmlFor="password"
                        className="text-xs font-semibold tracking-wider text-gray-700 uppercase dark:text-gray-300"
                    >
                        Password Baru
                    </Label>
                    <div className="relative">
                        <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-400">
                            <Lock className="h-4 w-4" />
                        </span>
                        <Input
                            id="password"
                            type={showPassword ? 'text' : 'password'}
                            autoComplete="new-password"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            placeholder="Minimal 8 karakter"
                            required
                            aria-invalid={Boolean(errors.password)}
                            className="h-10 bg-white pr-10 pl-10 dark:bg-gray-700/50"
                        />
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            onClick={() => setShowPassword((prev) => !prev)}
                            aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                            className="absolute top-1/2 right-1.5 -translate-y-1/2 text-gray-400 hover:bg-transparent hover:text-gray-600 dark:hover:bg-transparent dark:hover:text-gray-200"
                        >
                            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                    </div>
                    {errors.password && (
                        <p className="text-xs font-medium text-rose-600 dark:text-rose-400">{errors.password}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <Label
                        htmlFor="password_confirmation"
                        className="text-xs font-semibold tracking-wider text-gray-700 uppercase dark:text-gray-300"
                    >
                        Konfirmasi Password
                    </Label>
                    <div className="relative">
                        <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-400">
                            <Lock className="h-4 w-4" />
                        </span>
                        <Input
                            id="password_confirmation"
                            type={showConfirmPassword ? 'text' : 'password'}
                            autoComplete="new-password"
                            value={data.password_confirmation}
                            onChange={(e) => setData('password_confirmation', e.target.value)}
                            placeholder="Ulangi password baru"
                            required
                            className="h-10 bg-white pr-10 pl-10 dark:bg-gray-700/50"
                        />
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            onClick={() => setShowConfirmPassword((prev) => !prev)}
                            aria-label={
                                showConfirmPassword
                                    ? 'Sembunyikan konfirmasi password'
                                    : 'Tampilkan konfirmasi password'
                            }
                            className="absolute top-1/2 right-1.5 -translate-y-1/2 text-gray-400 hover:bg-transparent hover:text-gray-600 dark:hover:bg-transparent dark:hover:text-gray-200"
                        >
                            {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                    </div>
                </div>

                <div className="pt-2">
                    <Button type="submit" size="lg" disabled={processing} className="w-full shadow-md hover:shadow-lg">
                        {processing ? 'Menyimpan...' : 'Submit'}
                    </Button>
                </div>

                <div className="pt-1 text-center text-xs text-gray-500 dark:text-gray-400">
                    <span>Kembali ke halaman </span>
                    <Link href="/login" className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
                        Sign in
                    </Link>
                </div>
            </form>
        </AuthLayout>
    );
}
