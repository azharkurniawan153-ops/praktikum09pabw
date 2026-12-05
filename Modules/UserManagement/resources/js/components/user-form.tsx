import FieldError from '@/components/field-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Link } from '@inertiajs/react';
import type { FormEvent } from 'react';

export interface UserFormData {
    name: string;
    email: string;
    role: string;
    password: string;
    password_confirmation: string;
}

interface Props {
    data: UserFormData;
    setData: <K extends keyof UserFormData>(key: K, value: UserFormData[K]) => void;
    errors: Partial<Record<keyof UserFormData, string>>;
    processing: boolean;
    onSubmit: (e: FormEvent<HTMLFormElement>) => void;
    submitLabel: string;
    isEdit?: boolean;
    isSelf?: boolean;
}

export default function UserForm({ data, setData, errors, processing, onSubmit, submitLabel, isEdit, isSelf }: Props) {
    return (
        <form onSubmit={onSubmit} className="max-w-xl space-y-4" noValidate>
            <div>
                <Label htmlFor="name">Nama</Label>
                <Input id="name" value={data.name} onChange={(e) => setData('name', e.target.value)} />
                <FieldError message={errors.name} />
            </div>
            <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={data.email} onChange={(e) => setData('email', e.target.value)} />
                <FieldError message={errors.email} />
            </div>
            <div>
                <Label htmlFor="role">Role</Label>
                <select
                    id="role"
                    value={data.role}
                    disabled={isSelf}
                    onChange={(e) => setData('role', e.target.value)}
                    className="border-input bg-background h-9 w-full rounded-md border px-3 text-sm disabled:opacity-60"
                >
                    <option value="user">user (anggota)</option>
                    <option value="admin">admin (petugas)</option>
                </select>
                {isSelf && (
                    <p className="text-muted-foreground mt-1 text-xs">Role akun Anda sendiri tidak dapat diturunkan.</p>
                )}
                <FieldError message={errors.role} />
            </div>
            <div>
                <Label htmlFor="password">Password {isEdit && '(kosongkan jika tidak diganti)'}</Label>
                <Input
                    id="password"
                    type="password"
                    value={data.password}
                    onChange={(e) => setData('password', e.target.value)}
                />
                <FieldError message={errors.password} />
            </div>
            <div>
                <Label htmlFor="password_confirmation">Konfirmasi Password</Label>
                <Input
                    id="password_confirmation"
                    type="password"
                    value={data.password_confirmation}
                    onChange={(e) => setData('password_confirmation', e.target.value)}
                />
                <FieldError message={errors.password_confirmation} />
            </div>
            <div className="flex gap-2">
                <Button type="submit" disabled={processing}>
                    {processing ? 'Menyimpan...' : submitLabel}
                </Button>
                <Button type="button" variant="outline" asChild>
                    <Link href="/users">Batal</Link>
                </Button>
            </div>
        </form>
    );
}
