import Link from 'next/link'
import { instagram, repo } from '@/core/links.ts'
import { Brand } from './brand.tsx'
import { Bus } from './bus.tsx'
import { Download } from './button.tsx'
import s from './footer.module.css'
import { Icon } from './icon.tsx'
import { Reveal } from './reveal.tsx'

const page = [
    ['#app', 'O app'],
    ['#porque', 'Por que existe'],
    ['#onde', 'Onde funciona'],
    ['#instalar', 'Como instalar'],
    ['#duvidas', 'Dúvidas'],
]

const out = { target: '_blank', rel: 'noopener' }

export function Footer() {
    return (
        <footer className={s.footer}>
            <div className={s.road} aria-hidden>
                <svg className={s.bus} viewBox="-26 -13 52 26">
                    <Bus />
                </svg>
            </div>

            <div className={`wrap ${s.grid}`}>
                <div className={s.brand}>
                    <Brand soft />
                    <p>Qual ônibus que passa lá? As linhas e os horários do Grande Recife no seu celular, de graça e sem anúncio.</p>
                    <Download small />
                </div>

                <nav aria-label="Rodapé">
                    <h4>Página</h4>
                    <ul className={s.links}>
                        {page.map(([href, label]) => (
                            <li key={href}>
                                <a href={href}>{label}</a>
                            </li>
                        ))}
                        <li>
                            <Link href="/search">Buscar no navegador</Link>
                        </li>
                    </ul>
                </nav>

                <div className={s.talk}>
                    <h4>Fala comigo</h4>
                    <a className={s.insta} href={instagram} {...out}>
                        <span className={s.badge}>
                            <Icon name="instagram" />
                        </span>
                        <span>
                            <b>@dev.valb</b>
                            <small>Pede sua cidade, manda ideia ou avisa de erro.</small>
                        </span>
                        <Icon name="arrow" className={s.go} />
                    </a>
                    <ul className={s.links}>
                        <li>
                            <a href={repo} {...out}>
                                <Icon name="github" className={s.glyph} />
                                Código no GitHub
                            </a>
                        </li>
                        <li>
                            <a href="#pedir">
                                <Icon name="pin" className={s.glyph} />
                                Pedir minha cidade
                            </a>
                        </li>
                    </ul>
                </div>

                <div>
                    <h4>Dados</h4>
                    <ul className={s.credits}>
                        <li>
                            <span>Linhas e horários</span>
                            <a href="https://www.granderecife.pe.gov.br" {...out}>
                                GTFS do Grande Recife
                            </a>
                        </li>
                        <li>
                            <span>Mapa</span>
                            <a href="https://www.openstreetmap.org/copyright" {...out}>
                                © colaboradores do OpenStreetMap
                            </a>
                            ,{' '}
                            <a href="https://openfreemap.org" {...out}>
                                OpenFreeMap
                            </a>
                        </li>
                        <li>
                            <span>Busca e caminho a pé</span>
                            <a href="https://photon.komoot.io" {...out}>
                                Photon
                            </a>{' '}
                            e{' '}
                            <a href="https://routing.openstreetmap.de" {...out}>
                                OSRM (FOSSGIS)
                            </a>
                        </li>
                    </ul>
                </div>
            </div>

            <div className={`wrap ${s.bottom}`}>
                <span>
                    Feito por{' '}
                    <a href={instagram} {...out}>
                        @dev.valb
                    </a>{' '}
                    pra quem pega ônibus.
                </span>
                <span>Horários programados, não em tempo real.</span>
            </div>

            <Reveal className={s.giant} fade={false}>
                <span aria-hidden>
                    passa lá<b>?</b>
                </span>
            </Reveal>
        </footer>
    )
}
