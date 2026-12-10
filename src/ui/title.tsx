import type { ReactNode } from 'react'
import { cx } from './cx.ts'
import s from './title.module.css'

type Props = {
    kicker?: string
    sub?: ReactNode
    dark?: boolean
    large?: boolean
    children: ReactNode
}

export function Title({ kicker, sub, dark, large, children }: Props) {
    return (
        <>
            {kicker && <p className={cx(s.kicker, dark && s.dark)}>{kicker}</p>}
            <h2 className={cx(large && s.large)}>{children}</h2>
            {sub && <p className={cx(s.sub, dark && s.dark)}>{sub}</p>}
        </>
    )
}
