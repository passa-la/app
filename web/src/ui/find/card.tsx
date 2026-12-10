import type { ReactNode } from 'react'
import s from './card.module.css'

export function Card({ over, title, children }: { over: string; title: string; children?: ReactNode }) {
    return (
        <section className={s.card}>
            <p className={s.over}>{over}</p>
            <h3 className={s.title}>{title}</h3>
            {children}
        </section>
    )
}
