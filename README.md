# Contacts Management Dashboard

Angular 20 single-page application for customer service representatives to browse and view contact details.

## Quick start

```bash
npm install
npm start
```

Open [http://localhost:4200/contacts](http://localhost:4200/contacts).

## API (mockapi.io)

- `GET /contacts`
- `GET /contacts/{id}`
- `GET /email_addresses`

Configure `apiBaseUrl` in `src/environments/environment.development.ts`:

```typescript
export const environment = {
  production: false,
  apiBaseUrl: 'https://6a2ef559c9776ca6c0c52588.mockapi.io/api/v1',
};
```

## Architecture

```
src/app/
├── core/
│   ├── models/    # Contact & EmailAddress interfaces
│   └── services/  # ContactService (HttpClient + RxJS)
├── features/contacts/
└── shared/
```
