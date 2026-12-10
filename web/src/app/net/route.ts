import { pull } from '@/infra/release.ts'

export async function GET() {
    return new Response(await pull(), { headers: { 'content-type': 'application/gzip' } })
}
