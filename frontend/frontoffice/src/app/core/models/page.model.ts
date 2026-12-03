/** Pagination envelope returned by the gateway API list endpoints. */
export interface Page<T> {
    items: T[];
    page: number;
    size: number;
    total: number;
}
