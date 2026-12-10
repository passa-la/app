'use client'

import { useSyncExternalStore } from 'react'

const query = '(prefers-reduced-motion: reduce)'

const listen = (change: () => void) => {
    const media = matchMedia(query)
    media.addEventListener('change', change)
    return () => media.removeEventListener('change', change)
}

export const useCalm = () =>
    useSyncExternalStore(
        listen,
        () => matchMedia(query).matches,
        () => false,
    )
