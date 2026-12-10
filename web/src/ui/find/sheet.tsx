import type { ReactNode } from 'react'
import { cx } from '../cx.ts'
import s from './sheet.module.css'

export function Sheet({ full, onFull, children }: { full: boolean; onFull: (v: boolean) => void; children: ReactNode }) {
    return (
        <aside className={cx(s.sheet, full && s.full)}>
            <button type="button" className={s.handle} aria-label={full ? 'Diminuir o painel' : 'Aumentar o painel'} onClick={() => onFull(!full)}>
                <span />
            </button>
            <div className={s.body}>{children}</div>
        </aside>
    )
}
