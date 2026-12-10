import type { Day } from '@passa-la/core/domain/transit/day.ts'
import type { Ride } from '@passa-la/core/domain/transit/ride.ts'
import { DAYS, meters } from '@passa-la/core/format.ts'
import { Chips } from './chips.tsx'
import { Note } from './note.tsx'
import s from './panel.module.css'
import { Rows } from './rows.tsx'

type Props = {
    rides: Ride[]
    path: string
    day: Day
    today: Day
    onDay: (d: Day) => void
    radius: number
    onRadius: (m: number) => void
    onRide: (r: Ride) => void
}

export function Rides({ rides, path, day, today, onDay, radius, onRadius, onRide }: Props) {
    const when = DAYS[day].when
    const n = rides.length

    return (
        <div className={s.panel}>
            <Chips day={day} today={today} onDay={onDay} radius={radius} onRadius={onRadius} />
            {n > 0 ? (
                <Note>
                    <b>{n === 1 ? '1 linha direta' : `${n} linhas diretas`}</b> {when} · {path}
                </Note>
            ) : (
                <Note tone="dash">Nenhuma linha direta entre esses lugares {when}. Tenta aumentar a distância ou outro dia.</Note>
            )}
            <Rows
                rows={rides.map((r) => ({
                    key: r.line.id,
                    code: r.line.code,
                    title: r.line.name,
                    note: `${r.hops()} ${r.hops() === 1 ? 'parada' : 'paradas'} · anda ${meters(r.board.meters)} + ${meters(r.drop.meters)}`,
                    onClick: () => onRide(r),
                }))}
            />
        </div>
    )
}
