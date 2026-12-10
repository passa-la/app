import type { Metadata } from 'next'
import { Find } from '@/ui/find.tsx'

export const metadata: Metadata = {
    title: 'Buscar ônibus · passa lá?',
    description: 'Qual ônibus passa perto de onde você vai no Grande Recife, onde pegar e os próximos horários, direto no navegador.',
}

export default function Page() {
    return <Find />
}
