'use client'

import { type CSSProperties, type ReactNode, createElement } from 'react'
import { useSeen } from './seen.ts'

type Props = {
    as?: 'div' | 'li' | 'p' | 'figure'
    delay?: number
    fade?: boolean
    className?: string
    id?: string
    children: ReactNode
}

export function Reveal({ as = 'div', delay = 0, fade = true, className, id, children }: Props) {
    const [ref, seen] = useSeen<HTMLElement>()
    return createElement(
        as,
        {
            ref,
            id,
            className,
            'data-reveal': fade ? '' : undefined,
            'data-seen': seen ? '' : undefined,
            style: { '--d': delay } as CSSProperties,
        },
        children,
    )
}
