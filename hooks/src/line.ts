import { useEffect, useMemo, useState } from 'react'
import type { Point } from '@passa-la/core/domain/geo/point.ts'
import { Day } from '@passa-la/core/domain/transit/day.ts'
import { Moment } from '@passa-la/core/domain/transit/moment.ts'
import type { Kit } from '@passa-la/core/kit.ts'

const TICK = 30000

type Start = { stop: string | null; end: string | null }

type Opts = { to?: Point | null; from?: Point | null; start?: Start | null; day: Day; onDay: (d: Day) => void }

export const useLine = (kit: Kit | null, id: string | null, { to = null, from = null, start = null, day, onDay }: Opts) => {
    const [stop, setStop] = useState<string | null>(null)
    const [end, setEnd] = useState<string | null>(null)
    const [focus, setFocus] = useState<number | null>(null)
    const [table, setTable] = useState(false)
    const [now, setNow] = useState(() => Date.now())

    useEffect(() => {
        const i = setInterval(() => setNow(Date.now()), TICK)

        return () => clearInterval(i)
    }, [])

    useEffect(() => {
        setStop(start?.stop ?? null)
        setEnd(start?.end ?? null)
        setFocus(null)
        setTable(false)
    }, [id, start])

    const detail = useMemo(
        () => (kit && id ? kit.show.run(id, day, Moment.of(new Date(now)), { to, from, stop, end }) : null),
        [kit, id, day, now, to, from, stop, end],
    )

    const dir = detail ? (focus ?? detail.plan.best ?? detail.ways[0]?.dir ?? 0) : null
    const way = detail?.ways.find((w) => w.dir === dir) ?? detail?.ways[0] ?? null
    const leg = way ? (detail?.plan.legs.find((l) => l.dir === way.dir) ?? null) : null
    const tab = way ? (detail?.tables.get(way.dir) ?? null) : null

    return {
        detail,
        day,
        today: Day.of(new Date(now)),
        stop,
        end,
        way,
        leg,
        tab,
        table,
        toggle: () => setTable((v) => !v),
        show: (d: number) => setFocus(d),
        unend: () => setEnd(null),
        pick: (k: Day) => {
            onDay(k)
            setStop(null)
            setEnd(null)
            setFocus(null)
        },
        tap: (sid: string) => {
            if (stop && !end && sid !== stop) {
                setEnd(sid)
            } else {
                setStop(sid)
                setEnd(null)
            }

            setFocus(null)
        },
    }
}

export type LineState = ReturnType<typeof useLine>
