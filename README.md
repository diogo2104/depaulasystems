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

## Fluxo de contato e portfólio

O formulário prepara um e-mail no aplicativo do visitante; não possui backend de envio e não confirma entrega. Os projetos públicos são vinculados aos repositórios de origem. As fotos ilustrativas não são capturas de tela dos sistemas. Não foram alterados os canais de e-mail e redes sociais existentes; confirme os contatos e o horário divulgado antes de publicar.

## Checklist de publicação

- Executar `npm ci` e `npm run build`.
- Conferir navegação por teclado, menu móvel, foco e links em navegadores reais.
- Testar abertura do e-mail e verificar os canais oficiais.
- Revisar imagens de terceiros, privacidade e texto institucional.

Alterações da revisão ficam em branch separada até validação; nenhuma publicação automática é configurada.
