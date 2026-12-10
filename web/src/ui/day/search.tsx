'use client'

import { useEffect, useState } from 'react'
import { useCalm } from '../calm.ts'
import { Icon } from '../icon.tsx'
import { useSeen } from '../seen.ts'
import { Card, Found, type Item, List } from './card.tsx'
import s from './search.module.css'

const place = 'Mercado de São José'
const pause = 4

const radii = ['300 m', '500 m', '1 km']

const items: Item[] = [
    { code: '013', name: 'Jardim Beira Rio (Pina)', note: '180 m' },
    { code: '031', name: 'Shopping Center (Ter. Res. Boa Viagem)', note: '180 m' },
    { code: '062', name: 'Jardim Piedade', note: '180 m' },
    { code: '071', name: 'Candeias', note: '180 m' },
]

export function Search() {
    const [ref, seen] = useSeen<HTMLDivElement>(0.6)
    const calm = useCalm()
    const [typed, setTyped] = useState(0)

    useEffect(() => {
        if (!seen || calm) return
        let n = 0
        const tick = setInterval(() => {
            n += 1
            setTyped(n)
            if (n >= place.length + pause) clearInterval(tick)
        }, 70)
        return () => clearInterval(tick)
    }, [seen, calm])

    const done = calm || typed >= place.length + pause

    return (
        <div ref={ref} className={s.search} data-done={done ? '' : undefined}>
            <Card>
                <div className={s.field}>
                    <Icon name="pin" className={s.glyph} />
                    <span>{calm ? place : place.slice(0, typed)}</span>
                    <i className={s.caret} />
                </div>
                <div className={s.radii}>
                    {radii.map((r) => (
                        <span key={r} className={r === '500 m' ? s.on : undefined}>
                            {r}
                        </span>
                    ))}
                </div>
                <Found count="118 linhas">passam a até 500 m</Found>
                <List items={items} />
            </Card>
        </div>
    )
}
