'use client'

import { useEffect, useRef, useState } from 'react'
import me from '../assets/me.png'
import { Bell } from '../bell.tsx'
import { Mark } from '../brand.tsx'
import { Bus } from '../bus.tsx'
import { useCalm } from '../calm.ts'
import { Code } from '../code.tsx'
import { cx } from '../cx.ts'
import { Icon } from '../icon.tsx'
import { Route, type Street, Streets } from '../sketch.tsx'
import s from './phone.module.css'

const ride = 'M30 640 C 60 520, 120 470, 150 400 S 200 260, 190 170 S 230 60, 260 -10'
const back = 'M44 640 C 74 520, 134 474, 162 404 S 212 262, 202 172 S 242 62, 272 -10'
const streets: Street[] = [
    ['M-10 80 L300 140', 12],
    ['M-10 250 L300 200', 9],
    ['M60 -10 L110 640', 10],
    ['M210 -10 L180 640', 14],
    ['M-10 360 L300 330', 8],
    ['M-10 470 L300 520', 10],
    ['M140 -10 L150 640', 6],
]

export function Phone() {
    const ref = useRef<SVGSVGElement>(null)
    const calm = useCalm()
    const [min, setMin] = useState(9)
    const [ring, setRing] = useState(0)
    const [toast, setToast] = useState(false)

    useEffect(() => {
        if (calm) {
            ref.current?.pauseAnimations()
            return
        }
        ref.current?.unpauseAnimations()
        let left = 9
        let hide = 0
        const tick = setInterval(() => {
            left = left <= 1 ? 9 : left - 1
            setMin(left)
            if (left !== 5) return
            setRing((k) => k + 1)
            setToast(true)
            clearTimeout(hide)
            hide = window.setTimeout(() => setToast(false), 3200)
        }, 1800)
        return () => {
            clearInterval(tick)
            clearTimeout(hide)
        }
    }, [calm])

    return (
        <div className={s.wrap}>
            <div className={s.phone} role="img" aria-label="Prévia do app: a linha 011 passando na parada mais perto de você">
                <svg ref={ref} className={s.map} viewBox="0 0 290 620" preserveAspectRatio="xMidYMid slice" aria-hidden>
                    <Streets lines={streets} />
                    <Route d={back} way="back" size={[8, 4]} faded />
                    <Route id="phone-ride" d={ride} />
                    <path id="phone-feet" className={s.feet} d="M95 300 L120 330 L150 345" />
                    <g className={s.stop}>
                        <circle cx="92" cy="476" r="4" />
                        <circle cx="183" cy="262" r="4" />
                        <circle cx="195" cy="120" r="4" />
                    </g>
                    <circle className={s.board} cx="152" cy="346" r="8" />
                    <circle className={s.goal} cx="232" cy="52" r="7" />
                    <g>
                        <g transform="scale(.44)">
                            <Bus mini />
                        </g>
                        <animateMotion dur="9s" repeatCount="indefinite" rotate="auto" keyPoints="1;0.55;0.55" keyTimes="0;0.8;1" calcMode="linear">
                            <mpath href="#phone-ride" />
                        </animateMotion>
                    </g>
                    <image href={me.src} x="-14.5" y="-40" width="29" height="40">
                        <animateMotion dur="9s" repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;0.6;1" calcMode="linear">
                            <mpath href="#phone-feet" />
                        </animateMotion>
                    </image>
                </svg>
                <div className={s.top}>
                    <Mark small />
                    <span className={s.chip}>
                        <Icon name="ring" className={s.chipGlyph} />1
                    </span>
                </div>
                <div className={cx(s.toast, toast && s.shown)}>
                    <Icon name="ring" className={s.toastGlyph} />
                    <div>
                        <b>011 passa em 5 min</b>
                        <small>Parada mais perto de você às 14:20</small>
                    </div>
                    <span className={s.count}>5:00</span>
                </div>
                <div className={s.sheet}>
                    <div className={s.handle} />
                    <div className={s.head}>
                        <Code size="large">011</Code>
                        <span className={s.name}>
                            Piedade / Derby<small>Borborema</small>
                        </span>
                    </div>
                    <div className={s.over}>ONDE PEGAR · IDA</div>
                    <div className={s.where}>Parada mais perto de você</div>
                    <div className={s.walk}>180 m · 3 min a pé</div>
                    <div className={s.times}>
                        <div className={s.time}>
                            <span className={s.grow}>
                                <b>14:20</b> → chega 14:58
                            </span>
                            <span className={s.left}>em {min} min</span>
                            <Bell on minutes={5} ring={ring} />
                        </div>
                        <div className={s.time}>
                            <span className={s.grow}>
                                <b>14:35</b> → chega 15:13
                            </span>
                            <span className={s.left}>em {min + 15} min</span>
                            <Bell />
                        </div>
                    </div>
                </div>
            </div>
            <span className={s.note}>Prévia ilustrativa do app</span>
        </div>
    )
}
