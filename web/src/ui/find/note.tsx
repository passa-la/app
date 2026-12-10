import type { ReactNode } from 'react'
import { cx } from '../cx.ts'
import s from './note.module.css'

export function Note({ tone, children }: { tone?: 'alert' | 'dash'; children: ReactNode }) {
    return <p className={cx(s.note, tone && s[tone])}>{children}</p>
}
