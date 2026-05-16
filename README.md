# AI Test Engineer Technical Challenge

Playwright + TypeScript solution for the Voidr take-home challenge.

## What is covered

- `Restful Booker` API with 15 automated checks.
- `Automation in Testing` UI with 15 automated checks.
- Page Object Model for UI flows.
- Request-level API tests with contract-style assertions.
- One visual regression assertion on the booking widget.
- GitHub Actions and Docker support.
- Playwright MCP configuration example for IDE integration.

## Setup

### Prerequisites

- Node.js 22+
- npm 10+

### Install dependencies

```bash
npm install
```

### Install Playwright browsers

```bash
npx playwright install chromium
```

## Run

Run everything:

```bash
npm test
```

Run only API tests:

```bash
npm run test:api
```

Run only UI tests:

```bash
npm run test:ui
```

Open the HTML report:

```bash
npm run test:report
```

## Project Structure

```text
docs/
  test-cases.md
src/
  api/
    assertions.ts
    booking-data.ts
    types.ts
  ui/
    pages/
      home.page.ts
      reservation.page.ts
tests/
  api/
    auth.api.spec.ts
    booking.api.spec.ts
  ui/
    contact.spec.ts
    home.spec.ts
    reservation.spec.ts
.github/workflows/
  playwright.yml
```

See also [`docs/test-cases.md`](./docs/test-cases.md) for a compact compliance summary, a quick table, and the full test matrix.

## Test Strategy

### API

The API suite focuses on the endpoints with the highest business value:

- Health check via `GET /ping`
- Booking listing and filtering via `GET /booking`
- Booking retrieval via `GET /booking/:id`
- Booking creation via `POST /booking`
- Auth token generation via `POST /auth`
- Update and delete flows using `PUT`, `PATCH`, and `DELETE`

The tests intentionally combine:

- happy paths
- negative auth cases
- invalid IDs
- response status checks
- response body/schema checks
- round-trip checks on created bookings

### UI

The UI suite covers the primary customer journey:

- landing page render
- room cards and room actions
- booking widget defaults
- navigation to the contact section
- contact form validation and success state
- reservation page details and similar-room discovery

The suite uses page objects so selectors and flows stay readable and easy to change.

### Trade-offs

- I targeted the public demo apps directly instead of mocking them, because the challenge explicitly asked for real browser/API automation.
- I kept the API contract checks lightweight and explicit rather than introducing a full schema library.
- The visual regression check is limited to one stable booking widget screenshot to avoid brittle snapshots.

## AI Usage

This solution was built with AI as a co-pilot.

### Tools used

- OpenAI Codex in the desktop environment
- Playwright browser automation for live validation

### How AI was used

- To inspect the live DOM and discover stable selectors.
- To propose API and UI edge cases beyond the obvious happy paths.
- To draft the initial page-object structure and test scaffolding.
- To review failing assertions and tighten locators after real browser runs.

### Prompts that were especially useful

- "Inspect the live UI and extract the actual headings, buttons, inputs, and links."
- "Suggest high-value API negative cases for Restful Booker."
- "Find the smallest stable selector for this reservation-page section."

### What AI got wrong and how I fixed it

- I initially assumed `GET /booking/:id` would always return `additionalneeds`; the live API omits that field, so I relaxed the assertion.
- I initially treated invalid auth as a `403`; the real API returns `200` with `{ reason: "Bad credentials" }`, so I updated the expectation.
- I first used a generic contact-nav locator; the page has two `Contact` links, so I scoped the selector to the top navbar.

### What I learned

- Real browser validation is essential even when the app looks simple.
- AI is best used to accelerate exploration and hypothesis generation, not to trust selectors blindly.
- The fastest path to reliable tests is a tight loop of: inspect, implement, run, refine.

## Known Limitations

- The target applications are public demo environments, so availability and content can change outside the scope of this repository.
- API data is not fully isolated, which means create/update/delete tests touch real demo state.
- The visual regression check is intentionally narrow so it protects a stable area without becoming brittle.
- The suite favors maintainability and signal over exhaustive coverage, which is a deliberate trade-off for this challenge.

## What I Would Improve Next

- Add more controlled test data isolation for API flows.
- Expand visual testing to a second stable screen if the environment becomes more deterministic.
- Introduce stronger schema validation for API responses if the service contract becomes stable enough to justify it.
- Split the largest API file into smaller endpoint-focused files if the suite grows further.

## Playwright MCP

I prepared an IDE-friendly Playwright MCP configuration example in [`playwright-mcp.example.json`](./playwright-mcp.example.json).

Example:

```json
{
  "servers": {
    "playwright": {
      "command": "npx",
      "args": ["@playwright/mcp@latest"]
    }
  }
}
```

If your IDE uses a different MCP layout, map the same command/args into that format.

## GitHub Actions

The workflow in [`.github/workflows/playwright.yml`](./.github/workflows/playwright.yml) installs dependencies, installs Chromium, and runs the full suite on push and pull request.

## Docker

The included [`Dockerfile`](./Dockerfile) uses the official Playwright base image so the suite can run consistently in containers.

## Notes

- The API tests create and delete real bookings in the public demo environment.
- The UI suite uses the public demo site and expects the live content shown in the current challenge environment.
- The private repository invitation and 5-minute video walkthrough are submission steps outside the codebase.
