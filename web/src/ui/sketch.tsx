import { cx } from './cx.ts'
import s from './sketch.module.css'

export type Street = readonly [d: string, width: number]

export function Streets({ lines }: { lines: readonly Street[] }) {
    return (
        <>
            <rect className={s.ground} width="100%" height="100%" />
            {lines.map(([d, width]) => (
                <path key={d} className={s.street} d={d} strokeWidth={width} />
            ))}
        </>
    )
}

type Props = {
    d: string
    id?: string
    way?: 'go' | 'back'
    size?: readonly [outline: number, line: number]
    faded?: boolean
}

export function Route({ d, id, way = 'go', size = [9, 5], faded }: Props) {
    const [outline, line] = size
    return (
        <g className={cx(faded && s.faded)}>
            <path id={id} className={s.outline} d={d} strokeWidth={outline} />
            <path className={cx(s.line, way === 'back' && s.back)} d={d} strokeWidth={line} />
        </g>
    )
}
