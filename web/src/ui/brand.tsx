import Image from 'next/image'
import icon from './assets/icon.png'
import s from './brand.module.css'
import { cx } from './cx.ts'

export function Mark({ small, soft }: { small?: boolean; soft?: boolean }) {
    return (
        <span className={cx(s.mark, small && s.small, soft && s.soft)}>
            passa lá<b>?</b>
        </span>
    )
}

export function Brand({ soft }: { soft?: boolean }) {
    return (
        <a className={s.brand} href="#" aria-label="passa lá?, voltar ao início">
            <Image className={s.icon} src={icon} alt="" width={40} height={40} />
            <Mark soft={soft} />
        </a>
    )
}
