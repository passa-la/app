'use client'

import { type FormEvent, useState } from 'react'
import { direct } from '@/core/links.ts'
import { message } from '@/core/request.ts'
import { Button } from '../button.tsx'
import { Icon } from '../icon.tsx'
import s from './request.module.css'

export function Request() {
    const [sent, setSent] = useState(false)
    const [shake, setShake] = useState(false)

    const send = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const field = event.currentTarget.elements.namedItem('city') as HTMLInputElement
        const text = message(field.value)
        if (!text) {
            setShake(true)
            field.focus()
            return
        }
        await navigator.clipboard?.writeText(text).catch(() => undefined)
        setSent(true)
        window.open(direct, '_blank', 'noopener')
    }

    return (
        <div className={s.request} id="pedir">
            <div className={s.head}>
                <div className={s.plus}>
                    <Icon name="pin" className={s.glyph} />
                </div>
                <div>
                    <h3>Sua cidade é a próxima?</h3>
                    <p>O passa lá? quer chegar em outros lugares. Diz onde você quer ver ele e manda pro @dev.valb.</p>
                </div>
            </div>
            <form className={s.form} data-shake={shake ? '' : undefined} onAnimationEnd={() => setShake(false)} onSubmit={send} noValidate>
                <input
                    className={s.field}
                    name="city"
                    type="text"
                    aria-label="Sua cidade"
                    placeholder="Ex.: Caruaru, PE"
                    autoComplete="address-level2"
                    maxLength={60}
                    required
                />
                <Button tone="ink" small icon="instagram" type="submit">
                    Pedir no Instagram
                </Button>
            </form>
            {sent && (
                <p className={s.sent} role="status">
                    <Icon name="copied" className={s.check} />
                    <span>
                        Mensagem copiada. Cola no direct do{' '}
                        <a href={direct} target="_blank" rel="noopener">
                            @dev.valb
                        </a>{' '}
                        e manda.
                    </span>
                </p>
            )}
        </div>
    )
}
