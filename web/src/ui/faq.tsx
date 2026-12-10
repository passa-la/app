import Link from 'next/link'
import type { ReactNode } from 'react'
import s from './faq.module.css'
import { Icon } from './icon.tsx'
import { Reveal } from './reveal.tsx'
import { Section } from './section.tsx'
import { Title } from './title.tsx'

const questions: [string, ReactNode][] = [
    [
        'É em tempo real?',
        'Não. São os horários programados pelo Grande Recife pra cada viagem. O ônibus pode adiantar ou atrasar, então chega na parada com uma folga.',
    ],
    [
        'Funciona na minha cidade?',
        <>
            Por enquanto só nas 15 cidades da Região Metropolitana do Recife atendidas pelo Grande Recife. Outras cidades estão nos planos:{' '}
            <a href="#pedir">pede a sua</a> que a gente fica sabendo.
        </>,
    ],
    ['Precisa de internet?', 'Pra ver linhas, horários, favoritas, avisos e rotinas, não. O mapa, a busca de lugar e o caminho a pé precisam.'],
    [
        'Tem pra iPhone?',
        <>
            O app ainda não, é só pra Android 7 ou mais novo. Mas no iPhone, ou no computador, dá pra <Link href="/search">buscar linhas e horários
            aqui no navegador</Link>.
        </>,
    ],
    [
        'Como atualizo?',
        'As linhas e os horários atualizam sozinhos. Quando sai uma versão nova do app, é só baixar o APK de novo e instalar por cima, sem perder nada.',
    ],
    ['Quanto custa?', 'Nada. Não tem conta, não tem anúncio.'],
]

export function Faq() {
    return (
        <Section id="duvidas" className={s.faq}>
            <Reveal>
                <Title kicker="Dúvidas">Antes de baixar.</Title>
            </Reveal>
            <Reveal delay={1}>
                {questions.map(([question, answer], i) => (
                    <details key={question} className={s.item} open={i === 0}>
                        <summary>
                            {question}
                            <Icon name="chevron" className={s.glyph} />
                        </summary>
                        <p>{answer}</p>
                    </details>
                ))}
            </Reveal>
        </Section>
    )
}
