import { Head, Link, useForm } from '@inertiajs/react';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthLayout from '@/layouts/AuthLayout';

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    function handleSubmit(e: FormEvent) {
        e.preventDefault();
        post('/login');
    }

    return (
        <AuthLayout title="Welcome back!" subtitle="Silakan masukkan email dan password Anda untuk masuk.">
            <Head title="Sign In" />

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
                            autoComplete="username"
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

                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <Label
                            htmlFor="password"
                            className="text-xs font-semibold tracking-wider text-gray-700 uppercase dark:text-gray-300"
                        >
                            Password
                        </Label>
                        <Link
                            href="/forgot-password"
                            className="text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
                        >
                            Forgot password?
                        </Link>
                    </div>
                    <div className="relative">
                        <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-400">
                            <Lock className="h-4 w-4" />
                        </span>
                        <Input
                            id="password"
                            type={showPassword ? 'text' : 'password'}
                            autoComplete="current-password"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            placeholder="Masukkan password"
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

                <div className="flex items-center gap-2">
                    <Checkbox
                        id="remember"
                        checked={data.remember}
                        onCheckedChange={(checked) => setData('remember', Boolean(checked))}
                    />
                    <Label
                        htmlFor="remember"
                        className="cursor-pointer text-xs font-normal text-gray-700 dark:text-gray-300"
                    >
                        Remember me
                    </Label>
                </div>

                <Button type="submit" size="lg" disabled={processing} className="w-full shadow-md hover:shadow-lg">
                    {processing ? 'Memproses...' : 'Sign In'}
                </Button>
            </form>
        </AuthLayout>
    );
}
