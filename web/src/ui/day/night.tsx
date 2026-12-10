import { Icon } from '../icon.tsx'
import { Card, Foot, Head, Row, Rows } from './card.tsx'
import s from './night.module.css'

export function Night() {
    return (
        <Card tone="night">
            <div className={s.offline}>
                <Icon name="offline" className={s.glyph} />
                Sem conexão
            </div>
            <Head code="038">Residencial Boa Viagem (Bacurau)</Head>
            <Rows>
                <Row time="00:15" note="próximo" left="em 35 min" />
                <Row time="01:15" left="em 1 h 35" />
            </Rows>
            <Foot icon="shield">Guardado no celular. As linhas se atualizam sozinhas quando tem internet.</Foot>
        </Card>
    )
}
