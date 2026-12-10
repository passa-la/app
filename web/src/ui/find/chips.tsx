import { Day } from '@passa-la/core/domain/transit/day.ts'
import { DAYS, meters, RADII } from '@passa-la/core/format.ts'
import { Button } from '../button.tsx'
import s from './chips.module.css'

type Props = {
    day: Day
    today: Day
    onDay: (d: Day) => void
    runs?: (d: Day) => boolean
    radius?: number
    onRadius?: (m: number) => void
}

export function Chips({ day, today, onDay, runs = () => true, radius, onRadius }: Props) {
    return (
        <div className={s.chips}>
            {Day.all.map((k) => (
                <Button key={k} tone="chip" on={day === k} onClick={() => onDay(k)}>
                    <span className={runs(k) ? undefined : s.off}>{DAYS[k].name}</span>
                    {k === today && <small className={s.today}>hoje</small>}
                </Button>
            ))}
            {onRadius && <span className={s.sep} />}
            {onRadius &&
                RADII.map((m) => (
                    <Button key={m} tone="chip" on={radius === m} onClick={() => onRadius(m)}>
                        {meters(m)}
                    </Button>
                ))}
        </div>
    )
}
