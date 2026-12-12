# Entity template: how to add a new admin-only resource

The `/users` slice is the reference implementation for every future entity in this project.
It covers the whole path: model, validation, controller, router, tests, client service and
staff page. Copy the shape, not the code: each new entity has its own rules.

This guide uses a hypothetical `RoomType` resource mounted at `/room-types` in
`services/hotel-api-service`. The same pattern applies to bookings, guests or invoices.

## 1. Model first

Create `src/models/RoomType.js`:

- Give every field an explicit type, `required` flag and `trim` where it applies.
- Add a uniqueness constraint where the business needs one (for example `slug`).
- Use `timestamps: true` so the shared list envelope can sort by `createdAt`.
- Never store secrets in a model without a hashing step (see `models/User.js`).
- Export a small `toJSON`/mapping helper so controllers never return internal fields.

```js
const roomTypeSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    pricePerNight: { type: Number, required: true, min: 0 },
  },
  { timestamps: true },
);
```

## 2. Validation helpers

Put reusable checks in `src/utils/validators.js`, not in the router. Every validator should:

- accept untrusted input and return a normalised value or throw `HttpError(400, ...)`;
- reject wrong types before querying the database;
- trim strings and cap their length;
- be unit tested on its own (see `tests/unit/validators.test.js`).

Follow the existing error envelope:

```json
{ "error": { "code": "VALIDATION_ERROR", "message": "Validation failed: ..." } }
```

## 3. Controller

Keep HTTP concerns in `src/controllers/`. A controller should:

1. read only the fields it accepts (ignore unknown fields);
2. validate and normalise;
3. call the model;
4. return the smallest useful body (`201` with the new resource, `204` for delete);
5. pass unexpected errors to `next(error)` so `errorHandler.js` shapes them.

Use the shared helpers:

- `src/utils/objectId.js` for path ids (malformed ids are `400`, unknown ids are `404`);
- `src/utils/pagination.js` for `page`/`limit` parsing and the list envelope;
- `src/utils/httpError.js` for expected failures.

List responses use exactly this envelope:

```json
{ "data": [], "page": 1, "limit": 20, "total": 0, "totalPages": 0 }
```

Sort newest first and make the order stable with a second key:
`{ createdAt: -1, _id: -1 }`. `totalPages` is `0` when `total` is `0`.

### Safety rules

Destructive rules belong on the server, even when the client hides the button. Put each rule
in the controller in a deliberate order and give it a stable code:

- self-targeting checks (`CANNOT_DELETE_SELF`) before aggregate checks;
- aggregate checks (`LAST_ADMIN`) after the resource has been loaded;
- return `409` for conflicts, not `400`;
- document any non-atomic check as a known limitation.

## 4. Router and auth

Create `src/routes/roomTypeRoutes.js`:

```js
router.use(authenticate, authorize(ROLES.ADMIN));
router.get('/', listRoomTypes);
router.post('/', createRoomType);
router.get('/:id', getRoomType);
router.put('/:id', updateRoomType);
router.delete('/:id', deleteRoomType);
```

Mount it in `src/app.js` after the shared middleware:

```js
app.use('/room-types', roomTypeRoutes);
```

Rules of thumb:

- router-level `authenticate, authorize(...)` so no route can accidentally skip auth;
- order routes so a static path (`/summary`) is declared before `/:id`;
- reuse an existing controller function when the endpoint is genuinely identical
  (`POST /users` reuses `createStaff`).

## 5. Tests before code

Write the failing integration test first, run it, then implement until it is green. The
`/users` suite is the template:

- one describe block per endpoint;
- the happy path, validation failures, auth failures and every safety rule;
- a helper that signs in an admin and creates a receptionist once per suite;
- deterministic assertions on status, body shape and database side effects.

```bash
npm test -- --runInBand
```

Coverage for the new controller should stay at 100% statements where practical.

## 6. Client: service module

Create `client/src/services/roomTypesApi.js`. It must:

- import `request` from `apiClient.js` and pass the token;
- keep URLs and query-string building in one place;
- expose named functions (`listRoomTypes`, `createRoomType`, ...), not a generic wrapper;
- let `apiClient` turn `{ error: { message } }` into an `Error` with that message.

## 7. Client: page

Create `client/src/pages/staff/RoomTypesPage.jsx` from `UsersPage.jsx`. Keep the shared pieces:

- `Card` + `.table` for the list, `Skeleton` for loading, `EmptyState` for no rows;
- debounced search with `useDebouncedValue`, page reset on filter change;
- `Modal` + `validateXForm` for create/edit, with server errors shown as toasts;
- `ConfirmDialog`/`Modal` before delete, with the button disabled for forbidden rows;
- `useDocumentTitle` and a single `<h1>`.

Do not duplicate table CSS: the shared `.table` rules live in `client/src/index.css`.

## 8. Client: route

Add the route to `client/src/App.jsx` under the staff layout and wrap it in the role guard:

```jsx
<Route
  path="room-types"
  element={
    <ProtectedRoute roles={[ROLES.ADMIN]}>
      <RoomTypesPage />
    </ProtectedRoute>
  }
/>
```

Add the link to `StaffLayout` with `adminOnly: true` so receptionists never see it.

## 9. Documentation and CI

- Add an endpoint table and PowerShell examples to `README.md`.
- Mention any new environment variable in `.env.example`.
- The CI workflow already runs `lint` and `test` for every service and the client; update the
  matrix only if you add a new workspace.
- Add a `TODO(Day N)` comment where the next phase will replace sample data.

## 10. Checklist

- [ ] Model with timestamps and no secret leakage
- [ ] Validators with unit tests
- [ ] Controller with stable error codes and safety rules
- [ ] Router-level authentication and authorisation
- [ ] Integration tests written first and passing
- [ ] Client service, page, route and navigation entry
- [ ] Loading, empty, error and forbidden states covered in the UI
- [ ] README and `.env.example` updated
- [ ] `npm run lint`, `npm test` and `npm run build` pass
