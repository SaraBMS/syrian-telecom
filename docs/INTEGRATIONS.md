# Backend integration

No Syrian Telecom API was supplied with this project. The site is fully wired for one:
set `ST_API_BASE_URL` and every transaction goes live. Nothing else changes.

## Request flow

```
Component (features/<x>/index.tsx)
  → React Query hook (useResultMutation / useQuery)
  → Server Action (app/actions/<domain>.ts)      'use server' · zod re-validation
  → apiFetch (lib/apiFetch.ts)                    base URL, timeout, auth, error mapping
  → fetchWithSession (lib/server/sessionAuth.ts)  Bearer token, refresh once on 401
  → customer API
  ← normalize (features/<x>/normalize.ts | model.ts)  raw JSON → UI types, defensive
  ← Result<T> (lib/result.ts)                     ok | not-found | invalid | unauthorized | not-connected | error
```

The browser never sees the API URL or any token: sessions are `httpOnly` cookies set by this server.

## How it behaves today

- `ST_API_BASE_URL` **unset**: every action returns `{ kind: 'not-connected' }`. The UI says plainly that
  nothing was submitted and points to 199 or a service centre. No success state is ever shown that a
  backend did not return.
- `ST_API_BASE_URL` **set**: `apiFetch` calls `{base}{path}` (15 s timeout, `ST_API_TIMEOUT_MS`) and maps:

| HTTP | Result |
|---|---|
| 2xx + JSON the normaliser accepts | `ok` |
| 2xx but unreadable body | `error` (`unexpected_response`) — a contract break is never shown as success |
| 400 / 422 `{ field?, message? }` or FastAPI `{ detail }` | `invalid` |
| 401 (after one refresh attempt) | `unauthorized` |
| 404 | `not-found` |
| other / network / timeout | `error` (retry + 199) |

- `ST_DEMO_MODE=1` (dev / preview builds only, and only while `ST_API_BASE_URL` is unset): every call is
  answered by `lib/demo/fixtures.ts` with labelled sample data in exactly the contract shapes below.
  Use it to review screens and to run the end-to-end tests. See README › Demo mode.

## Contracts (to confirm with the backend team)

| Server Action | Path | Auth | Request | `ok` response |
|---|---|---|---|---|
| `checkAvailability` | `POST /availability` | none | `{ by:'phone', phone }` or `{ by:'area', governorate, area }` | `{ services:[{ id:'fibernet'\|'adsl', available, tiers? }], alternative?:{ id, note? } }` |
| `inquireBill` | `POST /bills/inquiry` | optional | `{ phone }` | `{ phone, periodLabel, amountSyp, dueDate?, status:'paid'\|'unpaid'\|'partially-paid' }` |
| `checkTarassulPort` | `POST /tarassul/ports` | none | `{ phone }` | `{ exchange, available }` |
| `submitComplaint` | `POST /complaints` | optional | `{ type, service, phone, name, contact, details }` | `{ reference, createdAt }` |
| `trackComplaint` | `POST /complaints/track` | none | `{ reference }` | `{ reference, timeline:[{ status, at, note? }] }` |
| `signIn` | `POST /auth/sign-in` | none | `{ username, password }` | `{ access_token, refresh_token?, expires_in?, display_name? }` |
| (refresh) | `POST /auth/refresh` | — | `{ refresh_token }` | `{ access_token, refresh_token?, expires_in? }` |
| `signOut` | `POST /auth/sign-out` | required | — | `204` |

Phone numbers are sent normalised to ASCII digits (`0111234567`).

**Auth change from the first draft:** the API now returns tokens to *our server* (a BFF), which stores
them as `httpOnly; SameSite=Lax; Secure` cookies (`auth_token`, `refresh_token`). Refresh is
de-duplicated (one call for many parallel 401s); only a 401/403 from `/auth/refresh` signs the user out.

## Adding an endpoint

1. `features/<x>/` — `types.ts`, `schema.ts` (zod, messages are keys in `lib/validation/messages.ts`),
   `normalize.ts`.
2. `app/actions/<domain>.ts` — `safeParse` → `apiFetch` → `toResult(r, normalize)`.
3. `features/<x>/index.tsx` — `useForm({ resolver: zodResolver(schema) })` + `useResultMutation`
   (writes) or `useQuery` (reads), render every `Result` kind.
4. `app/[lang]/(site)/<path>/page.tsx` — metadata + render the feature; add the path to `lib/routes.ts`.
5. Add its scenarios to `lib/demo/fixtures.ts` and its states to `tests/e2e/services.spec.ts`.
6. Signed-in only? Add the path to `PROTECTED` in `proxy.ts` **and** check `getSessionUser()` in the page.

## Phone number validation

`isValidLandline` (`lib/validation/phone.ts`) accepts a leading `0` followed by 8–9 digits and converts
Arabic-Indic digits first. **Assumption** — confirm the formats the billing system accepts.
