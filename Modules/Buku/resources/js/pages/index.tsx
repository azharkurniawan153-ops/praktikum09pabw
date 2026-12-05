import AppPagination, { type PaginationLink } from '@/components/app-pagination';
import FlashMessage from '@/components/flash-message';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { useState, type FormEvent } from 'react';

interface Buku {
    id: number;
    judul: string;
    penulis: string;
    penerbit: string;
    tahun_terbit: number;
    stok: number;
}

interface Props {
    buku: {
        data: Buku[];
        links: PaginationLink[];
        from: number | null;
        to: number | null;
        total: number;
    };
    filters: { search: string };
}

export default function Index({ buku, filters }: Props) {
    const { auth } = usePage<{ auth: { role?: string } }>().props;
    const isAdmin = auth.role === 'admin';
    const [search, setSearch] = useState(filters.search ?? '');

    const cari = (e: FormEvent) => {
        e.preventDefault();
        router.get('/buku', { search }, { preserveState: true, replace: true });
    };

    const resetCari = () => {
        setSearch('');
        router.get('/buku', {}, { preserveState: true, replace: true });
    };

    const hapus = (item: Buku) => {
        if (!confirm(`Hapus buku "${item.judul}"?`)) {
            return;
        }
        router.delete(`/buku/${item.id}`, { preserveScroll: true });
    };

    return (
        <AppLayout breadcrumbs={[{ title: 'Buku', href: '/buku' }]}>
            <Head title="Data Buku" />
            <div className="flex flex-1 flex-col gap-4 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <h1 className="text-xl font-semibold">Data Buku</h1>
                    {isAdmin && (
                        <Button asChild>
                            <Link href="/buku/create">+ Tambah Buku</Link>
                        </Button>
                    )}
                </div>

                <FlashMessage />

                <form onSubmit={cari} className="flex max-w-md gap-2">
                    <Input
                        placeholder="Cari judul, penulis, atau penerbit..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <Button type="submit">Cari</Button>
                    {filters.search && (
                        <Button type="button" variant="outline" onClick={resetCari}>
                            Reset
                        </Button>
                    )}
                </form>

                <div className="overflow-x-auto rounded-md border">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-muted/50 text-xs uppercase">
                            <tr>
                                <th className="px-4 py-3">No</th>
                                <th className="px-4 py-3">Judul</th>
                                <th className="px-4 py-3">Penulis</th>
                                <th className="px-4 py-3">Penerbit</th>
                                <th className="px-4 py-3">Tahun</th>
                                <th className="px-4 py-3">Stok</th>
                                {isAdmin && <th className="px-4 py-3">Aksi</th>}
                            </tr>
                        </thead>
                        <tbody>
                            {buku.data.length === 0 && (
                                <tr>
                                    <td colSpan={isAdmin ? 7 : 6} className="text-muted-foreground px-4 py-6 text-center">
                                        Data buku tidak ditemukan.
                                    </td>
                                </tr>
                            )}
                            {buku.data.map((item, i) => (
                                <tr key={item.id} className="border-t">
                                    <td className="px-4 py-3">{(buku.from ?? 1) + i}</td>
                                    <td className="px-4 py-3 font-medium">{item.judul}</td>
                                    <td className="px-4 py-3">{item.penulis}</td>
                                    <td className="px-4 py-3">{item.penerbit}</td>
                                    <td className="px-4 py-3">{item.tahun_terbit}</td>
                                    <td className="px-4 py-3">{item.stok}</td>
                                    {isAdmin && (
                                        <td className="px-4 py-3">
                                            <div className="flex gap-2">
                                                <Button size="sm" variant="outline" asChild>
                                                    <Link href={`/buku/${item.id}/edit`}>Ubah</Link>
                                                </Button>
                                                <Button size="sm" variant="destructive" onClick={() => hapus(item)}>
                                                    Hapus
                                                </Button>
                                            </div>
                                        </td>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-muted-foreground text-sm">
                        Menampilkan {buku.from ?? 0} - {buku.to ?? 0} dari {buku.total} buku
                    </p>
                    <AppPagination links={buku.links} />
                </div>
            </div>
        </AppLayout>
    );
}
