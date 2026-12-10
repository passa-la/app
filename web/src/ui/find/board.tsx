import { Point } from '@passa-la/core/domain/geo/point.ts'
import type { Stop } from '@passa-la/core/domain/transit/stop.ts'
import type { Way } from '@passa-la/core/domain/transit/way.ts'
import { ring } from '@passa-la/core/shape.ts'
import { type FilterSpecification, type GeoJSONSource, Map, setWorkerUrl } from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import { useEffect, useEffectEvent, useMemo, useRef, useState } from 'react'
import me from '../assets/me.png'
import s from './board.module.css'

const style = 'https://tiles.openfreemap.org/styles/liberty'
const hub: [number, number] = [-34.8711, -8.0631]
const ink = '#17150f'
const sun = '#ffc21a'
const back = '#7c3aed'
const side = 3
const dim = 0.22
const pois = ['poi_r1', 'poi_r7', 'poi_r20']

type Props = {
    ways: Way[]
    focus: number | null
    board: Stop | null
    drop: Stop | null
    onStop: (id: string) => void
    places: Point[]
    radius: number
    me: Point | null
    walk: Point[]
    onTap: (p: Point) => void
    wide: boolean
    full: boolean
}

const pair = (p: Point): [number, number] => [p.lon, p.lat]

const collection = (features: GeoJSON.Feature[]): GeoJSON.FeatureCollection => ({ type: 'FeatureCollection', features })

const dot = (p: Point, properties: Record<string, string | number> = {}): GeoJSON.Feature => ({
    type: 'Feature',
    properties,
    geometry: { type: 'Point', coordinates: pair(p) },
})

const trail = (points: Point[], properties: Record<string, number> = {}): GeoJSON.Feature => ({
    type: 'Feature',
    properties,
    geometry: { type: 'LineString', coordinates: points.map(pair) },
})

const box = (pts: [number, number][]): [number, number, number, number] | null => {
    if (!pts.length) return null
    const lons = pts.map(([lon]) => lon)
    const lats = pts.map(([, lat]) => lat)
    return [Math.min(...lons), Math.min(...lats), Math.max(...lons), Math.max(...lats)]
}

const feed = (map: Map | null, id: string, data: GeoJSON.FeatureCollection) => map?.getSource<GeoJSONSource>(id)?.setData(data)

const fade = (focus: number | null) => (focus === null ? 1 : (['match', ['get', 'dir'], focus, 1, dim] as never))

const setup = (map: Map) => {
    if (map.getLayer('poi_transit')) map.setFilter('poi_transit', ['match', ['get', 'class'], ['airport', 'rail'], true, false])
    for (const id of pois) {
        const old = map.getFilter(id)
        if (old) map.setFilter(id, ['all', old, ['!=', ['get', 'class'], 'bus']] as FilterSpecification)
    }

    for (const id of ['area', 'paths', 'walk', 'stops', 'pin', 'marks', 'you']) map.addSource(id, { type: 'geojson', data: collection([]) })

    map.addLayer({ id: 'area-fill', type: 'fill', source: 'area', paint: { 'fill-color': sun, 'fill-opacity': 0.14 } })
    map.addLayer({ id: 'area-edge', type: 'line', source: 'area', paint: { 'line-color': ink, 'line-width': 1.25, 'line-opacity': 0.55, 'line-dasharray': [3, 2] } })
    map.addLayer({
        id: 'path-case',
        type: 'line',
        source: 'paths',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': ink, 'line-width': 8, 'line-offset': side },
    })
    map.addLayer({
        id: 'path-line',
        type: 'line',
        source: 'paths',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': ['match', ['get', 'dir'], 1, back, sun], 'line-width': 4.5, 'line-offset': side },
    })
    map.addLayer({
        id: 'path-arrow',
        type: 'symbol',
        source: 'paths',
        layout: {
            'symbol-placement': 'line',
            'symbol-spacing': 70,
            'text-field': '›',
            'text-font': ['Noto Sans Bold'],
            'text-size': 22,
            'text-keep-upright': false,
            'text-rotation-alignment': 'map',
            'text-allow-overlap': true,
        },
        paint: { 'text-color': ink, 'text-halo-color': ['match', ['get', 'dir'], 1, back, sun], 'text-halo-width': 1 },
    })
    map.addLayer({
        id: 'walk',
        type: 'line',
        source: 'walk',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': ink, 'line-width': 4, 'line-dasharray': [0.2, 1.8] },
    })
    map.addLayer({
        id: 'stops',
        type: 'circle',
        source: 'stops',
        paint: {
            'circle-radius': ['interpolate', ['linear'], ['zoom'], 11, 3, 15, 7],
            'circle-color': '#ffffff',
            'circle-stroke-color': ink,
            'circle-stroke-width': 1.5,
        },
    })
    map.addLayer({ id: 'pin', type: 'circle', source: 'pin', paint: { 'circle-radius': 9, 'circle-color': ink, 'circle-stroke-color': '#ffffff', 'circle-stroke-width': 3 } })
    map.addLayer({
        id: 'drop',
        type: 'circle',
        source: 'marks',
        filter: ['==', ['get', 'kind'], 'drop'],
        paint: { 'circle-radius': 8, 'circle-color': ink, 'circle-stroke-color': sun, 'circle-stroke-width': 4 },
    })
    map.addLayer({
        id: 'board',
        type: 'circle',
        source: 'marks',
        filter: ['==', ['get', 'kind'], 'board'],
        paint: { 'circle-radius': 9, 'circle-color': '#ffffff', 'circle-stroke-color': ink, 'circle-stroke-width': 4.5 },
    })
    map.addLayer({
        id: 'you',
        type: 'symbol',
        source: 'you',
        layout: { 'icon-image': 'me', 'icon-size': 0.25, 'icon-anchor': 'bottom', 'icon-allow-overlap': true, 'icon-ignore-placement': true },
    })
}

export function Board({ ways, focus, board, drop, onStop, places, radius, me: you, walk, onTap, wide, full }: Props) {
    const host = useRef<HTMLDivElement>(null)
    const [map, setMap] = useState<Map | null>(null)
    const stop = useEffectEvent((id: string) => onStop(id))
    const tap = useEffectEvent((p: Point) => onTap(p))
    const shown = useMemo(() => ways.filter((w) => focus === null || w.dir === focus), [ways, focus])

    useEffect(() => {
        if (!host.current) return
        setWorkerUrl('/maplibre/maplibre-gl-worker.mjs')
        const m = new Map({ container: host.current, style, center: hub, zoom: 11, attributionControl: { compact: true }, dragRotate: false, pitchWithRotate: false })
        m.touchZoomRotate.disableRotation()
        m.on('load', async () => {
            setup(m)
            const img = await m.loadImage(me.src)
            if (!m.hasImage('me')) m.addImage('me', img.data)
            setMap(m)
        })
        m.on('click', 'stops', (e) => {
            const id = e.features?.[0]?.properties?.id
            if (id !== undefined) stop(String(id))
        })
        m.on('click', (e) => {
            if (m.queryRenderedFeatures(e.point, { layers: ['stops'] }).length) return
            tap(new Point(e.lngLat.lat, e.lngLat.lng))
        })
        m.on('mouseenter', 'stops', () => (m.getCanvas().style.cursor = 'pointer'))
        m.on('mouseleave', 'stops', () => (m.getCanvas().style.cursor = ''))
        return () => m.remove()
    }, [])

    useEffect(() => {
        feed(map, 'paths', collection(ways.filter((w) => w.points.length > 1).map((w) => trail(w.points, { dir: w.dir }))))
    }, [map, ways])

    useEffect(() => {
        feed(map, 'stops', collection(shown.flatMap((w) => w.stops.map((st) => dot(st.point, { id: st.id, dir: w.dir })))))
    }, [map, shown])

    useEffect(() => {
        feed(map, 'marks', collection([...(drop ? [dot(drop.point, { kind: 'drop' })] : []), ...(board ? [dot(board.point, { kind: 'board' })] : [])]))
    }, [map, board, drop])

    useEffect(() => {
        feed(map, 'area', collection(radius ? places.map((p) => ring(p, radius)) : []))
        feed(map, 'pin', collection(places.map((p) => dot(p))))
    }, [map, places, radius])

    useEffect(() => {
        feed(map, 'walk', collection(walk.length > 1 ? [trail(walk)] : []))
    }, [map, walk])

    useEffect(() => {
        feed(map, 'you', collection(you ? [dot(you)] : []))
    }, [map, you])

    useEffect(() => {
        if (!map) return
        for (const id of ['path-case', 'path-line']) map.setPaintProperty(id, 'line-opacity', fade(focus))
        map.setPaintProperty('path-arrow', 'text-opacity', fade(focus))
    }, [map, focus])

    const bounds = useMemo(() => {
        const line = shown.flatMap((w) => (w.points.length ? w.points : w.stops.map((st) => st.point)))
        if (line.length) return box([...line, ...places].map(pair))
        if (places.length && radius) return box(places.flatMap((p) => (ring(p, radius).geometry as GeoJSON.Polygon).coordinates[0] as [number, number][]))
        return null
    }, [shown, places, radius])

    useEffect(() => {
        if (!map || !bounds) return
        const sheet = wide ? 0 : innerHeight * (full ? 0.88 : 0.48)
        map.fitBounds(bounds, { padding: { top: 88, right: 40, bottom: 40 + sheet, left: wide ? 456 : 32 }, duration: 500, maxZoom: 16 })
    }, [map, bounds, wide, full])

    return <div ref={host} className={s.map} />
}
