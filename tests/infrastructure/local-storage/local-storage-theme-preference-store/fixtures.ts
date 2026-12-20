/** Represents storage held in memory, standing in for the storage of the browser */
export function memoryStorage(entries: Record<string, string> = {}): Storage {
    // Copy the entries, so tests do not share them
    const values = new Map(Object.entries(entries))

    return {
        get length() {
            return values.size
        },
        clear: () => values.clear(),
        getItem: key => values.get(key) ?? null,
        key: index => [...values.keys()][index] ?? null,
        removeItem: key => void values.delete(key),
        setItem: (key, value) => void values.set(key, value),
    }
}

/** Represents a browser refusing to hand over its storage */
export function refusedStorage(): Storage {
    throw new Error("access denied")
}
