import type { ReactNode } from 'react'
import { type Glyph, Icon } from '../icon.tsx'
import { Reveal } from '../reveal.tsx'
import s from './moment.module.css'

type Props = {
    time: string
    title: string
    text: string
    icon: Glyph
    tag: string
    children: ReactNode
}

export function Moment({ time, title, text, icon, tag, children }: Props) {
    return (
        <article className={s.moment} data-moment="">
            <time className={s.time}>{time}</time>
            <span className={s.dot} />
            <Reveal className={s.text}>
                <h3>{title}</h3>
                <p>{text}</p>
                <span className={s.tag}>
                    <span className={s.badge}>
                        <Icon name={icon} />
                    </span>
                    {tag}
                </span>
            </Reveal>
            <Reveal className={s.side} delay={1}>
                {children}
            </Reveal>
        </article>
    )
}
