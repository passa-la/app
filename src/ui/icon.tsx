import type { CSSProperties } from 'react'
import arrow from '../../vendor/lucide/arrow-right.svg'
import swap from '../../vendor/lucide/arrow-right-left.svg'
import ring from '../../vendor/lucide/bell-ring.svg'
import bell from '../../vendor/lucide/bell.svg'
import routine from '../../vendor/lucide/calendar-clock.svg'
import check from '../../vendor/lucide/check.svg'
import chevron from '../../vendor/lucide/chevron-down.svg'
import copied from '../../vendor/lucide/copy-check.svg'
import download from '../../vendor/lucide/download.svg'
import feather from '../../vendor/lucide/feather.svg'
import walk from '../../vendor/lucide/footprints.svg'
import github from '../../vendor/lucide/github.svg'
import free from '../../vendor/lucide/hand-heart.svg'
import instagram from '../../vendor/lucide/instagram.svg'
import pin from '../../vendor/lucide/map-pin.svg'
import quiet from '../../vendor/lucide/megaphone-off.svg'
import shield from '../../vendor/lucide/shield-check.svg'
import phone from '../../vendor/lucide/smartphone.svg'
import offline from '../../vendor/lucide/wifi-off.svg'
import s from './icon.module.css'

const glyphs = {
    arrow,
    swap,
    ring,
    bell,
    routine,
    check,
    chevron,
    copied,
    download,
    feather,
    walk,
    github,
    free,
    instagram,
    pin,
    quiet,
    shield,
    phone,
    offline,
}

export type Glyph = keyof typeof glyphs

export function Icon({ name, className }: { name: Glyph; className?: string }) {
    return (
        <span
            aria-hidden
            className={className ? `${s.icon} ${className}` : s.icon}
            style={{ '--glyph': `url(${glyphs[name].src})` } as CSSProperties}
        />
    )
}
