import me from '../assets/me.png'
import { Route, type Street, Streets } from '../sketch.tsx'
import { Card } from './card.tsx'
import s from './walk.module.css'

const streets: Street[] = [
    ['M-10 40 L330 70', 12],
    ['M-10 130 L330 110', 10],
    ['M90 -10 L70 180', 10],
    ['M230 -10 L250 180', 14],
]

export function Walk() {
    return (
        <Card tone="flat">
            <svg className={s.map} viewBox="0 0 320 170" aria-hidden>
                <Streets lines={streets} />
                <Route d="M200 -10 C 220 60, 240 100, 300 180" size={[8, 4.5]} />
                <path className={s.path} d="M70 118 L90 66 L160 72 L226 86" />
                <circle className={s.stop} cx="228" cy="86" r="7" />
                <image href={me.src} x="56" y="88" width="26" height="36" />
            </svg>
            <div className={s.pill}>
                <small>ONDE PEGAR · IDA</small>
                <b>Parada a 350 m · 5 min a pé</b>
            </div>
        </Card>
    )
}
