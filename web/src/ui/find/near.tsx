import type { Place } from '@passa-la/core/domain/geo/place.ts'
import type { Day } from '@passa-la/core/domain/transit/day.ts'
import type { Found } from '@passa-la/core/domain/transit/found.ts'
import { DAYS, meters } from '@passa-la/core/format.ts'
import type { Spot } from '@passa-la/hooks/marks.ts'
import { Button } from '../button.tsx'
import { Chips } from './chips.tsx'
import { Head } from './head.tsx'
import { Nick } from './nick.tsx'
import { Note } from './note.tsx'
import { Rows } from './rows.tsx'
import s from './panel.module.css'

type Props = {
    place: Place
    found: Found | null
    day: Day
    today: Day
    onDay: (d: Day) => void
    radius: number
    onRadius: (m: number) => void
    onLine: (id: string) => void
    onClose: () => void
    saved: Spot | null
    onSave: () => void
    onNick: (v: string) => void
}

const summary = (found: Found | null, radius: number, when: string) => {
    if (!found) return ''
    const n = found.passes.length
    if (!found.wide) return `${n === 1 ? '1 linha passa' : `${n} linhas passam`} a até ${meters(radius)} de lá ${when}`
    if (n) return `Nenhum ônibus passa a até ${meters(radius)} de lá ${when}. Os mais perto:`
    return `Nenhum ônibus a até 5 km de lá ${when}. Por enquanto a gente só cobre a Região Metropolitana do Recife.`
}

export function Near({ place, found, day, today, onDay, radius, onRadius, onLine, onClose, saved, onSave, onNick }: Props) {
    const head = summary(found, radius, DAYS[day].when)

    return (
        <div className={s.panel}>
            <Head title={place.name} sub={place.label || undefined}>
                <Button tone="ghost" round on={!!saved} icon="star" aria-label={saved ? 'Tirar dos lugares salvos' : 'Salvar lugar'} onClick={onSave} />
                <Button tone="ghost" round icon="close" aria-label="Trocar o destino" onClick={onClose} />
            </Head>
            {saved && <Nick key={`${saved.lat},${saved.lon}`} value={saved.nick} hint="Ex.: casa, trabalho" onChange={onNick} />}
            <Chips day={day} today={today} onDay={onDay} radius={radius} onRadius={onRadius} />
            {head && <Note>{head}</Note>}
            <Rows
                rows={(found?.passes ?? []).map((p) => ({
                    key: p.line.id,
                    code: p.line.code,
                    title: p.line.name,
                    note: `${meters(p.meters)} até ${p.stop.name || `a parada ${p.stop.id}`}`,
                    onClick: () => onLine(p.line.id),
                }))}
            />
        </div>
    )
}
