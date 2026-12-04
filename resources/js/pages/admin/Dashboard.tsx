import { Head, Link } from '@inertiajs/react';
import { buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AdminLayout from '@/layouts/AdminLayout';

export default function Dashboard() {
    return (
        <AdminLayout>
            <Head title="Dashboard Admin" />

            <Card>
                <CardHeader>
                    <CardTitle>Selamat Datang di CMS Company Profile</CardTitle>
                    <CardDescription>Kelola konten yang tampil di halaman publik.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Link href="/admin/services" className={buttonVariants()}>
                        Kelola Layanan
                    </Link>
                </CardContent>
            </Card>
        </AdminLayout>
    );
}
