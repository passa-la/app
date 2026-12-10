'use client'

import { useEffect, useRef } from 'react'
import { Bus } from '../bus.tsx'
import { useCalm } from '../calm.ts'
import s from './road.module.css'

const route = 'M-100 118 C 160 86, 360 150, 640 118 S 1080 84, 1300 114 S 1480 132, 1560 110'

const stops = [
    { at: 0.2, who: '#road-sitting' },
    { at: 0.47 },
    { at: 0.76, who: '#road-standing' },
]

const buses = [
    { way: 'go', dur: '22s', begin: '0s' },
    { way: 'go', dur: '22s', begin: '-11s' },
    { way: 'back', dur: '26s', begin: '-4s' },
    { way: 'back', dur: '26s', begin: '-17s' },
] as const

export function Road() {
    const ref = useRef<SVGSVGElement>(null)
    const calm = useCalm()

    useEffect(() => {
        if (calm) ref.current?.pauseAnimations()
        else ref.current?.unpauseAnimations()
    }, [calm])

    return (
        <svg ref={ref} className={s.road} viewBox="0 0 1440 180" preserveAspectRatio="xMidYMid slice" aria-hidden>
            <defs>
                <symbol id="road-shelter" viewBox="-30 -52 62 54" width="62" height="54" overflow="visible">
                    <rect className={s.curb} x="-26" y="-1" width="52" height="3" rx="1.5" />
                    <rect className={s.glass} x="-19" y="-33" width="36" height="21" rx="2" />
                    <path className={s.glare} d="M-12 -30 L-4 -15 M2 -30 L8 -19" />
                    <rect className={s.ink} x="-21" y="-36" width="2.6" height="36" rx="1" />
                    <rect className={s.ink} x="15.4" y="-36" width="2.6" height="36" rx="1" />
                    <path className={s.ink} d="M-25 -35 L22 -39 L22 -35 L-25 -31 Z" />
                    <rect className={s.ink} x="-14" y="-12" width="24" height="3" rx="1" />
                    <rect className={s.ink} x="-12" y="-9" width="2" height="9" />
                    <rect className={s.ink} x="6" y="-9" width="2" height="9" />
                    <rect className={s.ink} x="25" y="-44" width="2.4" height="44" rx="1" />
                    <circle className={s.sign} cx="26.2" cy="-45" r="7.5" />
                    <rect className={s.ink} x="22.7" y="-48.2" width="7" height="5.6" rx="1.4" />
                    <rect className={s.sun} x="23.7" y="-47.2" width="5" height="2" rx=".5" />
                </symbol>
                <symbol id="road-sitting" overflow="visible">
                    <circle className={s.ink} cx="-3" cy="-20.5" r="3.4" />
                    <path className={s.back} d="M-7 -16 h8 a2 2 0 0 1 2 2 v3 h-12 v-3 a2 2 0 0 1 2 -2 Z" />
                    <path className={s.limb} d="M-5 -11 h7 v8" />
                </symbol>
                <symbol id="road-standing" overflow="visible">
                    <circle className={s.ink} cx="-30" cy="-27" r="3.4" />
                    <rect className={s.coat} x="-34" y="-22.5" width="8" height="12" rx="2.5" />
                    <path className={s.limb} d="M-32 -11 v10 M-28 -11 v10" />
                    <path className={s.arm} d="M-26.5 -19 l4 -5" />
                </symbol>
            </defs>
            <path id="road-route" className={s.border} d={route} />
            <path className={s.shoulder} d={route} />
            <path className={s.lane} d={route} />
            <path className={s.stripe} d={route} />
            {stops.map(({ at, who }) => (
                <g key={at}>
                    <g transform="translate(0 -36)">
                        <use href="#road-shelter" x="-31" y="-52" />
                        {who && <use href={who} />}
                    </g>
                    <animateMotion dur="1s" fill="freeze" rotate="0" keyPoints={`${at};${at}`} keyTimes="0;1" calcMode="linear">
                        <mpath href="#road-route" />
                    </animateMotion>
                </g>
            ))}
            {buses.map(({ way, dur, begin }) => (
                <g key={begin}>
                    <g transform="translate(0 14)">
                        <Bus way={way} />
                    </g>
                    <animateMotion
                        dur={dur}
                        begin={begin}
                        repeatCount="indefinite"
                        rotate={way === 'go' ? 'auto' : 'auto-reverse'}
                        keyPoints={way === 'go' ? '0;1' : '1;0'}
                        keyTimes="0;1"
                        calcMode="linear"
                    >
                        <mpath href="#road-route" />
                    </animateMotion>
                </g>
            ))}
        </svg>
    )
}
