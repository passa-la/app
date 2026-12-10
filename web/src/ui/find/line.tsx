import type { Place } from '@passa-la/core/domain/geo/place.ts'
import type { Walk } from '@passa-la/core/domain/geo/walk.ts'
import type { Bus } from '@passa-la/core/domain/transit/bus.ts'
import type { Stop } from '@passa-la/core/domain/transit/stop.ts'
import { clock, DAYS, hours, label, meters, wait } from '@passa-la/core/format.ts'
import type { LineState } from '@passa-la/hooks/line.ts'
import type { Fav } from '@passa-la/hooks/marks.ts'
import { useState } from 'react'
import { Button } from '../button.tsx'
import { cx } from '../cx.ts'
import type { Alarms } from './alarms.ts'
import { Card } from './card.tsx'
import { Chips } from './chips.tsx'
import { Head } from './head.tsx'
import type { Geo } from './me.ts'
import { Nick } from './nick.tsx'
import { Note } from './note.tsx'
import s from './panel.module.css'
import { Remind } from './remind.tsx'

const pace = 75

const named = (stop: Stop) => stop.name || `Parada ${stop.id}`

const minutes = (secs: number) => Math.max(1, Math.round(secs / 60))

type Props = {
    state: LineState
    dest: Place | null
    fav: Fav | null
    onStar: () => void
    onNick: (v: string) => void
    onClose: () => void
    from: string | null
    geo: Geo
    onLocate?: () => void
    alarms: Alarms
    walk: Walk | null
}

export function LinePanel({ state, dest, fav, onStar, onNick, onClose, from, geo, onLocate, alarms, walk }: Props) {
    const { detail: d, day, today, end, way, leg, tab, table } = state
    const [ask, setAsk] = useState<string | null>(null)

    if (!d) return null

    const soon = tab?.next ?? null
    const first = soon?.[0]
    const when = DAYS[day].when
    const ride = tab?.ride()
    const arrive = ride && first?.end ? `Próximo chega ~${clock(first.end)} · ${ride} min de ônibus` : ride ? `~${ride} min de ônibus` : ''
    const board = leg?.board ?? null

    const remind = (b: Bus, key: string, min: number) => {
        if (!board || !tab) return
        const where = named(board.stop)
        const tail = b.end !== null ? ` · chega ~${clock(b.end)}` : ''
        setAsk(null)
        void alarms.set(
            {
                key,
                line: d.line.id,
                code: d.line.code,
                stop: board.stop.id,
                name: where,
                title: `${d.line.code} passa em ${min} min`,
                body: `${where} às ${clock(b.at)}${tail}`,
            },
            min,
            b.at - tab.now,
        )
    }

    return (
        <div className={s.panel}>
            <Head code={d.line.code} title={d.line.name} sub={d.line.agency}>
                <Button tone="ghost" round on={!!fav} icon="star" aria-label={fav ? 'Tirar das favoritas' : 'Favoritar'} onClick={onStar} />
                <Button tone="ghost" round icon="close" aria-label="Fechar linha" onClick={onClose} />
            </Head>

            {fav && <Nick key={fav.id} value={fav.nick} hint="Ex.: trabalho, casa da vó" onChange={onNick} />}

            <Chips day={day} today={today} onDay={state.pick} runs={(k) => d.line.runs(k)} />

            {!d.ways.length && <Note tone="dash">Essa linha não roda {when}. Escolhe outro dia.</Note>}

            {d.ways.length > 1 && (
                <div className={s.ways}>
                    {d.ways.map((w) => (
                        <Button key={w.dir} tone="chip" on={w.dir === way?.dir} onClick={() => state.show(w.dir)}>
                            <span className={cx(s.bar, w.dir === 1 && s.back)} />
                            {label(w.dir)}
                        </Button>
                    ))}
                </div>
            )}

            {onLocate && geo !== 'on' && d.ways.length > 0 && (
                <div className={s.ask}>
                    <span>
                        {geo === 'denied'
                            ? 'Sua localização está bloqueada neste site. Libera no navegador pra ver onde pegar.'
                            : 'Usa sua localização pra ver onde pegar e o caminho a pé.'}
                    </span>
                    {geo !== 'denied' && (
                        <Button tone="sun" small icon="locate" disabled={geo === 'busy'} onClick={onLocate}>
                            Usar
                        </Button>
                    )}
                </div>
            )}

            {d.ways.length > 0 && !board && <Note tone="dash">Clica numa parada no mapa pra ver a que horas o ônibus passa nela.</Note>}

            {board && leg && (
                <Card over={`Onde pegar · ${label(leg.dir)}`} title={named(board.stop)}>
                    {from && board.meters > 0 && (
                        <p className={s.small}>
                            {walk
                                ? `${meters(walk.meters)} de ${from} · ${minutes(walk.seconds)} min a pé`
                                : `${meters(board.meters)} de ${from} · ${minutes((board.meters / pace) * 60)} min a pé`}
                        </p>
                    )}

                    {d.ways.length > 1 && leg.drop && !leg.fits() && (
                        <p className={s.warn}>Nesse sentido o ônibus passa por onde você desce antes de onde você pega. Dá uma olhada no outro sentido.</p>
                    )}

                    {tab && (
                        <div className={s.times}>
                            {soon && (
                                <>
                                    <p className={s.over}>Próximos ônibus · previsto</p>
                                    {!soon.length && tab.all.length > 0 && <p className={s.small}>Nenhum ônibus passa mais hoje nessa parada.</p>}
                                    {soon.map((b) => {
                                        const key = `${d.line.id}|${board.stop.id}|${b.at}`
                                        const left = tab.wait(b)
                                        const set = alarms.find(key)
                                        return (
                                            <div key={key}>
                                                <div className={s.next}>
                                                    <span className={s.at}>
                                                        <b>{clock(b.at)}</b>
                                                        {b.end !== null && `→ chega ${clock(b.end)}`}
                                                    </span>
                                                    <span className={s.left}>{wait(left)}</span>
                                                    {left > 1 && (
                                                        <Button
                                                            tone="chip"
                                                            on={!!set}
                                                            icon={set ? 'bell' : 'silent'}
                                                            aria-label={set ? `Aviso ${set.lead} min antes` : 'Me avisar'}
                                                            onClick={() => setAsk(ask === key ? null : key)}
                                                        >
                                                            {set?.lead}
                                                        </Button>
                                                    )}
                                                </div>
                                                {ask === key && (
                                                    <Remind
                                                        left={left}
                                                        current={set}
                                                        lead={alarms.lead}
                                                        onPick={(min) => remind(b, key, min)}
                                                        onCancel={() => {
                                                            setAsk(null)
                                                            alarms.cancel(key)
                                                        }}
                                                    />
                                                )}
                                            </div>
                                        )
                                    })}
                                    {alarms.fail && <p className={s.warn}>{alarms.fail}</p>}
                                </>
                            )}

                            {!tab.all.length && <p className={s.small}>Nenhum ônibus sai dessa parada {when}.</p>}

                            {tab.all.length > 0 && (
                                <button type="button" className={s.link} onClick={state.toggle}>
                                    {table ? 'Esconder os horários' : `Todos os horários ${when}`}
                                </button>
                            )}

                            {table && (
                                <dl className={s.hours}>
                                    {hours(tab.all.map((b) => b.at)).map((g) => (
                                        <div key={g.h}>
                                            <dt>{g.h}</dt>
                                            <dd>{g.m.join(' ')}</dd>
                                        </div>
                                    ))}
                                </dl>
                            )}
                        </div>
                    )}

                    <p className={s.tiny}>
                        {end ? 'Clica em outra parada pra escolher outro embarque.' : 'Clica na parada onde vai descer pra ver a que horas chega.'}
                    </p>
                </Card>
            )}

            {leg?.drop && (end || dest) && (
                <Card over={`Onde descer · ${label(leg.dir)}`} title={named(leg.drop.stop)}>
                    {dest && (
                        <p className={s.small}>
                            {meters(leg.drop.meters)} de {dest.name} · {minutes((leg.drop.meters / pace) * 60)} min a pé
                        </p>
                    )}
                    {arrive && <p className={s.small}>{arrive}</p>}
                    {end && (
                        <button type="button" className={s.link} onClick={state.unend}>
                            Tirar essa parada
                        </button>
                    )}
                </Card>
            )}
        </div>
    )
}
