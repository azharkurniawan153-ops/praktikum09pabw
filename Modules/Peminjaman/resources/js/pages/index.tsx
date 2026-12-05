import FieldError from '@/components/field-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { ajax, HttpError } from '@/lib/ajax';
import { Head } from '@inertiajs/react';
import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';

interface Peminjaman {
    id: number;
    nama_peminjam: string;
    judul_buku: string;
    tanggal_pinjam: string;
    tanggal_kembali: string;
    status: 'Dipinjam' | 'Dikembalikan';
    bukti_path: string | null;
    bukti_url: string | null;
}

type Errors = Record<string, string[]>;

const formKosong = {
    nama_peminjam: '',
    judul_buku: '',
    tanggal_pinjam: '',
    tanggal_kembali: '',
    status: 'Dipinjam',
};

const tanggalIndo = (s: string) =>
    new Date(`${s}T00:00:00`).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });

export default function Index() {
    const [items, setItems] = useState<Peminjaman[]>([]);
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState(formKosong);
    const [file, setFile] = useState<File | null>(null);
    const [editing, setEditing] = useState<Peminjaman | null>(null);
    const [errors, setErrors] = useState<Errors>({});
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
    const [saving, setSaving] = useState(false);
    const [search, setSearch] = useState('');
    const fileRef = useRef<HTMLInputElement>(null);

    // TAMPIL: GET /peminjaman/data
    const loadData = useCallback(async (q = '') => {
        setLoading(true);
        try {
            const res = await ajax<{ data: Peminjaman[] }>(`/peminjaman/data?search=${encodeURIComponent(q)}`);
            setItems(res.data);
        } catch (e) {
            setMessage({ type: 'error', text: e instanceof Error ? e.message : 'Gagal memuat data.' });
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadData();
    }, [loadData]);

    const resetForm = () => {
        setForm(formKosong);
        setFile(null);
        setEditing(null);
        setErrors({});
        if (fileRef.current) {
            fileRef.current.value = '';
        }
    };

    // TAMBAH (POST) dan UBAH (POST + _method=PUT) memakai FormData agar bisa kirim berkas
    const submit = async (e: FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setErrors({});
        setMessage(null);

        const body = new FormData();
        Object.entries(form).forEach(([k, v]) => body.append(k, v));
        if (file) {
            body.append('bukti', file);
        }
        if (editing) {
            body.append('_method', 'PUT');
        }

        try {
            const res = await ajax<{ message: string }>(
                editing ? `/peminjaman/data/${editing.id}` : '/peminjaman/data',
                { method: 'POST', body },
            );
            setMessage({ type: 'success', text: res.message });
            resetForm();
            await loadData(search);
        } catch (err) {
            if (err instanceof HttpError && err.status === 422) {
                setErrors(err.errors); // tampilkan error 422 di bawah tiap input
            } else {
                setMessage({ type: 'error', text: err instanceof Error ? err.message : 'Terjadi kesalahan.' });
            }
        } finally {
            setSaving(false);
        }
    };

    const mulaiUbah = (item: Peminjaman) => {
        setEditing(item);
        setErrors({});
        setMessage(null);
        setFile(null);
        if (fileRef.current) {
            fileRef.current.value = '';
        }
        setForm({
            nama_peminjam: item.nama_peminjam,
            judul_buku: item.judul_buku,
            tanggal_pinjam: item.tanggal_pinjam,
            tanggal_kembali: item.tanggal_kembali,
            status: item.status,
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // HAPUS: DELETE /peminjaman/data/{id}
    const hapus = async (item: Peminjaman) => {
        if (!confirm(`Hapus data peminjaman "${item.judul_buku}" oleh ${item.nama_peminjam}?`)) {
            return;
        }
        try {
            const res = await ajax<{ message: string }>(`/peminjaman/data/${item.id}`, { method: 'DELETE' });
            setMessage({ type: 'success', text: res.message });
            if (editing?.id === item.id) {
                resetForm();
            }
            await loadData(search);
        } catch (err) {
            setMessage({ type: 'error', text: err instanceof Error ? err.message : 'Gagal menghapus data.' });
        }
    };

    const err = (name: string) => errors[name]?.[0];

    return (
        <AppLayout breadcrumbs={[{ title: 'Peminjaman', href: '/peminjaman' }]}>
            <Head title="Peminjaman" />
            <div className="flex flex-1 flex-col gap-4 p-4">
                <h1 className="text-xl font-semibold">Data Peminjaman</h1>

                {message && (
                    <div
                        role={message.type === 'success' ? 'status' : 'alert'}
                        className={`rounded-md border px-4 py-3 text-sm ${
                            message.type === 'success'
                                ? 'border-green-300 bg-green-50 text-green-800'
                                : 'border-red-300 bg-red-50 text-red-800'
                        }`}
                    >
                        {message.text}
                    </div>
                )}

                {/* FORM TAMBAH / UBAH */}
                <form onSubmit={submit} className="space-y-4 rounded-md border p-4" noValidate>
                    <h2 className="font-medium">{editing ? `Ubah Peminjaman #${editing.id}` : 'Tambah Peminjaman'}</h2>

                    <div className="grid gap-4 md:grid-cols-2">
                        <div>
                            <Label htmlFor="nama_peminjam">Nama Peminjam</Label>
                            <Input
                                id="nama_peminjam"
                                value={form.nama_peminjam}
                                onChange={(e) => setForm({ ...form, nama_peminjam: e.target.value })}
                            />
                            <FieldError message={err('nama_peminjam')} />
                        </div>
                        <div>
                            <Label htmlFor="judul_buku">Judul Buku</Label>
                            <Input
                                id="judul_buku"
                                value={form.judul_buku}
                                onChange={(e) => setForm({ ...form, judul_buku: e.target.value })}
                            />
                            <FieldError message={err('judul_buku')} />
                        </div>
                        <div>
                            <Label htmlFor="tanggal_pinjam">Tanggal Pinjam</Label>
                            <Input
                                id="tanggal_pinjam"
                                type="date"
                                value={form.tanggal_pinjam}
                                onChange={(e) => setForm({ ...form, tanggal_pinjam: e.target.value })}
                            />
                            <FieldError message={err('tanggal_pinjam')} />
                        </div>
                        <div>
                            <Label htmlFor="tanggal_kembali">Tanggal Kembali</Label>
                            <Input
                                id="tanggal_kembali"
                                type="date"
                                value={form.tanggal_kembali}
                                onChange={(e) => setForm({ ...form, tanggal_kembali: e.target.value })}
                            />
                            <FieldError message={err('tanggal_kembali')} />
                        </div>
                        <div>
                            <Label htmlFor="status">Status</Label>
                            <select
                                id="status"
                                value={form.status}
                                onChange={(e) => setForm({ ...form, status: e.target.value })}
                                className="border-input bg-background h-9 w-full rounded-md border px-3 text-sm"
                            >
                                <option value="Dipinjam">Dipinjam</option>
                                <option value="Dikembalikan">Dikembalikan</option>
                            </select>
                            <FieldError message={err('status')} />
                        </div>
                        <div>
                            <Label htmlFor="bukti">Foto Bukti Peminjaman (jpg/png/pdf, maks 2 MB)</Label>
                            <Input
                                id="bukti"
                                type="file"
                                ref={fileRef}
                                accept=".jpg,.jpeg,.png,.pdf"
                                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                            />
                            {editing?.bukti_url && (
                                <p className="text-muted-foreground mt-1 text-xs">
                                    Berkas saat ini:{' '}
                                    <a href={editing.bukti_url} target="_blank" rel="noreferrer" className="underline">
                                        lihat bukti
                                    </a>
                                    . Pilih berkas baru untuk menggantinya.
                                </p>
                            )}
                            <FieldError message={err('bukti')} />
                        </div>
                    </div>

                    <div className="flex gap-2">
                        <Button type="submit" disabled={saving}>
                            {saving ? 'Menyimpan...' : editing ? 'Simpan Perubahan' : 'Simpan'}
                        </Button>
                        {editing && (
                            <Button type="button" variant="outline" onClick={resetForm}>
                                Batal
                            </Button>
                        )}
                    </div>
                </form>

                {/* PENCARIAN */}
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        loadData(search);
                    }}
                    className="flex max-w-md gap-2"
                >
                    <Input
                        placeholder="Cari nama peminjam atau judul buku..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <Button type="submit" variant="secondary">
                        Cari
                    </Button>
                </form>

                {/* TABEL */}
                <div className="overflow-x-auto rounded-md border">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-muted/50 text-xs uppercase">
                            <tr>
                                <th className="px-4 py-3">No</th>
                                <th className="px-4 py-3">Peminjam</th>
                                <th className="px-4 py-3">Judul Buku</th>
                                <th className="px-4 py-3">Tgl Pinjam</th>
                                <th className="px-4 py-3">Tgl Kembali</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3">Bukti</th>
                                <th className="px-4 py-3">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading && (
                                <tr>
                                    <td colSpan={8} className="text-muted-foreground px-4 py-6 text-center">
                                        Memuat data...
                                    </td>
                                </tr>
                            )}
                            {!loading && items.length === 0 && (
                                <tr>
                                    <td colSpan={8} className="text-muted-foreground px-4 py-6 text-center">
                                        Belum ada data peminjaman.
                                    </td>
                                </tr>
                            )}
                            {!loading &&
                                items.map((item, i) => (
                                    <tr key={item.id} className="border-t">
                                        <td className="px-4 py-3">{i + 1}</td>
                                        <td className="px-4 py-3 font-medium">{item.nama_peminjam}</td>
                                        <td className="px-4 py-3">{item.judul_buku}</td>
                                        <td className="px-4 py-3">{tanggalIndo(item.tanggal_pinjam)}</td>
                                        <td className="px-4 py-3">{tanggalIndo(item.tanggal_kembali)}</td>
                                        <td className="px-4 py-3">
                                            <span
                                                className={`rounded-full px-2 py-0.5 text-xs ${
                                                    item.status === 'Dipinjam'
                                                        ? 'bg-amber-100 text-amber-800'
                                                        : 'bg-green-100 text-green-800'
                                                }`}
                                            >
                                                {item.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3">
                                            {item.bukti_url ? (
                                                <a
                                                    href={item.bukti_url}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="text-blue-600 underline"
                                                >
                                                    Lihat
                                                </a>
                                            ) : (
                                                <span className="text-muted-foreground">-</span>
                                            )}
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex gap-2">
                                                <Button size="sm" variant="outline" onClick={() => mulaiUbah(item)}>
                                                    Ubah
                                                </Button>
                                                <Button size="sm" variant="destructive" onClick={() => hapus(item)}>
                                                    Hapus
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}
