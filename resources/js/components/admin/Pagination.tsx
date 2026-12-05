import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { PaginationLink } from '@/types/admin';

interface PaginationProps {
    links: PaginationLink[];
    total: number;
}

export function Pagination({ links, total }: PaginationProps) {
    if (total === 0 || links.length === 0) {
        return <div />;
    }

    return (
        <nav className="flex flex-wrap items-center gap-1" aria-label="Pagination">
            {links.map((link, idx) => {
                const isPrev = idx === 0;
                const isNext = idx === links.length - 1;
                const isArrow = isPrev || isNext;

                const content = isPrev ? (
                    <ChevronLeft className="h-4 w-4" />
                ) : isNext ? (
                    <ChevronRight className="h-4 w-4" />
                ) : (
                    <span dangerouslySetInnerHTML={{ __html: link.label }} />
                );

                const ariaLabel = isPrev
                    ? 'Halaman sebelumnya'
                    : isNext
                      ? 'Halaman berikutnya'
                      : `Halaman ${link.label}`;

                if (link.url) {
                    return (
                        <Link
                            key={`${link.label}-${idx}`}
                            href={link.url}
                            preserveScroll
                            preserveState
                            aria-label={ariaLabel}
                            aria-current={link.active ? 'page' : undefined}
                            className={`inline-flex h-8 min-w-8 items-center justify-center rounded-md px-2 text-xs font-semibold transition-colors ${
                                link.active
                                    ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-400'
                                    : isArrow
                                      ? 'text-gray-500 hover:bg-gray-100 hover:text-gray-800 dark:text-gray-400 dark:hover:bg-gray-700/60 dark:hover:text-gray-200'
                                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700/60 dark:hover:text-white'
                            }`}
                        >
                            {content}
                        </Link>
                    );
                }

                return (
                    <span
                        key={`${link.label}-${idx}`}
                        aria-label={ariaLabel}
                        aria-disabled="true"
                        className="inline-flex h-8 min-w-8 cursor-not-allowed items-center justify-center rounded-md px-2 text-xs font-semibold text-gray-300 dark:text-gray-600"
                    >
                        {content}
                    </span>
                );
            })}
        </nav>
    );
}
