import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { apk } from '@/core/links.ts'
import s from './button.module.css'
import { cx } from './cx.ts'
import { type Glyph, Icon } from './icon.tsx'

type Tone = 'sun' | 'ink' | 'ghost'

type Look = {
    tone: Tone
    small?: boolean
    icon?: Glyph
    children: ReactNode
}

const look = (tone: Tone, small?: boolean) => cx(s.button, s[tone], small && s.small)

const Body = ({ icon, children }: Pick<Look, 'icon' | 'children'>) => (
    <>
        {icon && <Icon name={icon} className={s.glyph} />}
        {children}
    </>
)

export function Button({ tone, small, icon, children, ...rest }: Look & ButtonHTMLAttributes<HTMLButtonElement>) {
    return (
        <button className={look(tone, small)} {...rest}>
            <Body icon={icon}>{children}</Body>
        </button>
    )
}

export function Anchor({ tone, small, icon, children, ...rest }: Look & AnchorHTMLAttributes<HTMLAnchorElement>) {
    return (
        <a className={look(tone, small)} {...rest}>
            <Body icon={icon}>{children}</Body>
        </a>
    )
}

export function Download({ tone = 'sun', small, children = 'Baixar o APK' }: Partial<Look>) {
    return (
        <Anchor tone={tone} small={small} icon="download" href={apk}>
            {children}
        </Anchor>
    )
}
