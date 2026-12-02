# E2E Test Suite — Playwright + TypeScript

![Playwright](https://img.shields.io/badge/Playwright-1.55-2EAD33?logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![GitHub Actions](https://github.com/enzonagashima/E2E-test-suite/actions/workflows/playwright.yml/badge.svg)

Suíte de testes automatizados de **API e interface** contra duas aplicações públicas de demonstração:

- **API:** [Restful Booker](https://restful-booker.herokuapp.com), 15 testes
- **UI:** [Automation in Testing](https://automationintesting.online), 15 testes

## Destaques

- **Page Object Model** nos fluxos de UI, para manter seletores num só lugar
- **Testes de API com checagem de contrato** (status, corpo e tipos) e ciclos completos de criar → ler → atualizar → apagar
- **Casos negativos**: autenticação inválida, IDs inexistentes, payload com tipos errados, formulário vazio
- **Regressão visual** em uma área estável (widget de reserva)
- **CI com GitHub Actions** e execução em **Docker** com a imagem oficial do Playwright

A lista completa dos 30 casos está em [`docs/test-cases.md`](./docs/test-cases.md).

## Como rodar

Pré-requisitos: Node.js 22+ e npm 10+.

```bash
git clone https://github.com/enzonagashima/E2E-test-suite.git
cd E2E-test-suite
npm install
npx playwright install chromium
```

| Comando               | O que faz                        |
| --------------------- | -------------------------------- |
| `npm test`            | Roda tudo                        |
| `npm run test:api`    | Só os testes de API              |
| `npm run test:ui`     | Só os testes de UI               |
| `npm run test:report` | Abre o relatório HTML            |

Com Docker:

```bash
docker build -t e2e-suite .
docker run --rm e2e-suite
```

> **Teste visual:** o screenshot de referência foi gerado no Windows, e a renderização muda entre sistemas operacionais. Em outros sistemas o teste visual é pulado. Para criar uma referência própria, rode `npx playwright test tests/ui/home.spec.ts --update-snapshots`.

## Estrutura

```text
src/
├── api/
│   ├── assertions.ts      # Asserções reutilizáveis de contrato
│   ├── booking-data.ts    # Fixtures e builders de reserva
│   └── types.ts           # Tipos das respostas
└── ui/pages/
    ├── home.page.ts       # Page Object da home
    └── reservation.page.ts
tests/
├── api/                   # auth e booking
└── ui/                    # home, contato e reserva
docs/test-cases.md         # Matriz de casos de teste
.github/workflows/         # Pipeline de CI
```

## Estratégia

### API

Foco nos endpoints de maior valor: health check (`/ping`), listagem e filtro, consulta por ID, criação, autenticação, e atualização/remoção com `PUT`, `PATCH` e `DELETE`. Cada fluxo combina caminho feliz, casos negativos e verificação de ida e volta nos dados criados.

### UI

Cobre a jornada principal do cliente: carregamento da home, cards e ações dos quartos, valores padrão do widget de reserva, navegação até o contato, validação e sucesso do formulário, e detalhes da página de reserva.

### Decisões

- Os testes rodam contra as aplicações reais, sem mocks, para validar o comportamento de verdade.
- As checagens de contrato da API são explícitas e leves, sem biblioteca de schema.
- A regressão visual cobre só uma área estável, para não gerar falsos positivos.

## Uso de IA no desenvolvimento

O projeto foi feito com IA como copiloto (OpenAI Codex) e validação no navegador real com Playwright.

**Onde ajudou:** inspecionar o DOM e achar seletores estáveis, sugerir casos negativos de API, montar o esqueleto dos Page Objects e revisar asserções que falhavam.

**O que a IA errou e eu corrigi:**

- Supôs que `GET /booking/:id` sempre retorna `additionalneeds`; a API real omite o campo, então relaxei a asserção.
- Supôs `403` para credenciais inválidas; a API retorna `200` com `{ reason: "Bad credentials" }`.
- Usou um seletor genérico para o link `Contact`, mas a página tem dois; restringi à navbar.

**Aprendizado:** validação no navegador real é indispensável mesmo em apps simples. O ciclo mais rápido para testes confiáveis é inspecionar → implementar → rodar → refinar.

## Limitações conhecidas

- As aplicações são demos públicas e podem mudar ou ficar fora do ar.
- Os testes de API criam e apagam reservas reais na demo, sem isolamento de dados.

## Próximos passos

- Isolar melhor os dados dos testes de API
- Validação de schema mais forte (ex.: Zod) se o contrato estabilizar
- Segundo ponto de regressão visual

## Playwright MCP

[`playwright-mcp.example.json`](./playwright-mcp.example.json) traz uma configuração de exemplo para usar o Playwright MCP na IDE.

---

Feito por [Enzo Hideki](https://github.com/enzonagashima).
