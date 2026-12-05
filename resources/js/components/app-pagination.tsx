import { Link } from '@inertiajs/react';

export interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

/** Pagination dari objek paginator Laravel (props.links). */
export default function AppPagination({ links }: { links: PaginationLink[] }) {
    if (links.length <= 3) {
        return null; // hanya 1 halaman
    }

    return (
        <nav className="flex flex-wrap items-center gap-1" aria-label="Pagination">
            {links.map((link, i) => {
                const label = i === 0 ? '‹ Sebelumnya' : i === links.length - 1 ? 'Berikutnya ›' : link.label;
                const base = 'rounded-md border px-3 py-1 text-sm';

                if (!link.url) {
                    return (
                        <span key={i} className={`${base} text-muted-foreground opacity-50`}>
                            {label}
                        </span>
                    );
                }

                return (
                    <Link
                        key={i}
                        href={link.url}
                        preserveScroll
                        className={`${base} ${link.active ? 'bg-primary text-primary-foreground' : 'hover:bg-accent'}`}
                    >
                        {label}
                    </Link>
                );
            })}
        </nav>
    );
}
