import { Place } from '@passa-la/core/domain/geo/place.ts'
import type { Point } from '@passa-la/core/domain/geo/point.ts'
import { Day } from '@passa-la/core/domain/transit/day.ts'
import type { Ride } from '@passa-la/core/domain/transit/ride.ts'
import { useLine } from '@passa-la/hooks/line.ts'
import { place as toPlace, type Spot, useMarks } from '@passa-la/hooks/marks.ts'
import { usePlaces } from '@passa-la/hooks/places.ts'
import { useWalk } from '@passa-la/hooks/walk.ts'
import Link from 'next/link'
import { useEffect, useMemo, useState, useSyncExternalStore } from 'react'
import { shelf } from '@/infra/shelf.ts'
import { Mark } from '../brand.tsx'
import { Button } from '../button.tsx'
import { type Alert, useAlarms } from './alarms.ts'
import { Alerts } from './alerts.tsx'
import { Board } from './board.tsx'
import { type End, Ends } from './ends.tsx'
import { LinePanel } from './line.tsx'
import { useMe } from './me.ts'
import { Near } from './near.tsx'
import { useNet } from './net.tsx'
import { Note } from './note.tsx'
import { Rides } from './rides.tsx'
import { type Row, Rows } from './rows.tsx'
import s from './screen.module.css'
import { Sheet } from './sheet.tsx'

type Mode = 'place' | 'line' | 'ride'

const modes: Record<Mode, string> = { place: 'Lugar', line: 'Linha', ride: 'De → Para' }

const hints: Record<Mode, string> = {
    place: 'Pra onde você vai? Ex.: Patteo Olinda',
    line: 'Ex.: 823 ou Jardim Brasil',
    ride: '',
}

const wide = '(min-width: 900px)'

const watch = (change: () => void) => {
    const media = matchMedia(wide)
    media.addEventListener('change', change)
    return () => media.removeEventListener('change', change)
}

const placeRows = (list: Place[], on: (p: Place) => void): Row[] =>
    list.map((p) => ({ key: `${p.point.lat},${p.point.lon},${p.name}`, title: p.name, note: p.label || undefined, onClick: () => on(p) }))

export function Screen() {
    const { kit, fail } = useNet()
    const desk = useSyncExternalStore(watch, () => matchMedia(wide).matches, () => true)
    const [mode, setMode] = useState<Mode>('place')
    const [q, setQ] = useState('')
    const [place, setPlace] = useState<Place | null>(null)
    const [radius, setRadius] = useState(1000)
    const [day, setDay] = useState<Day>(() => Day.of(new Date()))
    const [open, setOpen] = useState<string | null>(null)
    const [full, setFull] = useState(false)
    const [ends, setEnds] = useState<Record<End, Place | null>>({ from: null, to: null })
    const [text, setText] = useState<Record<End, string>>({ from: '', to: '' })
    const [field, setField] = useState<End>('from')
    const [start, setStart] = useState<{ stop: string | null; end: string | null } | null>(null)
    const [bells, setBells] = useState(false)
    const [now, setNow] = useState(() => Date.now())
    const marks = useMarks(shelf)
    const me = useMe()
    const alarms = useAlarms()
    const ride = mode === 'ride'
    const dest = ride ? ends.to : place
    const typing = ride && text[field].trim().length >= 3 && text[field] !== ends[field]?.name
    const line = useLine(kit, open, { to: dest?.point ?? null, from: ride ? (ends.from?.point ?? null) : me.me, start, day, onDay: setDay })
    const places = usePlaces(kit, mode === 'place' && !place ? q : typing ? text[field] : '')
    const rides = useMemo(() => (kit && ends.from && ends.to ? kit.trip.run(ends.from.point, ends.to.point, day, radius) : []), [kit, ends, day, radius])
    const lines = useMemo(() => (kit && mode === 'line' && q.trim() ? kit.find.run(q) : []), [kit, mode, q])
    const origin = ride ? (ends.from?.point ?? null) : me.me
    const walk = useWalk(kit?.walker ?? null, open ? origin : null, open ? (line.leg?.board?.stop.point ?? null) : null)
    const found = useMemo(() => (kit && place ? kit.search.run(place.point, day, radius) : null), [kit, place, day, radius])

    useEffect(() => {
        const tick = setInterval(() => {
            setNow(Date.now())
            alarms.prune()
        }, 30000)
        return () => clearInterval(tick)
    }, [alarms])

    useEffect(() => {
        const key = (e: KeyboardEvent) => {
            if (e.key !== 'Escape') return
            if (open) setOpen(null)
            else if (place) setPlace(null)
        }
        addEventListener('keydown', key)
        return () => removeEventListener('keydown', key)
    }, [open, place])

    const look = (id: string, ctx: string) => {
        const l = kit?.net.find(id)
        if (l) marks.look(l, ctx)
    }

    const openLine = (id: string) => {
        setStart(null)
        setOpen(id)
        setFull(false)
        look(id, mode === 'place' && place ? `Perto de ${place.name}` : 'Busca por linha')
    }

    const openRide = (r: Ride) => {
        setStart({ stop: r.board.stop.id, end: r.drop.stop.id })
        setOpen(r.line.id)
        setFull(false)
        look(r.line.id, `${ends.from?.name ?? ''} → ${ends.to?.name ?? ''}`)
    }

    const openAlert = (a: Alert) => {
        setBells(false)
        setStart({ stop: a.stop, end: null })
        setOpen(a.line)
    }

    const pick = (p: Place) => {
        const other: End = field === 'from' ? 'to' : 'from'
        setEnds({ ...ends, [field]: p })
        setText({ ...text, [field]: p.name })
        if (!ends[other]) setField(other)
        else setFull(false)
    }

    const go = (p: Place) => {
        setPlace(p)
        setFull(false)
    }

    const tap = (p: Point) => {
        if (open || mode === 'line') return
        const spot = new Place('Ponto no mapa', '', p)
        if (ride) pick(spot)
        else go(spot)
        kit?.lookup
            .name(p)
            .then((named) => {
                if (!named) return
                if (ride) {
                    setEnds((e) => ({ ...e, [field]: named }))
                    setText((x) => ({ ...x, [field]: named.name }))
                } else setPlace((old) => (old === spot ? named : old))
            })
            .catch(() => undefined)
    }

    const here = () => {
        if (me.me) pick(new Place('Minha localização', '', me.me))
        else void me.start()
    }

    const swap = (m: Mode) => {
        setMode(m)
        setQ('')
        setPlace(null)
        setOpen(null)
    }

    const spotRows = (on: (sp: Spot) => void): Row[] =>
        marks.spots.map((sp) => ({ key: `${sp.lat},${sp.lon}`, title: sp.nick || sp.name, note: sp.nick ? sp.name : sp.label, onClick: () => on(sp) }))

    const favRows: Row[] = marks.favs.map((f) => ({
        key: `f${f.id}`,
        code: f.code,
        title: f.nick || f.name,
        note: f.nick ? f.name : undefined,
        star: true,
        onClick: () => openLine(f.id),
    }))

    const seenRows: Row[] = marks.seen.map((x) => ({
        key: `s${x.id}`,
        code: x.code,
        title: x.name,
        note: x.ctx,
        star: !!marks.fav(x.id),
        onClick: () => openLine(x.id),
    }))

    const status = (
        <>
            {!kit && !fail && <Note>Abrindo as linhas…</Note>}
            {fail && <Note tone="alert">Não deu pra abrir as linhas: {fail}</Note>}
        </>
    )

    const searching = (
        <>
            {places.busy && <Note>Procurando lugares…</Note>}
            {places.fail && <Note tone="alert">Não deu pra buscar lugares agora. Confere a internet.</Note>}
        </>
    )

    return (
        <div className={s.screen}>
            <Board
                ways={open ? (line.detail?.ways ?? []) : []}
                focus={line.way?.dir ?? null}
                board={line.leg?.board?.stop ?? null}
                drop={line.end || dest ? (line.leg?.drop?.stop ?? null) : null}
                onStop={line.tap}
                places={(ride ? [ends.from, ends.to] : [place]).filter((x): x is Place => x !== null).map((x) => x.point)}
                radius={radius}
                me={me.me}
                walk={walk?.points ?? []}
                onTap={tap}
                wide={desk}
                full={full}
            />

            <Link className={s.brand} href="/" aria-label="passa lá?, voltar pra página inicial">
                <Mark />
            </Link>

            <div className={s.tools}>
                {alarms.all.length > 0 && (
                    <Button tone="sun" small icon="bell" aria-label="Avisos agendados" onClick={() => setBells(!bells)}>
                        {alarms.all.length}
                    </Button>
                )}
                <Button tone="ink" round icon="locate" aria-label="Usar minha localização" disabled={me.geo === 'busy'} onClick={() => void me.start()} />
            </div>

            {bells && <Alerts alerts={alarms.all} now={now} onClose={() => setBells(false)} onLine={openAlert} onCancel={alarms.cancel} />}

            <Sheet full={full} onFull={setFull}>
                {open && line.detail ? (
                    <LinePanel
                        state={line}
                        dest={dest}
                        fav={marks.fav(line.detail.line.id)}
                        onStar={() => line.detail && marks.star(line.detail.line)}
                        onNick={(v) => line.detail && marks.rename(line.detail.line.id, v)}
                        onClose={() => setOpen(null)}
                        from={ride ? (ends.from?.name ?? null) : me.me ? 'você' : null}
                        geo={me.geo}
                        onLocate={ride ? undefined : () => void me.start()}
                        alarms={alarms}
                        walk={walk}
                    />
                ) : mode === 'place' && place ? (
                    <Near
                        place={place}
                        found={found}
                        day={day}
                        today={line.today}
                        onDay={setDay}
                        radius={radius}
                        onRadius={setRadius}
                        onLine={openLine}
                        onClose={() => setPlace(null)}
                        saved={marks.spot(place)}
                        onSave={() => marks.save(place)}
                        onNick={(v) => marks.label(place, v)}
                    />
                ) : (
                    <div className={s.find}>
                        <div className={s.modes} role="tablist">
                            {(Object.keys(modes) as Mode[]).map((m) => (
                                <Button key={m} tone="chip" on={mode === m} onClick={() => swap(m)}>
                                    {modes[m]}
                                </Button>
                            ))}
                        </div>

                        {ride ? (
                            <>
                                <Ends
                                    text={text}
                                    field={field}
                                    onText={(f, v) => setText({ ...text, [f]: v })}
                                    onField={(f) => {
                                        setField(f)
                                        setFull(true)
                                    }}
                                    onSwap={() => {
                                        setEnds({ from: ends.to, to: ends.from })
                                        setText({ from: text.to, to: text.from })
                                    }}
                                />
                                {status}
                                {typing && (
                                    <>
                                        {searching}
                                        {!places.busy && !places.fail && !places.list.length && <Note>Nenhum lugar com esse nome em Pernambuco.</Note>}
                                        <Rows rows={placeRows(places.list, pick)} />
                                    </>
                                )}
                                {!typing && ends.from && ends.to && (
                                    <Rides
                                        rides={rides}
                                        path={`${ends.from.name} → ${ends.to.name}`}
                                        day={day}
                                        today={line.today}
                                        onDay={setDay}
                                        radius={radius}
                                        onRadius={setRadius}
                                        onRide={openRide}
                                    />
                                )}
                                {!typing && text[field] === '' && (
                                    <Rows
                                        head="Sugestões"
                                        rows={[
                                            ...(field === 'from'
                                                ? [{ key: 'here', title: 'Minha localização', note: me.me ? undefined : 'Clica pra usar a localização', onClick: here }]
                                                : []),
                                            ...spotRows((sp) => pick(toPlace(sp))),
                                        ]}
                                    />
                                )}
                                {!typing && (!ends.from || !ends.to) && (
                                    <Note>Escolhe de onde você sai e pra onde vai: a gente mostra as linhas que levam direto, sem baldeação.</Note>
                                )}
                            </>
                        ) : (
                            <>
                                <input
                                    className={s.field}
                                    type="search"
                                    value={q}
                                    placeholder={hints[mode]}
                                    aria-label={hints[mode]}
                                    autoComplete="off"
                                    onChange={(e) => setQ(e.target.value)}
                                    onFocus={() => setFull(true)}
                                />
                                {status}
                                {kit && mode === 'place' && (
                                    <>
                                        {q.trim().length < 3 && <Note>Digita pra onde você vai, ou clica no mapa, e a gente mostra os ônibus que passam a até 1 km de lá.</Note>}
                                        {q.trim() === '' && (
                                            <>
                                                <Rows head="Lugares salvos" rows={spotRows((sp) => go(toPlace(sp)))} />
                                                <Rows head="Favoritas" rows={favRows} />
                                                <Rows head="Ônibus recentes" rows={seenRows} />
                                            </>
                                        )}
                                        {searching}
                                        {!places.busy && !places.fail && q.trim().length >= 3 && !places.list.length && (
                                            <Note>Nenhum lugar com esse nome em Pernambuco.</Note>
                                        )}
                                        <Rows rows={placeRows(places.list, go)} />
                                    </>
                                )}
                                {kit && mode === 'line' && (
                                    <>
                                        {q.trim() === '' && <Note>Digita o número ou o nome da linha.</Note>}
                                        {q.trim() === '' && (
                                            <>
                                                <Rows head="Favoritas" rows={favRows} />
                                                <Rows head="Ônibus recentes" rows={seenRows} />
                                            </>
                                        )}
                                        {q.trim() !== '' && !lines.length && <Note>Nenhuma linha com esse número ou nome.</Note>}
                                        <Rows rows={lines.map((l) => ({ key: l.id, code: l.code, title: l.name, onClick: () => openLine(l.id) }))} />
                                    </>
                                )}
                                {kit && (
                                    <p className={s.foot}>
                                        {kit.net.lineCount()} linhas · feed {kit.net.feed} · horários programados, não em tempo real
                                    </p>
                                )}
                            </>
                        )}
                    </div>
                )}
            </Sheet>
        </div>
    )
}
