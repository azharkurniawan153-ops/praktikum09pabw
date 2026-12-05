import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Head, Link } from '@inertiajs/react';

const pesan: Record<number, { judul: string; isi: string }> = {
    403: { judul: 'Akses Ditolak', isi: 'Anda tidak memiliki hak akses ke halaman ini. Halaman ini khusus admin.' },
    404: { judul: 'Halaman Tidak Ditemukan', isi: 'Halaman yang Anda cari tidak ada.' },
};

export default function ErrorPage({ status }: { status: number }) {
    const info = pesan[status] ?? { judul: 'Terjadi Kesalahan', isi: 'Terjadi kesalahan pada server.' };

    return (
        <AppLayout breadcrumbs={[{ title: `Error ${status}`, href: '#' }]}>
            <Head title={`${status} - ${info.judul}`} />
            <div className="flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center">
                <p className="text-7xl font-bold text-red-600">{status}</p>
                <h1 className="text-2xl font-semibold">{info.judul}</h1>
                <p className="text-muted-foreground max-w-md">{info.isi}</p>
                <Button asChild>
                    <Link href="/dashboard">Kembali ke Dashboard</Link>
                </Button>
            </div>
        </AppLayout>
    );
}
