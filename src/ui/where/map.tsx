import type { CSSProperties } from 'react'
import { cx } from '../cx.ts'
import { Reveal } from '../reveal.tsx'
import s from './map.module.css'
import { pins, rings } from './stops.ts'

const [center] = pins

export function Map() {
    return (
        <Reveal as="figure" className={s.map} delay={1}>
            <svg viewBox="4 18 364 722" role="img" aria-label="Mapa com as paradas de ônibus cobertas na Região Metropolitana do Recife">
                <g className={s.dots}>
                    {rings.map((d, r) => (
                        <path key={r} d={d} style={{ '--r': r } as CSSProperties} />
                    ))}
                </g>
                <circle className={s.pulse} cx={center.x} cy={center.y} r="10" />
                {pins.map(({ x, y, name, big }) => (
                    <g key={name}>
                        <circle className={s.pin} cx={x} cy={y} r={big ? 5 : 3.5} />
                        <text className={cx(s.city, big && s.big)} x={x - 9} y={y + 4.5} textAnchor="end">
                            {name}
                        </text>
                    </g>
                ))}
            </svg>
            <figcaption>
                <i />
                Cada ponto é uma parada de ônibus que o app conhece.
            </figcaption>
        </Reveal>
    )
}
