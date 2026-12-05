import AppLayout from '@/layouts/app-layout';
import { Head, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import BukuForm from '../components/buku-form';

interface Props {
    buku: {
        id: number;
        judul: string;
        penulis: string;
        penerbit: string;
        tahun_terbit: number;
        stok: number;
    };
}

export default function Edit({ buku }: Props) {
    const form = useForm({
        judul: buku.judul,
        penulis: buku.penulis,
        penerbit: buku.penerbit,
        tahun_terbit: String(buku.tahun_terbit),
        stok: String(buku.stok),
    });

    const submit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        form.put(`/buku/${buku.id}`);
    };

    return (
        <AppLayout
            breadcrumbs={[
                { title: 'Buku', href: '/buku' },
                { title: 'Ubah', href: `/buku/${buku.id}/edit` },
            ]}
        >
            <Head title="Ubah Buku" />
            <div className="flex flex-1 flex-col gap-4 p-4">
                <h1 className="text-xl font-semibold">Ubah Buku</h1>
                <BukuForm
                    data={form.data}
                    setData={form.setData}
                    errors={form.errors}
                    processing={form.processing}
                    onSubmit={submit}
                    submitLabel="Simpan Perubahan"
                />
            </div>
        </AppLayout>
    );
}
