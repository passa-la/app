'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { clock } from '@/core/clock.ts'
import icon from '../assets/icon.png'
import { useCalm } from '../calm.ts'
import { Card, Foot } from './card.tsx'
import s from './routine.module.css'

const start = 1308

export function Routine() {
    const calm = useCalm()
    const [secs, setSecs] = useState(start)

    useEffect(() => {
        if (calm) return
        const tick = setInterval(() => setSecs((n) => (n > 0 ? n - 1 : start)), 1000)
        return () => clearInterval(tick)
    }, [calm])

    return (
        <Card>
            <div className={s.note}>
                <div className={s.top}>
                    <Image className={s.icon} src={icon} alt="" width={18} height={18} />
                    <span>passa lá? · agora</span>
                </div>
                <div className={s.body}>
                    <div>
                        <b>2040 · ônibus às 07:02</b>
                        <small>Casa → UFPE</small>
                    </div>
                    <span className={s.count}>{clock(secs)}</span>
                </div>
                <div className={s.act}>Desci</div>
            </div>
            <Foot icon="routine">Rotina · seg a sex · 06:40</Foot>
        </Card>
    )
}
