import { Head, Link, useForm } from '@inertiajs/react';
import { Mail } from 'lucide-react';
import type { FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthLayout from '@/layouts/AuthLayout';

export default function ForgotPassword() {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    function handleSubmit(e: FormEvent) {
        e.preventDefault();
        post('/forgot-password');
    }

    return (
        <AuthLayout
            title="Forgot Password"
            subtitle="Masukkan alamat email terdaftar untuk menerima tautan pemulihan password."
        >
            <Head title="Forgot Password" />

            <form onSubmit={handleSubmit} className="space-y-5">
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
                            autoComplete="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            placeholder="admin@bytecode.id"
                            required
                            aria-invalid={Boolean(errors.email)}
                            className="h-10 bg-white pr-4 pl-10 dark:bg-gray-700/50"
                        />
                    </div>
                    {errors.email && (
                        <p className="text-xs font-medium text-rose-600 dark:text-rose-400">{errors.email}</p>
                    )}
                </div>

                <Button type="submit" size="lg" disabled={processing} className="w-full shadow-md hover:shadow-lg">
                    {processing ? 'Mengirim...' : 'Send Email'}
                </Button>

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
