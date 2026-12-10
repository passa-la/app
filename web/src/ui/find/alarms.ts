'use client'

import { useEffect, useRef, useState } from 'react'
import { alarm } from '@/infra/alarm.ts'
import { shelf } from '@/infra/shelf.ts'

export const LEADS = [10, 5, 1]

export type Alert = {
    key: string
    line: string
    code: string
    stop: string
    name: string
    bus: number
    lead: number
    title: string
    body: string
}

const live = (all: Alert[]) => all.filter((a) => a.bus > Date.now())

const arm = (a: Alert) => alarm.set(a.key, a.bus - a.lead * 60000, a.title, a.body)

export const useAlarms = () => {
    const [all, setAll] = useState<Alert[]>(() => live(shelf.get<Alert[]>('alerts', [])))
    const [lead, setLead] = useState<number>(() => shelf.get('lead', 5))
    const [fail, setFail] = useState<string | null>(null)
    const now = useRef(all)

    const store = (next: Alert[]) => {
        now.current = next
        shelf.set('alerts', next)
        setAll(next)
    }

    useEffect(() => {
        if ('Notification' in window && Notification.permission === 'granted') now.current.forEach(arm)
    }, [])

    const find = (key: string) => all.find((a) => a.key === key) ?? null

    return {
        all,
        lead,
        fail,
        find,
        prune: () => now.current.length !== live(now.current).length && store(live(now.current)),
        cancel: (key: string) => {
            alarm.cancel(key)
            store(now.current.filter((a) => a.key !== key))
        },
        set: async (next: Omit<Alert, 'lead' | 'bus'>, min: number, secs: number) => {
            if (!(await alarm.ready())) {
                setFail('Libera as notificações deste site no navegador pra receber o aviso.')
                return
            }
            setFail(null)
            const a = { ...next, bus: Date.now() + secs * 1000, lead: min }
            arm(a)
            store([...now.current.filter((x) => x.key !== a.key), a])
            setLead(min)
            shelf.set('lead', min)
        },
    }
}

export type Alarms = ReturnType<typeof useAlarms>
