'use client'

import { Point } from '@passa-la/core/domain/geo/point.ts'
import { useEffect, useState } from 'react'
import { sense } from '@/infra/sense.ts'
import { shelf } from '@/infra/shelf.ts'

export type Geo = 'ask' | 'busy' | 'on' | 'denied'

export const useMe = () => {
    const [geo, setGeo] = useState<Geo>('ask')
    const [me, setMe] = useState<Point | null>(null)

    useEffect(() => {
        if (shelf.get<string>('geo', '') !== 'on') return
        let live = true
        sense.granted().then((ok) => live && ok && setGeo('on'))
        return () => {
            live = false
        }
    }, [])

    useEffect(() => {
        if (geo !== 'on') return
        return sense.watch((f) => setMe(new Point(f.lat, f.lon)))
    }, [geo])

    return {
        geo,
        me,
        start: async () => {
            setGeo('busy')
            const ok = await sense.ask()
            setGeo(ok ? 'on' : 'denied')
            shelf.set('geo', ok ? 'on' : 'off')
        },
    }
}
