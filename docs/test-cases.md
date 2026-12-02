# Casos de teste

30 casos automatizados: 15 de API ([Restful Booker](https://restful-booker.herokuapp.com)) e 15 de UI ([Automation in Testing](https://automationintesting.online)). O nome do teste é o mesmo usado no código, para facilitar a busca.

## API

| ID | Teste | Entrada / ação | Resultado esperado |
|---|---|---|---|
| API-01 | creates a token with valid credentials | `POST /auth` com `admin` / `password123` | `200` e token retornado |
| API-02 | rejects invalid credentials | `POST /auth` com senha errada | `200` e `{ reason: "Bad credentials" }` |
| API-03 | healthcheck endpoint responds with 201 Created | `GET /ping` | `201` e corpo `Created` |
| API-04 | lists bookings as booking ids | `GET /booking` | `200` e lista de IDs |
| API-05 | filters bookings by firstname and lastname | `GET /booking?firstname=Jim&lastname=Brown` | `200` e lista filtrada |
| API-06 | creates a booking | `POST /booking` com payload válido | `200`, `bookingid` e contrato da reserva |
| API-07 | retrieves a booking by id | `GET /booking/1` | `200` e dados da reserva |
| API-08 | rejects a missing booking id with 404 | `GET /booking/999999` | `404 Not Found` |
| API-09 | rejects a malformed booking id with 404 | `GET /booking/abc` | `404` com `Not Found` no corpo |
| API-10 | updates a booking with auth | `PUT /booking/:id` com token | `200` e payload atualizado |
| API-11 | rejects update without auth token | `PUT /booking/:id` sem token | `403 Forbidden` |
| API-12 | patches a booking with auth | `PATCH /booking/:id` com token | `200` e atualização parcial aplicada |
| API-13 | deletes a booking with auth and confirms the booking is gone | `DELETE /booking/:id` com token | `201` e `GET` seguinte retorna `404` |
| API-14 | rejects delete without auth token | `DELETE /booking/:id` sem token | `403 Forbidden` |
| API-15 | returns 500 for invalid booking payload types | `POST /booking` com tipos errados | `500 Internal Server Error` |

## UI

| ID | Teste | Entrada / ação | Resultado esperado |
|---|---|---|---|
| UI-01 | loads the hero and rooms section | Abrir `/` | Hero e seção de quartos visíveis |
| UI-02 | renders room cards | Abrir `/` | Cards de quartos presentes |
| UI-03 | displays booking actions for each room | Inspecionar os cards | Links `Book now` apontam para `/reservation/:id` |
| UI-04 | navigates to the contact section | Clicar em `Contact` na navbar | Título e formulário de contato visíveis |
| UI-05 | shows the booking widget with default dates | Abrir `/` | Check-in e check-out preenchidos |
| UI-06 | has a visually stable hero section | Screenshot do widget de reserva | Igual ao baseline dentro da tolerância (5%) |
| UI-07 | shows validation when submitting the form empty | Enviar formulário vazio | Mensagens de campo obrigatório |
| UI-08 | accepts a valid contact submission | Preencher dados válidos e enviar | Mensagem de sucesso |
| UI-09 | rejects invalid email addresses | Enviar com e-mail inválido | Mensagem de validação de e-mail |
| UI-10 | supports keyboard entry on the contact name field | Digitar no campo nome | Valor do campo atualizado |
| UI-11 | loads the selected room details | Abrir `/reservation/1?...` | Título do quarto, reserva e resumo de preço visíveis |
| UI-12 | shows a usable price summary | Abrir página de reserva | Valor total exibido |
| UI-13 | shows similar room links | Abrir página de reserva | Dois links de quartos semelhantes |
| UI-14 | navigates from the home page to a reservation page | Clicar em `Book now` na home | URL muda para `/reservation/1?...` |
| UI-15 | shows the browser error page for a malformed room parameter | Abrir `/reservation/abc?...` | Página de erro exibida |

## Evidências

- `playwright-report/`: resumo da execução (gerado localmente e como artefato no CI)
- `test-results/`: traces, screenshots e vídeos das falhas

## Riscos conhecidos

- As aplicações são demos públicas e podem mudar sem aviso.
- Os testes de API mexem em dados reais da demo, então instabilidade do ambiente afeta a repetibilidade.
- Alguns casos negativos refletem o comportamento real do serviço, mesmo quando ele não é o ideal (ex.: `500` para payload inválido).
- A asserção visual cobre uma área pequena de propósito, para não quebrar com mudanças de layout.
