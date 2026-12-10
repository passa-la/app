'use client'

import Link from 'next/link'
import { useSyncExternalStore } from 'react'
import { Brand } from './brand.tsx'
import { Download } from './button.tsx'
import s from './header.module.css'

const links = [
    ['#app', 'O app'],
    ['#porque', 'Por que'],
    ['#onde', 'Onde funciona'],
    ['#instalar', 'Instalar'],
    ['#duvidas', 'Dúvidas'],
]

const listen = (change: () => void) => {
    addEventListener('scroll', change, { passive: true })
    return () => removeEventListener('scroll', change)
}

export function Header() {
    const scrolled = useSyncExternalStore(
        listen,
        () => scrollY > 8,
        () => false,
    )

    return (
        <header className={s.header} data-scrolled={scrolled ? '' : undefined}>
            <div className={`wrap ${s.bar}`}>
                <Brand />
                <nav className={s.nav}>
                    {links.map(([href, label]) => (
                        <a key={href} className={s.link} href={href}>
                            {label}
                        </a>
                    ))}
                    <Link className={s.link} href="/search">
                        Buscar
                    </Link>
                    <Download small>Baixar</Download>
                </nav>
            </div>
        </header>
    )
}
