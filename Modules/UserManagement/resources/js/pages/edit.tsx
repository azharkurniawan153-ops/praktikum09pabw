import AppLayout from '@/layouts/app-layout';
import { Head, useForm, usePage } from '@inertiajs/react';
import type { FormEvent } from 'react';
import UserForm from '../components/user-form';

interface Props {
    user: { id: number; name: string; email: string; role: string };
}

export default function Edit({ user }: Props) {
    const { auth } = usePage<{ auth: { user: { id: number } } }>().props;
    const isSelf = user.id === auth.user.id;

    const form = useForm({
        name: user.name,
        email: user.email,
        role: user.role,
        password: '',
        password_confirmation: '',
    });

    const submit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        form.put(`/users/${user.id}`);
    };

    return (
        <AppLayout
            breadcrumbs={[
                { title: 'Manajemen User', href: '/users' },
                { title: 'Ubah', href: `/users/${user.id}/edit` },
            ]}
        >
            <Head title="Ubah User" />
            <div className="flex flex-1 flex-col gap-4 p-4">
                <h1 className="text-xl font-semibold">Ubah User</h1>
                <UserForm
                    data={form.data}
                    setData={form.setData}
                    errors={form.errors}
                    processing={form.processing}
                    onSubmit={submit}
                    submitLabel="Simpan Perubahan"
                    isEdit
                    isSelf={isSelf}
                />
            </div>
        </AppLayout>
    );
}
