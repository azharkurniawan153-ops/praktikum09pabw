import AppLayout from '@/layouts/app-layout';
import { Head, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import BukuForm from '../components/buku-form';

export default function Create() {
    const form = useForm({
        judul: '',
        penulis: '',
        penerbit: '',
        tahun_terbit: '',
        stok: '',
    });

    const submit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        form.post('/buku');
    };

    return (
        <AppLayout
            breadcrumbs={[
                { title: 'Buku', href: '/buku' },
                { title: 'Tambah', href: '/buku/create' },
            ]}
        >
            <Head title="Tambah Buku" />
            <div className="flex flex-1 flex-col gap-4 p-4">
                <h1 className="text-xl font-semibold">Tambah Buku</h1>
                <BukuForm
                    data={form.data}
                    setData={form.setData}
                    errors={form.errors}
                    processing={form.processing}
                    onSubmit={submit}
                    submitLabel="Simpan"
                />
            </div>
        </AppLayout>
    );
}
