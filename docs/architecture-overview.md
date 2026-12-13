# Arquitetura e escopo técnico

## Organização do código

src/app/App.tsx: composição; components/Header, Hero, Services, Portfolio e Contact: seções; src/styles: estilos.

## Fluxo de execução

```text
Navegador --> React/Vite --> seções institucionais
```

## Estado da implementação

Site estático, formulário atual sem backend de envio. PR #5 propõe mailto, acessibilidade e links verificáveis. Imagens ilustrativas não são screenshots.

A descrição considera a branch principal e identifica separadamente propostas em revisão. Um pull request não comprova que uma alteração foi integrada ou testada.

## Validação para entrega

npm ci; npm run build; validar links, navegação, formulário e canais de contato antes do deploy. Variáveis VITE_* são públicas.

## Decisões de manutenção

Preservar compatibilidade e arquivos de usuários, revisar alterações por pull request quando houver impacto funcional e registrar somente resultados de testes efetivamente executados. Não incluir credenciais, dados de clientes ou artefatos de produção no repositório.
