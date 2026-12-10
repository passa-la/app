import { useState } from 'react'
import s from './nick.module.css'

export function Nick({ value, hint, onChange }: { value: string; hint: string; onChange: (v: string) => void }) {
    const [text, setText] = useState(value)

    return (
        <input
            className={s.nick}
            value={text}
            maxLength={30}
            placeholder={`Dá um apelido. ${hint}`}
            aria-label="Apelido"
            onChange={(e) => setText(e.target.value)}
            onBlur={() => onChange(text)}
            onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
        />
    )
}
