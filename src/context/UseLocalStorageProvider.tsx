import { useEffect, useState } from "react";

export function useLocalStorageState<T>(key: string, defaultValue: T): [T, (value: T) => void] {
    const [state, setState] = useState<T>(() => {
        // Initializer function runs only once during the initial render
        // to prevent issues during server-side rendering.
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem(key);
            if (saved !== null) {
                return saved as T;
            }
        }
        return defaultValue;
    });

    useEffect(() => {
        // Synchronize localStorage whenever the state changes
        localStorage.setItem(key, `${state}`);
    }, [key, state]); // Dependency array ensures the effect runs only when key or state changes.

    return [state, setState];
}