import Image from 'next/image'
import { instagram } from '@/core/links.ts'
import icon from './assets/icon.png'
import { type Glyph, Icon } from './icon.tsx'
import { Reveal } from './reveal.tsx'
import { Section } from './section.tsx'
import { Title } from './title.tsx'
import s from './why.module.css'

const principles: [Glyph, string, string][] = [
    ['free', 'De graça', 'Sem plano pago e sem conta. Baixa e usa.'],
    ['feather', 'Leve', 'Roda em celular simples, do Android 7 pra cima, e toda conta é feita no próprio aparelho.'],
    ['offline', 'Offline ao máximo', 'Linhas e horários vão dentro do app. A internet só entra no mapa, na busca de lugar e no caminho a pé.'],
    ['quiet', 'Sem anúncio', 'Nenhuma propaganda entre você e o horário do ônibus.'],
]

export function Why() {
    return (
        <Section id="porque">
            <div className={s.grid}>
                <Reveal>
                    <Title kicker="Por que existe" large>
                        Saber qual ônibus passa lá devia ser <span className={s.mark}>direito de todo mundo.</span>
                    </Title>
                </Reveal>
                <Reveal className={s.letter} delay={1}>
                    <p>
                        Fiz o passa lá? porque acho que ele é essencial. Quem depende de ônibus precisa saber qual linha passa, onde pegar e a
                        que horas, e isso não pode depender de pagar, de ver propaganda ou de ter internet boa.
                    </p>
                    <p className={s.muted}>
                        Todo mundo devia ter um app assim no bolso: de graça, leve, funcionando sem internet o máximo possível e sem anúncio.
                        Feito pra facilitar a vida de quem precisa.
                    </p>
                    <div className={s.sign}>
                        <Image className={s.avatar} src={icon} alt="" width={44} height={44} />
                        <span>
                            <b>@dev.valb</b>quem faz o passa lá? ·{' '}
                            <a href={instagram} target="_blank" rel="noopener">
                                Instagram
                            </a>
                        </span>
                    </div>
                </Reveal>
            </div>
            <ul className={s.principles}>
                {principles.map(([glyph, title, text], i) => (
                    <Reveal as="li" key={title} className={s.principle} delay={i}>
                        <div className={s.badge}>
                            <Icon name={glyph} />
                        </div>
                        <h3>{title}</h3>
                        <p>{text}</p>
                    </Reveal>
                ))}
            </ul>
        </Section>
    )
}
