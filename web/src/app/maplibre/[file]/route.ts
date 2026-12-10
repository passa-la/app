import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { cacheLife } from 'next/cache'

const files = ['maplibre-gl-worker.mjs', 'maplibre-gl-shared.mjs']

export const generateStaticParams = () => files.map((file) => ({ file }))

async function read(file: string) {
    'use cache'
    cacheLife('max')
    return readFile(join(process.cwd(), 'node_modules/maplibre-gl/dist', file), 'utf8')
}

export async function GET(_: Request, { params }: RouteContext<'/maplibre/[file]'>) {
    const { file } = await params
    if (!files.includes(file)) return new Response(null, { status: 404 })
    return new Response(await read(file), { headers: { 'content-type': 'text/javascript; charset=utf-8' } })
}
