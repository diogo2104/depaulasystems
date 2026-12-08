# De Paula Systems — Site institucional

Site institucional da De Paula Systems, empresa dedicada ao desenvolvimento de software e soluções digitais para negócios.

## Objetivo
Apresentar a empresa, serviços, portfólio e canais de contato por meio de uma interface web responsiva.

## Tecnologias
React, TypeScript, Vite e componentes de interface baseados em Radix UI.

## Desenvolvimento
```sh
npm ci
npm run dev
```

Abra o endereço exibido no terminal. Para gerar os arquivos de publicação:

```sh
npm run build
```

## Estrutura
- `src/app/App.tsx`: composição da aplicação.
- `src/app/components/`: cabeçalho, apresentação, serviços, portfólio, contato e componentes reutilizáveis.
- `img/`: recursos visuais.
- `ATTRIBUTIONS.md`: atribuições de terceiros.

## Publicação e segurança
O frontend não deve conter credenciais privadas: variáveis expostas ao navegador, inclusive `VITE_*`, são públicas. Valide formulários, links, acessibilidade e build antes de publicar.

**Desenvolvimento:** De Paula Systems / Diogo Alessandro de Paula.
