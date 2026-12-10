import type { CSSProperties, ReactNode } from 'react'
import { Code } from '../code.tsx'
import { cx } from '../cx.ts'
import { type Glyph, Icon } from '../icon.tsx'
import s from './card.module.css'

type Props = {
    tone?: 'flat' | 'night'
    className?: string
    children: ReactNode
}

export function Card({ tone, className, children }: Props) {
    return <div className={cx(s.card, tone && s[tone], className)}>{children}</div>
}

export function Head({ code, children }: { code: string; children: ReactNode }) {
    return (
        <div className={s.head}>
            <Code>{code}</Code>
            <b>{children}</b>
        </div>
    )
}

export function Rows({ children }: { children: ReactNode }) {
    return <div className={s.rows}>{children}</div>
}

type Time = {
    time: string
    note?: string
    left: string
    children?: ReactNode
}

export function Row({ time, note, left, children }: Time) {
    return (
        <div className={s.row}>
            <span className={s.grow}>
                <b>{time}</b> {note}
            </span>
            <span>{left}</span>
            {children}
        </div>
    )
}

export function Foot({ icon, children }: { icon: Glyph; children: ReactNode }) {
    return (
        <div className={s.foot}>
            <Icon name={icon} className={s.glyph} />
            {children}
        </div>
    )
}

export function Found({ count, children }: { count: string; children: ReactNode }) {
    return (
        <p className={s.found}>
            <b>{count}</b> {children}
        </p>
    )
}

export type Item = {
    code: string
    name: string
    note: string
}

export function List({ items }: { items: Item[] }) {
    return (
        <ul className={s.list}>
            {items.map(({ code, name, note }, k) => (
                <li key={code} style={{ '--k': k } as CSSProperties}>
                    <Code size="small">{code}</Code>
                    {name}
                    <small>{note}</small>
                </li>
            ))}
        </ul>
    )
}
