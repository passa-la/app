'use client'

import { useEffect, useState } from 'react'
import { lines } from '@/core/lines.ts'
import { useCalm } from '../calm.ts'
import { Code } from '../code.tsx'
import s from './ask.module.css'

export function Ask() {
    const calm = useCalm()
    const [turn, setTurn] = useState(0)
    const [out, setOut] = useState(false)

    useEffect(() => {
        if (calm) return
        let swap = 0
        const tick = setInterval(() => {
            setOut(true)
            swap = window.setTimeout(() => {
                setTurn((k) => k + 1)
                setOut(false)
            }, 350)
        }, 2600)
        return () => {
            clearInterval(tick)
            clearTimeout(swap)
        }
    }, [calm])

    const line = lines[turn % lines.length]

    return (
        <p className={s.ask}>
            Será que o
            <span className={s.slot}>
                <span key={turn} className={s.line} data-moved={turn > 0 ? '' : undefined} data-out={out ? '' : undefined}>
                    <Code>{line.code}</Code>
                    <span className={s.name}>{line.name}</span>
                </span>
            </span>
            passa lá?
        </p>
    )
}
