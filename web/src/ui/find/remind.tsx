import { useState } from 'react'
import { Button } from '../button.tsx'
import { type Alert, LEADS } from './alarms.ts'
import s from './remind.module.css'

const most = 120

type Props = {
    left: number
    current: Alert | null
    lead: number
    onPick: (min: number) => void
    onCancel: () => void
}

export function Remind({ left, current, lead, onPick, onCancel }: Props) {
    const [own, setOwn] = useState(false)
    const [text, setText] = useState('')
    const chosen = current?.lead ?? null
    const custom = Number(text)
    const ok = Number.isInteger(custom) && custom >= 1 && custom < Math.min(left, most)
    const other = chosen !== null && !LEADS.includes(chosen)

    return (
        <div className={s.remind}>
            <p className={s.ask}>Te aviso quanto tempo antes?</p>
            <div className={s.row}>
                {LEADS.map((m) => (
                    <Button
                        key={m}
                        tone="chip"
                        on={chosen === m || (chosen === null && lead === m && m < left)}
                        disabled={m >= left}
                        onClick={() => onPick(m)}
                    >
                        {m} min
                    </Button>
                ))}
                <Button tone="chip" on={own || other} onClick={() => setOwn(!own)}>
                    {other ? `${chosen} min` : 'Outro'}
                </Button>
            </div>
            {own && (
                <form
                    className={s.row}
                    onSubmit={(e) => {
                        e.preventDefault()
                        if (ok) onPick(custom)
                    }}
                >
                    <input
                        className={s.field}
                        inputMode="numeric"
                        value={text}
                        placeholder="minutos"
                        aria-label="Minutos antes"
                        onChange={(e) => setText(e.target.value.replace(/\D/g, '').slice(0, 3))}
                    />
                    <Button tone="sun" small type="submit" disabled={!ok}>
                        Avisar
                    </Button>
                </form>
            )}
            {current && (
                <button type="button" className={s.cancel} onClick={onCancel}>
                    Cancelar o aviso de {current.lead} min
                </button>
            )}
            <p className={s.hint}>O aviso chega com esta aba aberta, mesmo em segundo plano.</p>
        </div>
    )
}
