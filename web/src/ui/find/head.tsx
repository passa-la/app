import type { ReactNode } from 'react'
import { Code } from '../code.tsx'
import s from './head.module.css'

type Props = {
    code?: string
    title: string
    sub?: string
    children?: ReactNode
}

export function Head({ code, title, sub, children }: Props) {
    return (
        <header className={s.head}>
            {code && <Code size="large">{code}</Code>}
            <div className={s.title}>
                <h2>{title}</h2>
                {sub && <p>{sub}</p>}
            </div>
            <div className={s.tools}>{children}</div>
        </header>
    )
}
