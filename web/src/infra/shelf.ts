const key = 'passa-la'

const load = (): Record<string, unknown> => {
    try {
        return JSON.parse(localStorage.getItem(key) ?? '{}')
    } catch {
        return {}
    }
}

export const shelf = {
    get<T>(name: string, fallback: T): T {
        return (load()[name] as T | undefined) ?? fallback
    },

    set(name: string, value: unknown) {
        localStorage.setItem(key, JSON.stringify({ ...load(), [name]: value }))
    },
}
