import { Arrivals } from './day/arrivals.tsx'
import { Moment } from './day/moment.tsx'
import { Night } from './day/night.tsx'
import { Ride } from './day/ride.tsx'
import { Routine } from './day/routine.tsx'
import { Search } from './day/search.tsx'
import { Timeline } from './day/timeline.tsx'
import { Walk } from './day/walk.tsx'
import s from './day.module.css'
import { Icon } from './icon.tsx'
import { Reveal } from './reveal.tsx'
import { Section } from './section.tsx'
import { Title } from './title.tsx'

export function Day() {
    return (
        <Section id="app" top>
            <Reveal>
                <Title kicker="O app" sub="Do primeiro ônibus ao bacurau: o que o app faz, na hora em que você precisa.">
                    Um dia com o passa lá?
                </Title>
            </Reveal>
            <Timeline>
                <Moment
                    time="06:40"
                    title="A rotina te chama."
                    text="Você salvou o trajeto de todo dia. Na hora marcada, o próximo ônibus aparece na notificação com contagem regressiva, sem abrir o app."
                    icon="routine"
                    tag="Rotinas"
                >
                    <Routine />
                </Moment>
                <Moment
                    time="06:51"
                    title="O caminho até a parada."
                    text="A parada mais perto de você e o caminho a pé pelas ruas, com a distância e os minutos."
                    icon="walk"
                    tag="Caminho a pé"
                >
                    <Walk />
                </Moment>
                <Moment
                    time="07:02"
                    title="O 2040 passa."
                    text="Os próximos ônibus na sua parada e a hora que você chega. Quer um aviso? Escolhe 10, 5 ou 1 min antes."
                    icon="ring"
                    tag="Próximos ônibus e avisos"
                >
                    <Arrivals />
                </Moment>
                <Moment
                    time="12:30"
                    title="Almoço no centro?"
                    text="Digita o lugar e vê todas as linhas que passam perto, a 300 m, 500 m ou 1 km."
                    icon="pin"
                    tag="Pra onde você vai"
                >
                    <Search />
                </Moment>
                <Moment
                    time="18:10"
                    title="Da faculdade pro parque."
                    text="De onde você sai, pra onde você vai, e as linhas que levam direto, sem baldeação."
                    icon="swap"
                    tag="De → Para"
                >
                    <Ride />
                </Moment>
                <Moment
                    time="23:40"
                    title="Sem internet, sem problema."
                    text="O 4G acabou? Linhas, paradas e horários estão guardados no celular. Até o bacurau."
                    icon="offline"
                    tag="Horários sem internet"
                >
                    <Night />
                </Moment>
            </Timeline>
            <Reveal as="p" className={s.honest}>
                <Icon name="shield" className={s.glyph} />
                Linhas e lugares reais, tirados da rede do app; os horários dos exemplos são ilustrativos. No app, são os programados pelo
                Grande Recife, não a posição do ônibus em tempo real.
            </Reveal>
        </Section>
    )
}
