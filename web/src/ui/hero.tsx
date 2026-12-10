import Image from 'next/image'
import { type CSSProperties, Fragment } from 'react'
import qr from './assets/qr.png'
import { Anchor, Download } from './button.tsx'
import { Ask } from './hero/ask.tsx'
import { Phone } from './hero/phone.tsx'
import { Road } from './hero/road.tsx'
import s from './hero.module.css'
import { type Glyph, Icon } from './icon.tsx'

const words = ['Qual', 'ônibus', 'que']

const facts: [Glyph, string][] = [
    ['shield', 'Grátis e sem conta'],
    ['offline', 'Horários sem internet'],
    ['phone', 'Android 7 ou mais novo'],
]

const at = (i: number) => ({ '--i': i }) as CSSProperties

export function Hero() {
    return (
        <section className={s.hero}>
            <Road />
            <div className={`wrap ${s.grid}`}>
                <div>
                    <h1>
                        {words.map((word, i) => (
                            <Fragment key={word}>
                                <span className={s.word} style={at(i)}>
                                    {word}
                                </span>{' '}
                            </Fragment>
                        ))}
                        <span className={s.word} style={at(words.length)}>
                            <mark className={s.mark}>passa lá?</mark>
                        </span>
                    </h1>
                    <Ask />
                    <p className={s.lead}>
                        Digita pra onde você vai no Grande Recife e o passa lá? responde: as linhas que passam perto, onde pegar, os
                        próximos horários e a hora que você chega.
                    </p>
                    <div className={s.ctas}>
                        <Download />
                        <Anchor tone="ghost" icon="search" href="/search">
                            Buscar no navegador
                        </Anchor>
                    </div>
                    <div className={s.facts}>
                        {facts.map(([icon, text]) => (
                            <span key={text}>
                                <Icon name={icon} className={s.fact} />
                                {text}
                            </span>
                        ))}
                    </div>
                    <div className={s.qr}>
                        <Image className={s.code} src={qr} alt="QR code do APK do passa lá?" width={92} height={92} />
                        <div>
                            <strong>Tá no computador?</strong>
                            <small>Aponta a câmera do celular pro código e o download começa lá.</small>
                        </div>
                    </div>
                </div>
                <Phone />
            </div>
        </section>
    )
}
