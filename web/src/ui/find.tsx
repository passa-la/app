'use client'

import { useSyncExternalStore } from 'react'
import { NetProvider } from './find/net.tsx'
import { Screen } from './find/screen.tsx'

const still = () => () => undefined

export function Find() {
    const client = useSyncExternalStore(
        still,
        () => true,
        () => false,
    )

    if (!client) return null

    return (
        <NetProvider>
            <Screen />
        </NetProvider>
    )
}
