<p align="center"><img src="public/images/logo-igb.png" alt="Instituto Gomes Basquete" width="112"></p>

# Instituto Gomes Basquete

O Instituto oferece basquete gratuito e atividades comunitárias para crianças e adolescentes. O site reúne a história do projeto, as atividades, os depoimentos e os canais de contato.

## Onde editar

| Conteúdo | Páginas |
| --- | --- |
| Instituto | [Quem somos](src/app/quem-somos/page.tsx) · [Histórico](src/app/historico/page.tsx) |
| Comunidade | [Atividades](src/app/atividades/page.tsx) · [Depoimentos](src/app/depoimentos/page.tsx) |
| Participação | [Parceiros](src/app/parceiros/page.tsx) · [Contato](src/app/contato/page.tsx) |

## Desenvolvimento

O site usa Next.js com App Router, TypeScript, Tailwind CSS, shadcn/ui, Lucide e Framer Motion.

```bash
npm ci
npm run dev
```

Abra [localhost:3000](http://localhost:3000). Antes de publicar, execute `npm run lint` e `npm run build`.

## Imagens

As imagens finais usadas pelo site ficam em `public/images`:

- `logo-igb.png`
- `site/clinica-dante-*.jpeg`
- `site/all-star-*.jpeg`
- `site/nba-75-*.jpeg`

Os lotes originais de WhatsApp foram preservados em `assets/source/all-star-game-igb` e `assets/source/clinica-dante-de-rose`; a pasta `public/images/site` contém apenas a seleção curada usada pelo layout.
