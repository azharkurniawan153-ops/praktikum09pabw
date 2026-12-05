/**
 * Helper fetch() untuk modul Peminjaman (AJAX).
 * - Membaca cookie XSRF-TOKEN dan mengirimnya lewat header X-XSRF-TOKEN (CSRF Laravel)
 * - Selalu meminta JSON (Accept: application/json) sehingga error validasi menjadi 422 JSON
 */
export class HttpError extends Error {
    status: number;
    errors: Record<string, string[]>;

    constructor(status: number, message: string, errors: Record<string, string[]> = {}) {
        super(message);
        this.status = status;
        this.errors = errors;
    }
}

function xsrfToken(): string {
    const match = document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]*)/);

    return match ? decodeURIComponent(match[1]) : '';
}

interface AjaxOptions {
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
    body?: FormData | null;
}

export async function ajax<T = unknown>(url: string, options: AjaxOptions = {}): Promise<T> {
    const response = await fetch(url, {
        method: options.method ?? 'GET',
        body: options.body ?? undefined,
        credentials: 'same-origin',
        headers: {
            Accept: 'application/json',
            'X-Requested-With': 'XMLHttpRequest',
            'X-XSRF-TOKEN': xsrfToken(),
        },
    });

    let payload: { message?: string; errors?: Record<string, string[]> } | null = null;

    try {
        payload = await response.json();
    } catch {
        payload = null;
    }

    if (!response.ok) {
        throw new HttpError(
            response.status,
            payload?.message ?? 'Terjadi kesalahan pada server.',
            payload?.errors ?? {},
        );
    }

    return payload as T;
}
