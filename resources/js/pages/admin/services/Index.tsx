import { Head, Link, router } from '@inertiajs/react';
import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AdminLayout from '@/layouts/AdminLayout';

export interface Service {
    id: number;
    title: string;
    description: string;
    is_active: boolean;
}

export default function Index({ services }: { services: Service[] }) {
    function handleDelete(service: Service) {
        if (confirm(`Hapus layanan "${service.title}"?`)) {
            router.delete(`/admin/services/${service.id}`);
        }
    }

    return (
        <AdminLayout>
            <Head title="Kelola Layanan" />

            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle>Daftar Layanan Perusahaan</CardTitle>
                    <Link href="/admin/services/create" className={buttonVariants()}>
                        + Tambah Layanan
                    </Link>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Judul</TableHead>
                                <TableHead>Deskripsi</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Aksi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {services.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={4} className="text-center text-muted-foreground">
                                        Belum ada layanan.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                services.map((service) => (
                                    <TableRow key={service.id}>
                                        <TableCell className="font-medium">{service.title}</TableCell>
                                        <TableCell className="max-w-xs truncate text-muted-foreground">
                                            {service.description}
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant={service.is_active ? 'default' : 'secondary'}>
                                                {service.is_active ? 'Aktif' : 'Nonaktif'}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="space-x-2 text-right">
                                            <Link
                                                href={`/admin/services/${service.id}/edit`}
                                                className={buttonVariants({ variant: 'outline', size: 'sm' })}
                                            >
                                                Edit
                                            </Link>
                                            <Button
                                                variant="destructive"
                                                size="sm"
                                                onClick={() => handleDelete(service)}
                                            >
                                                Hapus
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </AdminLayout>
    );
}
