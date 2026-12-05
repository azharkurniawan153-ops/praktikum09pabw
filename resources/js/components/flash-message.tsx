import { usePage } from '@inertiajs/react';

/** Menampilkan pesan berhasil/gagal dari shared props (flash) setelah tambah, ubah, hapus. */
export default function FlashMessage() {
    const { flash } = usePage<{ flash?: { success?: string | null; error?: string | null } }>().props;

    if (!flash?.success && !flash?.error) {
        return null;
    }

    return (
        <div className="space-y-2">
            {flash.success && (
                <div
                    role="status"
                    className="rounded-md border border-green-300 bg-green-50 px-4 py-3 text-sm text-green-800 dark:border-green-800 dark:bg-green-950 dark:text-green-200"
                >
                    {flash.success}
                </div>
            )}
            {flash.error && (
                <div
                    role="alert"
                    className="rounded-md border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200"
                >
                    {flash.error}
                </div>
            )}
        </div>
    );
}
