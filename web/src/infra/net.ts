import { decode } from '@passa-la/core/data/codec.ts'
import { Net } from '@passa-la/core/data/net.ts'

export const load = async () => {
    const res = await fetch('/net')
    if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`)
    const raw = await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
    return new Net(decode(new Uint8Array(raw)))
}
