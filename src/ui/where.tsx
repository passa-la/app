import { cities } from '@/core/cities.ts'
import { Icon } from './icon.tsx'
import { Reveal } from './reveal.tsx'
import { Section } from './section.tsx'
import { Title } from './title.tsx'
import { Map } from './where/map.tsx'
import { Request } from './where/request.tsx'
import s from './where.module.css'

const stats = [
    ['~400', 'linhas'],
    ['6.800+', 'paradas'],
    [String(cities.length), 'cidades'],
]

export function Where() {
    return (
        <Section id="onde" className={s.grid}>
            <Reveal>
                <Title
                    kicker="Onde funciona"
                    sub="Todas as linhas de ônibus do Grande Recife Consórcio, nas cidades da Região Metropolitana. Outras cidades estão nos planos."
                >
                    Por enquanto, o Grande Recife.
                </Title>
                <div className={s.stats}>
                    {stats.map(([value, label]) => (
                        <div key={label} className={s.stat}>
                            <b>{value}</b>
                            <span>{label}</span>
                        </div>
                    ))}
                </div>
                <ul className={s.cities}>
                    {cities.map((city) => (
                        <li key={city}>
                            <span className={s.check}>
                                <Icon name="check" />
                            </span>
                            {city}
                        </li>
                    ))}
                </ul>
                <Request />
            </Reveal>
            <Map />
        </Section>
    )
}
