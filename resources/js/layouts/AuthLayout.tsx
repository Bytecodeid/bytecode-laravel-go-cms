import { Link, usePage } from '@inertiajs/react';
import { CheckCircle2 } from 'lucide-react';
import type { ReactNode } from 'react';
import { ThemeToggle } from '@/components/admin/ThemeToggle';
import type { SharedProps } from '@/types/admin';

interface AuthLayoutProps {
    title: string;
    subtitle: string;
    children: ReactNode;
}

export default function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
    const { status } = usePage<SharedProps>().props;

    return (
        <div className="grid min-h-screen bg-white font-sans text-gray-600 antialiased lg:grid-cols-2 dark:bg-gray-800 dark:text-gray-300">
            {/* Left Column: Form */}
            <div className="relative flex min-h-screen flex-col justify-between bg-white p-6 sm:p-10 lg:px-16 lg:py-10 dark:bg-gray-800">
                {/* Header: Brand Logo & Theme Toggle */}
                <div className="flex items-center justify-between">
                    <Link href="/" className="inline-flex items-center">
                        <img src="/img/logo/Bytecode.png" alt="Bytecode" className="block h-8 w-auto dark:hidden" />
                        <img src="/img/logo/Bytecode1.png" alt="Bytecode" className="hidden h-8 w-auto dark:block" />
                    </Link>
                    <ThemeToggle />
                </div>

                {/* Form Content */}
                <div className="mx-auto my-auto w-full max-w-[400px] py-8">
                    <div className="mb-7">
                        <h1 className="mb-1.5 text-2xl font-bold text-gray-900 dark:text-gray-100">{title}</h1>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{subtitle}</p>
                    </div>

                    {typeof status === 'string' && status.length > 0 && (
                        <div className="mb-6 flex items-start gap-2.5 rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-xs text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                            <span>{status}</span>
                        </div>
                    )}

                    {children}
                </div>

                {/* Footer */}
                <div className="text-xs text-gray-400 dark:text-gray-500">
                    Copyright &copy; 2026{' '}
                    <span className="font-semibold text-gray-700 dark:text-gray-300">Bytecode</span>. All rights
                    reserved.
                </div>
            </div>

            {/* Right Column: Hero Image */}
            <div
                className="relative hidden flex-col justify-between bg-cover bg-center px-12 py-10 lg:flex xl:px-16"
                style={{ backgroundImage: "url('/img/others/auth-side-bg.jpg')" }}
            >
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-gray-900/45 to-indigo-950/30 backdrop-blur-[1px]" />

                <div className="relative z-10 flex justify-end">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                        <span className="h-2 w-2 rounded-full bg-emerald-400" />
                        Bytecode Admin Panel
                    </span>
                </div>

                <div className="relative z-10 max-w-lg">
                    <h2 className="text-2xl leading-snug font-bold text-white xl:text-3xl">
                        Kelola konten dan layanan perusahaan dalam satu workspace terpadu.
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-white/80">
                        Panel administrasi Bytecode dirancang cepat, ringkas, dan responsif untuk memudahkan pengelolaan
                        layanan serta pengguna aplikasi.
                    </p>
                </div>
            </div>
        </div>
    );
}
