'use client'

import { kit, type Kit } from '@passa-la/core/kit.ts'
import { createContext, type ReactNode, useContext, useEffect, useState } from 'react'
import { load } from '@/infra/net.ts'

type State = { kit: Kit | null; fail: string | null }

const Ctx = createContext<State>({ kit: null, fail: null })

export function NetProvider({ children }: { children: ReactNode }) {
    const [state, setState] = useState<State>({ kit: null, fail: null })

    useEffect(() => {
        let live = true
        load()
            .then((net) => live && setState({ kit: kit(net, {}), fail: null }))
            .catch((e: Error) => live && setState({ kit: null, fail: e.message }))
        return () => {
            live = false
        }
    }, [])

    return <Ctx.Provider value={state}>{children}</Ctx.Provider>
}

export const useNet = () => useContext(Ctx)
