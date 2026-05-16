# Test Case Documentation

## Compliance Summary

| Area | Requirement | Status | Notes |
|---|---|---:|---|
| API | Minimum 10 test cases | Done | 15 tests implemented |
| UI | Minimum 10 test cases | Done | 15 tests implemented |
| TypeScript | Required | Done | Project configured in TypeScript |
| Playwright | Required | Done | Playwright test runner used |
| Page Objects / Application Actions | Required | Done | Page objects created for UI |
| Local run instructions | Required | Done | Documented in README |
| README strategy / rationale | Required | Done | Included |
| AI usage documentation | Required | Done | Included |
| Playwright MCP documentation | Required | Done | Included as example config |
| GitHub Actions | Stretch goal | Done | Workflow added |
| Docker | Stretch goal | Done | Dockerfile added |
| Video walkthrough | Deliverable | Not in repo | Needs to be recorded separately |
| Private repo / collaborator access | Deliverable | Not in repo | Needs GitHub submission step |

## Quick Table

| ID | Area | Scenario | Expected Result |
|---|---|---|---|
| API-01 | API | `POST /auth` with valid credentials | `200` and token returned |
| API-02 | API | `POST /auth` with invalid credentials | `200` and `Bad credentials` |
| API-03 | API | `GET /ping` healthcheck | `201 Created` |
| API-04 | API | `GET /booking` list bookings | `200` and non-empty list |
| API-05 | API | `GET /booking?firstname=...&lastname=...` filter bookings | `200` and filtered list |
| API-06 | API | `POST /booking` create booking | `200` and booking payload returned |
| API-07 | API | `GET /booking/:id` existing booking | `200` and booking contract valid |
| API-08 | API | `GET /booking/:id` missing booking | `404 Not Found` |
| API-09 | API | `GET /booking/:id` malformed id | `404 Not Found` |
| API-10 | API | `PUT /booking/:id` with auth | `200` and updated payload |
| API-11 | API | `PUT /booking/:id` without auth | `403 Forbidden` |
| API-12 | API | `PATCH /booking/:id` with auth | `200` and partial update applied |
| API-13 | API | `DELETE /booking/:id` with auth | `201` and record removed |
| API-14 | API | `DELETE /booking/:id` without auth | `403 Forbidden` |
| API-15 | API | `POST /booking` with invalid field types | `500 Internal Server Error` |
| UI-01 | UI | Home page loads | Hero and rooms visible |
| UI-02 | UI | Room cards render | At least 3 room cards visible |
| UI-03 | UI | Booking actions exist | Book now links point to reservation pages |
| UI-04 | UI | Navigate to contact section | Contact form visible |
| UI-05 | UI | Booking widget defaults | Check-in and check-out are prefilled |
| UI-06 | UI | Booking widget visual stability | Snapshot matches baseline |
| UI-07 | UI | Contact form empty submission | Validation errors shown |
| UI-08 | UI | Contact form valid submission | Success message shown |
| UI-09 | UI | Contact form invalid email | Email validation message shown |
| UI-10 | UI | Contact name keyboard input | Typing works as expected |
| UI-11 | UI | Reservation page loads | Room details visible |
| UI-12 | UI | Reservation price summary | Total amount displayed |
| UI-13 | UI | Similar rooms links | Two related room links visible |
| UI-14 | UI | Home to reservation navigation | URL changes to reservation page |
| UI-15 | UI | Malformed reservation path | Browser error page shown |

## Complete Table

| ID | Type | Test Name | Scenario | Input / Action | Expected Result | Evidence |
|---|---|---|---|---|---|---|
| API-01 | API | creates a token with valid credentials | Happy path auth | `POST /auth` with `admin` / `password123` | `200` and token string | Response JSON |
| API-02 | API | rejects invalid credentials | Negative auth | `POST /auth` with wrong password | `200` and `{ reason: "Bad credentials" }` | Response body |
| API-03 | API | healthcheck endpoint responds with 201 Created | Service health | `GET /ping` | `201` and `Created` | Status + body |
| API-04 | API | lists bookings as booking ids | Booking list | `GET /booking` | `200` and list of booking IDs | Response JSON |
| API-05 | API | filters bookings by firstname and lastname | Search/filter | `GET /booking?firstname=Jim&lastname=Brown` | `200` and filtered results | Response JSON |
| API-06 | API | creates a booking | Booking creation | `POST /booking` with valid payload | `200`, `bookingid`, booking contract | Response JSON |
| API-07 | API | retrieves a booking by id | Booking read | `GET /booking/1` | `200` and booking data | Response JSON |
| API-08 | API | rejects a missing booking id with 404 | Negative lookup | `GET /booking/999999` | `404 Not Found` | Status code |
| API-09 | API | rejects a malformed booking id with 404 | Negative lookup | `GET /booking/abc` | `404 Not Found` and body contains `Not Found` | Status + body |
| API-10 | API | updates a booking with auth | Full update | `PUT /booking/:id` with token | `200` and updated payload | Response JSON |
| API-11 | API | rejects update without auth token | Negative update | `PUT /booking/:id` without token | `403 Forbidden` | Status code |
| API-12 | API | patches a booking with auth | Partial update | `PATCH /booking/:id` with token | `200` and partial update applied | Response JSON |
| API-13 | API | deletes a booking with auth and confirms the booking is gone | Delete flow | `DELETE /booking/:id` with token | `201` and subsequent `GET` returns `404` | Status + verification read |
| API-14 | API | rejects delete without auth token | Negative delete | `DELETE /booking/:id` without token | `403 Forbidden` | Status code |
| API-15 | API | returns 500 for invalid booking payload types | Negative payload validation | `POST /booking` with wrong types | `500 Internal Server Error` | Status + body |
| UI-01 | UI | loads the hero and rooms section | Landing page load | Open `/` | Hero and rooms section visible | Screenshot / UI state |
| UI-02 | UI | renders room cards | Content render | Open `/` | Room cards present | Screenshot / DOM assertion |
| UI-03 | UI | displays booking actions for each room | Booking entry points | Inspect room cards | `Book now` links target reservation pages | DOM assertion |
| UI-04 | UI | navigates to the contact section | Navigation | Click `Contact` in navbar | Contact heading/form visible | Screenshot / UI state |
| UI-05 | UI | shows the booking widget with default dates | Default state | Open `/` and inspect booking widget | Check-in / check-out inputs prefilled | DOM assertion |
| UI-06 | UI | has a visually stable hero section | Visual regression | Capture booking widget screenshot | Snapshot matches baseline within tolerance | Screenshot diff |
| UI-07 | UI | shows validation when submitting the form empty | Negative form validation | Click `Submit` with empty form | Required-field validation messages shown | Screenshot / text |
| UI-08 | UI | accepts a valid contact submission | Success flow | Fill valid contact data and submit | Success confirmation text appears | Screenshot / text |
| UI-09 | UI | rejects invalid email addresses | Negative validation | Fill invalid email and submit | Email validation message shown | Screenshot / text |
| UI-10 | UI | supports keyboard entry on the contact name field | Interaction | Type into name field | Input value updates correctly | Field value assertion |
| UI-11 | UI | loads the selected room details | Reservation page load | Open `/reservation/1?...` | Room title, booking title, and price summary visible | Screenshot / DOM assertion |
| UI-12 | UI | shows a usable price summary | Booking pricing | Open reservation page | Total price visible | Text assertion |
| UI-13 | UI | shows similar room links | Cross-sell content | Open reservation page | Two similar-room links visible | DOM assertion |
| UI-14 | UI | navigates from the home page to a reservation page | End-to-end navigation | Click `Book now` on home page | URL changes to `/reservation/1?...` | URL assertion |
| UI-15 | UI | shows the browser error page for a malformed room parameter | Negative route handling | Open `/reservation/abc?...` | Browser error page visible | Error page text / buttons |

## Recommended Visual Evidence

- `playwright-report/` for execution summary
- `test-results/` for traces, screenshots, and videos on failures
- One screenshot per critical UI journey:
  - home page
  - contact success
  - contact validation
  - reservation page
- One API request/response example per endpoint family

## Residual Risks

- The demo applications are public and can change without notice.
- API tests interact with live demo data, so environment instability can affect repeatability.
- Some negative cases reflect the actual behavior of the service, even when that behavior is not ideal from a product-quality perspective.
- Visual assertions are intentionally narrow to avoid brittle failures caused by small layout changes.
