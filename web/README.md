<p align="center"><img src="src/ui/assets/icon.png" width="96" alt="passa lá?"></p>

<h1 align="center">passa lá? · landing</h1>

<p align="center">Landing page do <a href="https://github.com/passa-la/app">passa lá?</a>, o app Android que mostra quais ônibus passam perto de onde você vai no Grande Recife, onde pegar e os próximos horários. A página tem um objetivo: levar quem pega ônibus a baixar o APK.</p>

<p align="center"><a href="https://github.com/passa-la/landing/actions/workflows/ci.yml"><img src="https://github.com/passa-la/landing/actions/workflows/ci.yml/badge.svg" alt="CI"></a></p>

## O que tem

![Topo da landing](docs/images/hero.png)

- Hero com o balão "Será que o ___ passa lá?" girando entre linhas reais, o celular com a prévia do app e uma estradinha com ônibus indo e voltando entre abrigos.
- Um dia com o passa lá?: linha do tempo de 06:40 a 23:40, cada hora com uma mini tela do app (rotina, caminho a pé, próximos ônibus, busca de lugar, De → Para, sem internet).
- Por que existe, onde funciona (mapa feito com as paradas reais e pedido de cidade pelo Instagram), como instalar e dúvidas.
- Com `prefers-reduced-motion`, nada se mexe. Sem JavaScript, todo o conteúdo aparece.

## Desenvolvimento

Precisa de Node 26 e pnpm.

```sh
pnpm install
pnpm dev
```

| Tarefa | O que faz |
| --- | --- |
| `pnpm dev` | servidor local em `http://localhost:3000` |
| `pnpm check` | tipos e lint |
| `pnpm test` | testes de `src/core` com o runner do Node |
| `pnpm build` | build de produção |

- `src/core/`: os fatos do passa lá? (links, linhas, cidades) e as regras sem React, como a mensagem do pedido de cidade.
- `src/ui/`: uma seção por arquivo (`hero.tsx`, `day.tsx`, `where.tsx`...), as partes de cada uma na pasta de mesmo nome e os componentes base (`button`, `icon`, `bus`, `section`, `reveal`) na raiz. Cada componente tem o seu CSS Module e usa só os tokens de `src/app/tokens.css`.
- `vendor/lucide/`: os ícones. As decisões de stack estão no [ADR](ADR.md).

## License

[MIT](LICENSE). Os ícones em `vendor/lucide/` são do [Lucide](https://lucide.dev), ISC.
