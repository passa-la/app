import type { ReactNode } from 'react'
import s from './code.module.css'
import { cx } from './cx.ts'

export function Code({ size, children }: { size?: 'small' | 'large'; children: ReactNode }) {
    return <span className={cx(s.code, size && s[size])}>{children}</span>
}
