import AppLayout from '@/layouts/app-layout';
import { Head, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import UserForm from '../components/user-form';

export default function Create() {
    const form = useForm({
        name: '',
        email: '',
        role: 'user',
        password: '',
        password_confirmation: '',
    });

    const submit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        form.post('/users');
    };

    return (
        <AppLayout
            breadcrumbs={[
                { title: 'Manajemen User', href: '/users' },
                { title: 'Tambah', href: '/users/create' },
            ]}
        >
            <Head title="Tambah User" />
            <div className="flex flex-1 flex-col gap-4 p-4">
                <h1 className="text-xl font-semibold">Tambah User</h1>
                <UserForm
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
