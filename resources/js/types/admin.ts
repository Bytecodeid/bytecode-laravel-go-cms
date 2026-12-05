export interface AuthUser {
    id: number;
    name: string;
    email: string;
    email_verified_at?: string | null;
    created_at?: string;
    updated_at?: string;
}

export interface SharedProps {
    name?: string;
    status?: string | null;
    auth: {
        user: AuthUser | null;
    };
    [key: string]: unknown;
}

export interface BreadcrumbItem {
    label: string;
    href?: string;
}

export interface PaginationLink {
    url: string | null;
    label: string;
    page?: number;
    active: boolean;
}

export interface TableFilters {
    search: string;
    sort: string;
    dir: 'asc' | 'desc';
    per_page: number;
    [key: string]: string | number | undefined;
}

export interface PaginatedData<T> {
    current_page: number;
    data: T[];
    first_page_url: string;
    from: number | null;
    last_page: number;
    last_page_url: string;
    links: PaginationLink[];
    next_page_url: string | null;
    path: string;
    per_page: number;
    prev_page_url: string | null;
    to: number | null;
    total: number;
}
