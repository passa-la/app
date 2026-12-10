'use client'

import { type ReactNode, useEffect, useRef } from 'react'
import { Bus } from '../bus.tsx'
import { useCalm } from '../calm.ts'
import s from './timeline.module.css'

export function Timeline({ children }: { children: ReactNode }) {
    const ref = useRef<HTMLDivElement>(null)
    const bus = useRef<SVGSVGElement>(null)
    const calm = useCalm()

    useEffect(() => {
        const day = ref.current
        if (!day) return
        const moments = [...day.querySelectorAll<HTMLElement>('[data-moment]')]
        const roll = () => {
            const box = day.getBoundingClientRect()
            const mid = innerHeight * 0.55
            const k = Math.min(1, Math.max(0, (mid - box.top) / (box.height - 60)))
            if (bus.current) bus.current.style.transform = calm ? '' : `translateY(${k * (box.height - 110)}px)`
            moments.forEach((m) => m.toggleAttribute('data-on', m.getBoundingClientRect().top < mid))
        }
        roll()
        addEventListener('scroll', roll, { passive: true })
        addEventListener('resize', roll)
        return () => {
            removeEventListener('scroll', roll)
            removeEventListener('resize', roll)
        }
    }, [calm])

    return (
        <div ref={ref} className={s.day}>
            <svg ref={bus} className={s.bus} viewBox="-13 -26 26 52" aria-hidden>
                <g transform="rotate(90)">
                    <Bus />
                </g>
            </svg>
            {children}
        </div>
    )
}
