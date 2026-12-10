import Image from 'next/image'
import icon from './assets/icon.png'
import { Download } from './button.tsx'
import s from './cta.module.css'
import { Reveal } from './reveal.tsx'
import { Section } from './section.tsx'

export function Cta() {
    return (
        <Section>
            <Reveal className={s.cta}>
                <Image className={s.icon} src={icon} alt="Ícone do passa lá?" width={120} height={120} />
                <div className={s.text}>
                    <h2>Bora? Vê qual ônibus passa lá.</h2>
                    <p>Grátis, pra Android, com os horários de todo o Grande Recife.</p>
                </div>
                <Download tone="ink" />
            </Reveal>
        </Section>
    )
}
