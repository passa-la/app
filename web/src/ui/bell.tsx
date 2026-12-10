import s from './bell.module.css'
import { cx } from './cx.ts'
import { Icon } from './icon.tsx'

export function Bell({ on, minutes, ring = 0 }: { on?: boolean; minutes?: number; ring?: number }) {
    return (
        <span className={cx(s.bell, on && s.on)}>
            <Icon key={ring} name="bell" className={cx(s.glyph, ring > 0 && s.ring)} />
            {minutes}
        </span>
    )
}
