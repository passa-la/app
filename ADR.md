# ADR

## ADR-001: Next.js com CSS Modules, sem Tailwind

### Contexto

O briefing da landing previa Astro e Tailwind; a implementação foi pedida em Next.js. O design (v3) chega como tokens CSS e componentes que pintam a si mesmos, com animações próprias: keyframes, `color-mix`, SVG com `animateMotion`.

### Decisão

Next.js 16 com App Router e CSS Modules, que o framework já traz. Os tokens do design viram variáveis CSS em `src/app/tokens.css`, e cada componente de `src/ui/` tem o seu módulo usando só esses tokens. Nenhuma dependência além das do `create-next-app` sem Tailwind.

### Consequências

O CSS do design foi portado quase sem mudança. O Lightning CSS escopa nomes de animação dentro dos módulos, então a animação compartilhada `rise` mora em `src/app/globals.css` e os módulos a chamam pelo token `--rise`.

## ADR-002: Ícones do Lucide em vendor/

### Contexto

O design usa 19 ícones do Lucide em SVG. Usar `lucide-react` seria uma dependência nova.

### Decisão

Os SVGs ficam como vieram em `vendor/lucide/`, com a licença ISC original. `src/ui/icon.tsx` desenha cada um com `mask-image` na cor do texto, então o ícone segue `currentColor` como o SVG inline do design.

### Consequências

Só os ícones usados entram no projeto, sem dependência nova. Ícone novo: copiar o SVG do [Lucide](https://lucide.dev) pra `vendor/lucide/` e registrar em `icon.tsx`. Se o conjunto crescer, trocar por `lucide-react`.
