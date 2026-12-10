import { Code } from '../code.tsx'
import { Icon } from '../icon.tsx'
import s from './rows.module.css'

export type Row = {
    key: string
    code?: string
    title: string
    note?: string
    star?: boolean
    onClick: () => void
}

export function Rows({ head, rows }: { head?: string; rows: Row[] }) {
    if (!rows.length) return null

    return (
        <section>
            {head && <h3 className={s.head}>{head}</h3>}
            <ul className={s.list}>
                {rows.map((r) => (
                    <li key={r.key}>
                        <button type="button" className={s.row} onClick={r.onClick}>
                            {r.code !== undefined && <Code>{r.code}</Code>}
                            <span className={s.text}>
                                <b>{r.title}</b>
                                {r.note && <small>{r.note}</small>}
                            </span>
                            {r.star && <Icon name="star" className={s.star} />}
                        </button>
                    </li>
                ))}
            </ul>
        </section>
    )
}
