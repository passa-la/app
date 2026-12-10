import { Button } from '../button.tsx'
import { cx } from '../cx.ts'
import s from './ends.module.css'

export type End = 'from' | 'to'

const hint: Record<End, string> = { from: 'De onde você sai?', to: 'Pra onde você vai?' }
const tag: Record<End, string> = { from: 'De', to: 'Para' }

type Props = {
    text: Record<End, string>
    field: End
    onText: (f: End, v: string) => void
    onField: (f: End) => void
    onSwap: () => void
}

export function Ends({ text, field, onText, onField, onSwap }: Props) {
    return (
        <div className={s.ends}>
            <div className={s.fields}>
                {(['from', 'to'] as End[]).map((f) => (
                    <label key={f} className={cx(s.box, field === f && s.on)}>
                        <span>{tag[f]}</span>
                        <input
                            value={text[f]}
                            placeholder={hint[f]}
                            autoComplete="off"
                            onChange={(e) => onText(f, e.target.value)}
                            onFocus={(e) => {
                                onField(f)
                                e.target.select()
                            }}
                        />
                    </label>
                ))}
            </div>
            <Button tone="ghost" round icon="flip" aria-label="Inverter origem e destino" onClick={onSwap} />
        </div>
    )
}
