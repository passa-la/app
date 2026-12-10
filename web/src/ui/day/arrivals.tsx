import { Bell } from '../bell.tsx'
import { Card, Head, Row, Rows } from './card.tsx'

export function Arrivals() {
    return (
        <Card>
            <Head code="2040">CDU / Boa Viagem / Caxangá</Head>
            <Rows>
                <Row time="07:02" note="→ chega 07:48" left="em 2 min">
                    <Bell on minutes={5} />
                </Row>
                <Row time="07:17" note="→ chega 08:03" left="em 17 min">
                    <Bell />
                </Row>
                <Row time="07:32" note="→ chega 08:18" left="em 32 min">
                    <Bell />
                </Row>
            </Rows>
        </Card>
    )
}
