export type Shelf = {
    get<T>(key: string, fallback: T): T
    set(key: string, value: unknown): void
}
