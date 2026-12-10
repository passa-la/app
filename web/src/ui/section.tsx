import type { ReactNode } from 'react'
import { cx } from './cx.ts'
import s from './section.module.css'

type Props = {
    id?: string
    top?: boolean
    className?: string
    children: ReactNode
}

export function Section({ id, top, className, children }: Props) {
    return (
        <section id={id} className={cx(s.block, top && s.top)}>
            <div className={cx('wrap', className)}>{children}</div>
        </section>
    )
}
