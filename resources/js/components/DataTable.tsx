import { Link, router } from '@inertiajs/react';
import { ChevronDown, ChevronsUpDown, ChevronUp, CirclePlus, Filter, Search, X } from 'lucide-react';
import { type FormEvent, type ReactNode, useCallback, useEffect, useState } from 'react';
import { Pagination } from '@/components/admin/Pagination';
import { Button, buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import type { PaginatedData, TableFilters } from '@/types/admin';

export interface DataTableColumn<T> {
    key: string;
    label: string;
    sortKey?: string;
    headerClassName?: string;
    cellClassName?: string;
    render: (row: T) => ReactNode;
}

export interface DataTableFilterOption {
    label: string;
    value: string;
}

export interface DataTableFilterField {
    key: string;
    label: string;
    options: DataTableFilterOption[];
}

export interface DataTablePrimaryAction {
    label: string;
    href?: string;
    onClick?: () => void;
    icon?: ReactNode;
}

interface DataTableProps<T> {
    title?: string;
    data: PaginatedData<T>;
    columns: DataTableColumn<T>[];
    filters: TableFilters;
    baseUrl: string;
    rowKey: (row: T) => string | number;
    searchPlaceholder?: string;
    emptyMessage?: string;
    perPageOptions?: number[];
    filterFields?: DataTableFilterField[];
    showRowNumber?: boolean;
    secondaryAction?: ReactNode;
    primaryAction?: DataTablePrimaryAction;
}

const EMPTY_FILTER_FIELDS: DataTableFilterField[] = [];
const ALL_OPTION_VALUE = '__all__';

export function DataTable<T>({
    title,
    data,
    columns,
    filters,
    baseUrl,
    rowKey,
    searchPlaceholder = 'Cari data...',
    emptyMessage = 'Tidak ada data yang ditemukan.',
    perPageOptions = [10, 25, 50, 100],
    filterFields = EMPTY_FILTER_FIELDS,
    showRowNumber = true,
    secondaryAction,
    primaryAction,
}: DataTableProps<T>) {
    const [search, setSearch] = useState(filters.search ?? '');
    const [filterOpen, setFilterOpen] = useState(false);
    const [draftExtra, setDraftExtra] = useState<Record<string, string>>(() =>
        Object.fromEntries(filterFields.map((field) => [field.key, String(filters[field.key] ?? '')])),
    );

    useEffect(() => {
        setSearch(filters.search ?? '');
    }, [filters.search]);

    useEffect(() => {
        if (!filterOpen) {
            return;
        }
        setDraftExtra(Object.fromEntries(filterFields.map((field) => [field.key, String(filters[field.key] ?? '')])));
    }, [filterOpen, filters, filterFields]);

    const visit = useCallback(
        (overrides: Record<string, string | number | undefined>) => {
            const params: Record<string, string | number> = {
                sort: String(overrides.sort ?? filters.sort),
                dir: String(overrides.dir ?? filters.dir),
                per_page: Number(overrides.per_page ?? filters.per_page),
            };

            const nextSearch = String(overrides.search ?? search).trim();
            if (nextSearch) {
                params.search = nextSearch;
            }

            for (const field of filterFields) {
                const rawValue = field.key in overrides ? overrides[field.key] : (filters[field.key] ?? '');
                const value = String(rawValue ?? '').trim();
                if (value) {
                    params[field.key] = value;
                }
            }

            router.get(baseUrl, params, {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            });
        },
        [baseUrl, filterFields, filters, search],
    );

    useEffect(() => {
        const trimmed = search.trim();
        const current = (filters.search ?? '').trim();
        if (trimmed === current) {
            return;
        }

        const timer = window.setTimeout(() => {
            visit({ search: trimmed });
        }, 350);

        return () => window.clearTimeout(timer);
    }, [search, filters.search, visit]);

    function handleSearchSubmit(e: FormEvent) {
        e.preventDefault();
        visit({ search: search.trim() });
    }

    function handleClearSearch() {
        setSearch('');
        visit({ search: '' });
    }

    function handleSort(columnSortKey: string) {
        const nextDir: 'asc' | 'desc' = filters.sort === columnSortKey && filters.dir === 'asc' ? 'desc' : 'asc';
        visit({ sort: columnSortKey, dir: nextDir });
    }

    function handlePerPageChange(nextPerPage: number) {
        visit({ per_page: nextPerPage });
    }

    function handleApplyFilters() {
        visit({ ...draftExtra });
        setFilterOpen(false);
    }

    function handleResetFilters() {
        setFilterOpen(false);
        visit(Object.fromEntries(filterFields.map((field) => [field.key, ''])));
    }

    const activeFilterCount = filterFields.reduce((count, field) => (filters[field.key] ? count + 1 : count), 0);
    const startNumber = data.from ?? (data.current_page - 1) * data.per_page + 1;
    const totalColumns = columns.length + (showRowNumber ? 1 : 0);

    return (
        <section className="rounded-lg border border-gray-200/80 bg-white dark:border-gray-700 dark:bg-gray-800">
            {/* Top Toolbar: Title on left; Search -> Filter -> Secondary -> Primary Action on right */}
            <div className="flex flex-col gap-4 px-6 py-5 lg:flex-row lg:items-center lg:justify-between">
                {title ? (
                    <h2 className="text-base font-bold tracking-tight text-gray-900 dark:text-gray-100">{title}</h2>
                ) : (
                    <div />
                )}

                <div className="flex flex-wrap items-center gap-2.5">
                    {/* 1. Search Input */}
                    <form onSubmit={handleSearchSubmit} className="relative flex-1 sm:w-60 sm:flex-none">
                        <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                            <Search className="h-4 w-4" />
                        </span>
                        <Input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder={searchPlaceholder}
                            aria-label={searchPlaceholder}
                            className="h-9 bg-white pr-8 pl-9 text-xs md:text-xs dark:bg-gray-900"
                        />
                        {search && (
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon-xs"
                                onClick={handleClearSearch}
                                aria-label="Hapus pencarian"
                                className="absolute top-1/2 right-1.5 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                            >
                                <X className="h-3.5 w-3.5" />
                            </Button>
                        )}
                    </form>

                    {/* 2. Filter Popover */}
                    {filterFields.length > 0 && (
                        <Popover open={filterOpen} onOpenChange={setFilterOpen}>
                            <PopoverTrigger
                                render={
                                    <Button
                                        type="button"
                                        variant="outline"
                                        className={`h-9 gap-1.5 rounded-lg px-3.5 ${
                                            activeFilterCount > 0 || filterOpen
                                                ? 'border-indigo-300 bg-indigo-50/70 text-indigo-700 hover:bg-indigo-50 hover:text-indigo-700 dark:border-indigo-500/50 dark:bg-indigo-900/30 dark:text-indigo-300'
                                                : ''
                                        }`}
                                    />
                                }
                            >
                                <Filter className="h-3.5 w-3.5" />
                                <span>Filter</span>
                                {activeFilterCount > 0 && (
                                    <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-indigo-600 px-1 text-[10px] font-bold text-white">
                                        {activeFilterCount}
                                    </span>
                                )}
                            </PopoverTrigger>

                            <PopoverContent align="end" sideOffset={8} className="w-72 rounded-xl p-4">
                                <div className="mb-1 flex items-center justify-between">
                                    <span className="text-xs font-bold tracking-wide text-gray-900 uppercase dark:text-gray-100">
                                        Filter Data
                                    </span>
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon-xs"
                                        onClick={() => setFilterOpen(false)}
                                        aria-label="Tutup filter"
                                    >
                                        <X className="h-3.5 w-3.5" />
                                    </Button>
                                </div>

                                <div className="space-y-3">
                                    {filterFields.map((field) => {
                                        const currentVal = draftExtra[field.key] || ALL_OPTION_VALUE;
                                        const selectedLabel =
                                            field.options.find((opt) => (opt.value || ALL_OPTION_VALUE) === currentVal)
                                                ?.label ?? field.options[0]?.label;

                                        return (
                                            <div key={field.key} className="space-y-1.5">
                                                <Label
                                                    htmlFor={`filter-${field.key}`}
                                                    className="text-xs font-medium text-gray-600 dark:text-gray-300"
                                                >
                                                    {field.label}
                                                </Label>
                                                <Select
                                                    value={currentVal}
                                                    onValueChange={(value) => {
                                                        const normalized =
                                                            value === ALL_OPTION_VALUE || value === null
                                                                ? ''
                                                                : String(value);
                                                        setDraftExtra((prev) => ({
                                                            ...prev,
                                                            [field.key]: normalized,
                                                        }));
                                                    }}
                                                >
                                                    <SelectTrigger
                                                        id={`filter-${field.key}`}
                                                        className="h-9 w-full bg-white text-xs dark:bg-gray-900"
                                                    >
                                                        <SelectValue>{selectedLabel}</SelectValue>
                                                    </SelectTrigger>
                                                    <SelectContent align="start" alignItemWithTrigger={false}>
                                                        {field.options.map((opt) => (
                                                            <SelectItem
                                                                key={opt.value || ALL_OPTION_VALUE}
                                                                value={opt.value || ALL_OPTION_VALUE}
                                                                className="text-xs"
                                                            >
                                                                {opt.label}
                                                            </SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                        );
                                    })}
                                </div>

                                <div className="mt-2 flex items-center justify-end gap-2 border-t border-gray-100 pt-3 dark:border-gray-700">
                                    {activeFilterCount > 0 && (
                                        <Button type="button" variant="outline" size="sm" onClick={handleResetFilters}>
                                            Reset
                                        </Button>
                                    )}
                                    <Button type="button" size="sm" onClick={handleApplyFilters}>
                                        Terapkan
                                    </Button>
                                </div>
                            </PopoverContent>
                        </Popover>
                    )}

                    {/* 3. Optional Secondary Action (e.g. Export) */}
                    {secondaryAction}

                    {/* 4. Primary Action Button (e.g. + Tambah ...) */}
                    {primaryAction &&
                        (primaryAction.href ? (
                            <Link
                                href={primaryAction.href}
                                className={buttonVariants({ className: 'h-9 gap-1.5 rounded-lg px-3.5' })}
                            >
                                {primaryAction.icon ?? <CirclePlus className="h-4 w-4" />}
                                <span>{primaryAction.label}</span>
                            </Link>
                        ) : (
                            <Button
                                type="button"
                                onClick={primaryAction.onClick}
                                className="h-9 gap-1.5 rounded-lg px-3.5"
                            >
                                {primaryAction.icon ?? <CirclePlus className="h-4 w-4" />}
                                <span>{primaryAction.label}</span>
                            </Button>
                        ))}
                </div>
            </div>

            {/* Table */}
            <Table className="text-gray-600 dark:text-gray-300">
                <TableHeader className="bg-gray-50/90 dark:bg-gray-700/40">
                    <TableRow className="border-y border-gray-100 hover:bg-transparent dark:border-gray-700">
                        {showRowNumber && (
                            <TableHead className="h-11 w-14 px-6 text-[11px] font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
                                No
                            </TableHead>
                        )}
                        {columns.map((column) => {
                            const isSorted = column.sortKey !== undefined && filters.sort === column.sortKey;
                            return (
                                <TableHead
                                    key={column.key}
                                    className={`h-11 px-6 text-[11px] font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400 ${column.headerClassName ?? ''}`}
                                >
                                    {column.sortKey ? (
                                        <button
                                            type="button"
                                            onClick={() => handleSort(column.sortKey!)}
                                            className="inline-flex cursor-pointer items-center gap-1 uppercase transition-colors hover:text-gray-800 dark:hover:text-gray-200"
                                        >
                                            <span>{column.label}</span>
                                            {isSorted ? (
                                                filters.dir === 'asc' ? (
                                                    <ChevronUp className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                                                ) : (
                                                    <ChevronDown className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                                                )
                                            ) : (
                                                <ChevronsUpDown className="h-3.5 w-3.5 text-gray-400" />
                                            )}
                                        </button>
                                    ) : (
                                        column.label
                                    )}
                                </TableHead>
                            );
                        })}
                    </TableRow>
                </TableHeader>

                <TableBody className="divide-y divide-gray-100 dark:divide-gray-700">
                    {data.data.length === 0 ? (
                        <TableRow className="hover:bg-transparent">
                            <TableCell colSpan={totalColumns} className="px-6 py-12 text-center text-sm text-gray-400">
                                {emptyMessage}
                            </TableCell>
                        </TableRow>
                    ) : (
                        data.data.map((row, rowIndex) => (
                            <TableRow
                                key={rowKey(row)}
                                className="border-gray-100 transition-colors hover:bg-gray-50/70 dark:border-gray-700 dark:hover:bg-gray-700/25"
                            >
                                {showRowNumber && (
                                    <TableCell className="w-14 px-6 py-4 text-sm font-medium text-gray-500 tabular-nums dark:text-gray-400">
                                        {startNumber + rowIndex}
                                    </TableCell>
                                )}
                                {columns.map((column) => (
                                    <TableCell key={column.key} className={`px-6 py-4 ${column.cellClassName ?? ''}`}>
                                        {column.render(row)}
                                    </TableCell>
                                ))}
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>

            {/* Bottom Footer: Pagination on left, shadcn Per-Page Select on right */}
            <div className="flex flex-col items-center justify-between gap-4 border-t border-gray-100 px-6 py-4 sm:flex-row dark:border-gray-700">
                <Pagination links={data.links} total={data.total} />

                <Select
                    value={String(filters.per_page)}
                    onValueChange={(value) => {
                        if (value !== null) {
                            handlePerPageChange(Number(value));
                        }
                    }}
                >
                    <SelectTrigger
                        aria-label="Jumlah data per halaman"
                        className="h-9 min-w-[116px] cursor-pointer bg-white px-3 text-xs font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-300"
                    >
                        <SelectValue>{`${filters.per_page} / page`}</SelectValue>
                    </SelectTrigger>
                    <SelectContent align="end" side="top" alignItemWithTrigger={false}>
                        {perPageOptions.map((option) => (
                            <SelectItem key={option} value={String(option)} className="text-xs">
                                {option} / page
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
        </section>
    );
}
