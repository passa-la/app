import Link from 'next/link'
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { apk } from '@/core/links.ts'
import s from './button.module.css'
import { cx } from './cx.ts'
import { type Glyph, Icon } from './icon.tsx'

type Tone = 'sun' | 'ink' | 'ghost' | 'chip'

type Look = {
    tone: Tone
    small?: boolean
    round?: boolean
    on?: boolean
    icon?: Glyph
    children?: ReactNode
}

const look = ({ tone, small, round, on }: Look) => cx(s.button, s[tone], small && s.small, round && s.round, on && s.on)

const Body = ({ icon, children }: Pick<Look, 'icon' | 'children'>) => (
    <>
        {icon && <Icon name={icon} className={s.glyph} />}
        {children}
    </>
)

export function Button({ tone, small, round, on, icon, children, ...rest }: Look & ButtonHTMLAttributes<HTMLButtonElement>) {
    return (
        <button type="button" className={look({ tone, small, round, on })} aria-pressed={tone === 'chip' ? !!on : undefined} {...rest}>
            <Body icon={icon}>{children}</Body>
        </button>
    )
}

export function Anchor({ tone, small, round, on, icon, children, href = '', ...rest }: Look & AnchorHTMLAttributes<HTMLAnchorElement>) {
    const body = <Body icon={icon}>{children}</Body>
    const className = look({ tone, small, round, on })

    if (href.startsWith('/')) {
        return (
            <Link className={className} href={href} {...rest}>
                {body}
            </Link>
        )
    }

    return (
        <a className={className} href={href} {...rest}>
            {body}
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
