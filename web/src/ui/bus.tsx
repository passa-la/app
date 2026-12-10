import s from './bus.module.css'
import { cx } from './cx.ts'

export function Bus({ way = 'go', mini }: { way?: 'go' | 'back'; mini?: boolean }) {
    return (
        <g className={cx(way === 'back' && s.back, mini && s.mini)}>
            <rect className={s.body} x={-25} y={-11} width={50} height={22} rx={6} />
            <rect className={s.front} x={14} y={-8} width={7} height={16} rx={2} />
            <rect className={s.rear} x={-23} y={-7} width={3} height={14} rx={1} />
            <rect className={s.window} x={-13} y={-5} width={18} height={10} rx={2} />
        </g>
    )
}
