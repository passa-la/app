'use client'

import { useEffect, useRef, useState } from 'react'

export function useSeen<T extends Element>(threshold = 0.15) {
    const ref = useRef<T>(null)
    const [seen, setSeen] = useState(false)

    useEffect(() => {
        const el = ref.current
        if (!el) return
        const watch = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return
                setSeen(true)
                watch.disconnect()
            },
            { threshold },
        )
        watch.observe(el)
        return () => watch.disconnect()
    }, [threshold])

    return [ref, seen] as const
}
