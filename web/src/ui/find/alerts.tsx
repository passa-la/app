import { clock, wait } from '@passa-la/core/format.ts'
import { Button } from '../button.tsx'
import { Code } from '../code.tsx'
import type { Alert } from './alarms.ts'
import s from './alerts.module.css'

const zone = 3 * 3600

const at = (ms: number) => clock(Math.floor(ms / 1000) - zone)

type Props = {
    alerts: Alert[]
    now: number
    onClose: () => void
    onLine: (a: Alert) => void
    onCancel: (key: string) => void
}

export function Alerts({ alerts, now, onClose, onLine, onCancel }: Props) {
    const list = [...alerts].sort((a, b) => a.bus - b.bus)

    return (
        <div className={s.alerts} role="dialog" aria-label="Avisos agendados">
            <header className={s.head}>
                <b>Avisos agendados</b>
                <Button tone="ghost" round icon="close" aria-label="Fechar" onClick={onClose} />
            </header>
            {!list.length && <p className={s.empty}>Nenhum aviso agendado.</p>}
            <ul className={s.list}>
                {list.map((a) => (
                    <li key={a.key}>
                        <button type="button" className={s.row} onClick={() => onLine(a)}>
                            <Code>{a.code}</Code>
                            <span>
                                <b>{a.name}</b>
                                <small>
                                    ônibus às {at(a.bus)} · avisa {a.lead} min antes · {wait(Math.floor((a.bus - now) / 60000))}
                                </small>
                            </span>
                        </button>
                        <Button tone="ghost" round icon="close" aria-label="Cancelar aviso" onClick={() => onCancel(a.key)} />
                    </li>
                ))}
            </ul>
        </div>
    )
}
