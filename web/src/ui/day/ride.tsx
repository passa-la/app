import { Icon } from '../icon.tsx'
import { Card, Found, type Item, List } from './card.tsx'
import s from './ride.module.css'

const items: Item[] = [
    { code: '330', name: 'Casa Amarela / CDU (Av. Caxangá)', note: 'desce a 160 m' },
    { code: '522', name: 'Dois Irmãos (Rui Barbosa e Príncipe)', note: 'desce a 230 m' },
]

export function Ride() {
    return (
        <Card className={s.ride}>
            <div className={s.ends}>
                <div>
                    <small>De</small>
                    <b>UFPE</b>
                </div>
                <span className={s.swap}>
                    <Icon name="swap" />
                </span>
                <div>
                    <small>Para</small>
                    <b>Parque da Jaqueira</b>
                </div>
            </div>
            <Found count="2 linhas">levam direto</Found>
            <List items={items} />
        </Card>
    )
}
