import AppPagination, { type PaginationLink } from '@/components/app-pagination';
import FlashMessage from '@/components/flash-message';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { useState, type FormEvent } from 'react';

interface UserItem {
    id: number;
    name: string;
    email: string;
    role: 'admin' | 'user';
}

interface Props {
    users: {
        data: UserItem[];
        links: PaginationLink[];
        from: number | null;
        to: number | null;
        total: number;
    };
    filters: { search: string };
}

export default function Index({ users, filters }: Props) {
    const { auth } = usePage<{ auth: { user: { id: number } } }>().props;
    const [search, setSearch] = useState(filters.search ?? '');

    const cari = (e: FormEvent) => {
        e.preventDefault();
        router.get('/users', { search }, { preserveState: true, replace: true });
    };

    const hapus = (item: UserItem) => {
        if (!confirm(`Hapus user "${item.name}"?`)) {
            return;
        }
        router.delete(`/users/${item.id}`, { preserveScroll: true });
    };

    return (
        <AppLayout breadcrumbs={[{ title: 'Manajemen User', href: '/users' }]}>
            <Head title="Manajemen User" />
            <div className="flex flex-1 flex-col gap-4 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <h1 className="text-xl font-semibold">Manajemen User</h1>
                    <Button asChild>
                        <Link href="/users/create">+ Tambah User</Link>
                    </Button>
                </div>

                <FlashMessage />

                <form onSubmit={cari} className="flex max-w-md gap-2">
                    <Input placeholder="Cari nama atau email..." value={search} onChange={(e) => setSearch(e.target.value)} />
                    <Button type="submit">Cari</Button>
                </form>

                <div className="overflow-x-auto rounded-md border">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-muted/50 text-xs uppercase">
                            <tr>
                                <th className="px-4 py-3">No</th>
                                <th className="px-4 py-3">Nama</th>
                                <th className="px-4 py-3">Email</th>
                                <th className="px-4 py-3">Role</th>
                                <th className="px-4 py-3">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.data.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="text-muted-foreground px-4 py-6 text-center">
                                        User tidak ditemukan.
                                    </td>
                                </tr>
                            )}
                            {users.data.map((item, i) => {
                                const isSelf = item.id === auth.user.id;

                                return (
                                    <tr key={item.id} className="border-t">
                                        <td className="px-4 py-3">{(users.from ?? 1) + i}</td>
                                        <td className="px-4 py-3 font-medium">
                                            {item.name}
                                            {isSelf && <span className="text-muted-foreground ml-2 text-xs">(Anda)</span>}
                                        </td>
                                        <td className="px-4 py-3">{item.email}</td>
                                        <td className="px-4 py-3">
                                            <span
                                                className={`rounded-full px-2 py-0.5 text-xs ${
                                                    item.role === 'admin'
                                                        ? 'bg-blue-100 text-blue-800'
                                                        : 'bg-gray-100 text-gray-800'
                                                }`}
                                            >
                                                {item.role}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex gap-2">
                                                <Button size="sm" variant="outline" asChild>
                                                    <Link href={`/users/${item.id}/edit`}>Ubah</Link>
                                                </Button>
                                                {!isSelf && (
                                                    <Button size="sm" variant="destructive" onClick={() => hapus(item)}>
                                                        Hapus
                                                    </Button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-muted-foreground text-sm">
                        Menampilkan {users.from ?? 0} - {users.to ?? 0} dari {users.total} user
                    </p>
                    <AppPagination links={users.links} />
                </div>
            </div>
        </AppLayout>
    );
}
