import FieldError from '@/components/field-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Link } from '@inertiajs/react';
import type { FormEvent } from 'react';

export interface BukuFormData {
    judul: string;
    penulis: string;
    penerbit: string;
    tahun_terbit: string;
    stok: string;
}

interface Props {
    data: BukuFormData;
    setData: <K extends keyof BukuFormData>(key: K, value: BukuFormData[K]) => void;
    errors: Partial<Record<keyof BukuFormData, string>>;
    processing: boolean;
    onSubmit: (e: FormEvent<HTMLFormElement>) => void;
    submitLabel: string;
}

export default function BukuForm({ data, setData, errors, processing, onSubmit, submitLabel }: Props) {
    return (
        <form onSubmit={onSubmit} className="max-w-xl space-y-4" noValidate>
            <div>
                <Label htmlFor="judul">Judul</Label>
                <Input id="judul" value={data.judul} onChange={(e) => setData('judul', e.target.value)} />
                <FieldError message={errors.judul} />
            </div>
            <div>
                <Label htmlFor="penulis">Penulis</Label>
                <Input id="penulis" value={data.penulis} onChange={(e) => setData('penulis', e.target.value)} />
                <FieldError message={errors.penulis} />
            </div>
            <div>
                <Label htmlFor="penerbit">Penerbit</Label>
                <Input id="penerbit" value={data.penerbit} onChange={(e) => setData('penerbit', e.target.value)} />
                <FieldError message={errors.penerbit} />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <Label htmlFor="tahun_terbit">Tahun Terbit</Label>
                    <Input
                        id="tahun_terbit"
                        type="number"
                        value={data.tahun_terbit}
                        onChange={(e) => setData('tahun_terbit', e.target.value)}
                    />
                    <FieldError message={errors.tahun_terbit} />
                </div>
                <div>
                    <Label htmlFor="stok">Stok</Label>
                    <Input id="stok" type="number" value={data.stok} onChange={(e) => setData('stok', e.target.value)} />
                    <FieldError message={errors.stok} />
                </div>
            </div>
            <div className="flex gap-2">
                <Button type="submit" disabled={processing}>
                    {processing ? 'Menyimpan...' : submitLabel}
                </Button>
                <Button type="button" variant="outline" asChild>
                    <Link href="/buku">Batal</Link>
                </Button>
            </div>
        </form>
    );
}
