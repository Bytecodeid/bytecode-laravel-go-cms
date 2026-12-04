import { Head, router, usePage } from '@inertiajs/react';
import { Button } from '@/components/ui/button';

interface PageProps {
    auth: {
        user: { id: number; name: string; email: string } | null;
    };
    [key: string]: unknown;
}

export default function Dashboard() {
    const { auth } = usePage<PageProps>().props;

    return (
        <>
            <Head title="Dashboard Admin" />
            <div className="mx-auto max-w-4xl p-8">
                <div className="flex items-center justify-between border-b pb-4">
                    <div>
                        <h1 className="text-2xl font-bold">Dashboard CMS</h1>
                        <p className="text-sm text-muted-foreground">Halo, {auth.user?.name}</p>
                    </div>
                    <Button variant="outline" onClick={() => router.post('/logout')}>
                        Logout
                    </Button>
                </div>
            </div>
        </>
    );
}