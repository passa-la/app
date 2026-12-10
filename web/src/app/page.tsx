import { Cta } from '@/ui/cta.tsx'
import { Day } from '@/ui/day.tsx'
import { Faq } from '@/ui/faq.tsx'
import { Footer } from '@/ui/footer.tsx'
import { Header } from '@/ui/header.tsx'
import { Hero } from '@/ui/hero.tsx'
import { Install } from '@/ui/install.tsx'
import { Where } from '@/ui/where.tsx'
import { Why } from '@/ui/why.tsx'

export default function Page() {
    return (
        <>
            <Header />
            <main>
                <Hero />
                <Day />
                <Why />
                <Where />
                <Install />
                <Faq />
                <Cta />
            </main>
            <Footer />
        </>
    )
}
