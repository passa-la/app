import type { Metadata, Viewport } from 'next'
import { Archivo } from 'next/font/google'
import icon from '@/ui/assets/icon.png'
import './tokens.css'
import './globals.css'

const archivo = Archivo({ subsets: ['latin'], variable: '--font-archivo' })

const title = 'passa lá? · horários de ônibus do Grande Recife no seu Android'
const description =
    'Veja qual ônibus passa perto de onde você vai, onde pegar e os próximos horários das linhas do Grande Recife. Grátis, sem anúncio e com os horários funcionando sem internet.'

export const metadata: Metadata = {
    title,
    description,
    icons: { icon: icon.src, apple: icon.src },
    openGraph: { title, description, locale: 'pt_BR', type: 'website', siteName: 'passa lá?' },
}

export const viewport: Viewport = {
    themeColor: '#f6f3ea',
}

export default function Layout({ children }: LayoutProps<'/'>) {
    return (
        <html lang="pt-BR" className={archivo.variable}>
            <body>{children}</body>
        </html>
    )
}
