import { Link, router, usePage } from '@inertiajs/react';
import { Button } from '@/components/ui/button';

interface SharedProps {
    auth: {
        user: { id: number; name: string; email: string } | null;
    };
    status?: string | null;
    [key: string]: unknown;
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const { auth, status } = usePage<SharedProps>().props;

    return (
        <div className="min-h-screen bg-muted/30">
            <header className="border-b bg-background">
                <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3">
                    <div className="flex items-center gap-6">
                        <Link href="/admin" className="font-bold">
                            CMS Admin
                        </Link>
                        <nav className="flex items-center gap-4 text-sm text-muted-foreground">
                            <Link href="/admin" className="hover:text-foreground">
                                Dashboard
                            </Link>
                            <Link href="/admin/services" className="hover:text-foreground">
                                Layanan
                            </Link>
                            <Link href="/" className="hover:text-foreground">
                                Lihat Web
                            </Link>
                        </nav>
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="text-sm text-muted-foreground">{auth.user?.name}</span>
                        <Button variant="outline" size="sm" onClick={() => router.post('/logout')}>
                            Logout
                        </Button>
                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-5xl p-6">
                {status && (
                    <div className="mb-4 rounded-md border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
                        {status}
                    </div>
                )}
                {children}
            </main>
        </div>
    );
}
