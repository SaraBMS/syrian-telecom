# Backend integration points

No Syrian Telecom API was supplied with this project. Every transaction on the site goes through
[`src/services/integrations.ts`](src/services/integrations.ts) and nowhere else.

## How it behaves today

- `VITE_ST_API_BASE` **unset** (default): every call returns `{ kind: 'not-connected' }`. The UI says
  plainly that nothing was submitted and points the customer to 199 or a service centre.
  Nothing on the site shows a success state it did not receive from a backend.
- `VITE_ST_API_BASE` **set** (see `.env.example`): calls `POST {base}{path}` with a JSON body and
  `credentials: 'include'`, mapping HTTP status to UI states:

| HTTP | UI state |
|---|---|
| 2xx + JSON | `ok` |
| 400 / 422 `{ field?, message? }` | `invalid` (message shown) |
| 404 | `not-found` |
| other / network | `error` (retry + 199) |

## Proposed contracts (to confirm with the backend team)

| Function | Path | Request | `ok` response |
|---|---|---|---|
| `checkAvailability` | `/availability` | `{ by:'phone', phone }` or `{ by:'area', governorate, area }` | `{ services:[{ id:'fibernet'\|'adsl', available, tiers?:['lite'\|'vip'\|'vip-plus'\|'premium'] }], alternative?:{ id, note? } }` |
| `inquireBill` | `/bills/inquiry` | `{ phone }` | `{ phone, periodLabel, amountSyp, dueDate?, status:'paid'\|'unpaid'\|'partially-paid' }` |
| `checkTarassulPort` | `/tarassul/ports` | `{ phone }` | `{ exchange, available }` |
| `submitComplaint` | `/complaints` | `{ type:'complaint'\|'fault', service, phone, name, contact, details }` | `{ reference, createdAt }` |
| `trackComplaint` | `/complaints/track` | `{ reference }` | `{ reference, timeline:[{ status, at, note? }] }` |
| `signIn` | `/auth/sign-in` | `{ username, password }` | `{ displayName }` (session via HttpOnly cookie) |

The current site already sets `Secure; HttpOnly; SameSite=Strict` cookies, so session handling
should stay server-side. The CSP must allow `connect-src` to the API origin.

## Phone number validation

`isValidLandline` accepts a leading `0` followed by 8–9 digits (e.g. `011 1234567`) and converts
Arabic-Indic digits (٠–٩) to ASCII first. **This is an assumption**: confirm the exact Syrian
landline formats the billing system accepts.
