import type { CSSProperties } from 'react'
import { Download } from './button.tsx'
import { Icon } from './icon.tsx'
import s from './install.module.css'
import { Reveal } from './reveal.tsx'
import { Section } from './section.tsx'
import { Title } from './title.tsx'

const steps = [
    ['Baixa o APK', 'No celular, toca em Baixar o APK (ou lê o QR code do computador). São uns 70 MB.'],
    ['Libera a instalação', 'O Android pergunta se o navegador pode instalar apps. Toca em Configurações, libera e volta.'],
    ['Abre e diz pra onde vai', 'Libera a localização e as notificações pra ver a parada mais perto e receber os avisos.'],
]

export function Install() {
    return (
        <Section id="instalar">
            <Reveal className={s.install}>
                <Title
                    kicker="Instalar"
                    sub="O passa lá? ainda não está na Play Store. A instalação é pelo APK, direto do GitHub do projeto."
                    dark
                >
                    Três passos e pronto.
                </Title>
                <ol className={s.steps}>
                    {steps.map(([title, text], i) => (
                        <li key={title}>
                            <div className={s.n} style={{ '--i': i } as CSSProperties}>
                                {i + 1}
                            </div>
                            <h3>{title}</h3>
                            <p>{text}</p>
                        </li>
                    ))}
                </ol>
                <div className={s.foot}>
                    <p>
                        <Icon name="shield" className={s.glyph} />
                        Cada versão é assinada sempre com a mesma chave, e o código é público.
                    </p>
                    <Download />
                </div>
            </Reveal>
        </Section>
    )
}
