# mastertest

MasterTest (`mastertest.in`) mock test platform workspace separated into `frontend/`, `backend/`, and `docs/`.

## Workspace Structure

- `frontend/` — React 19 + Vite + Tailwind CSS application featuring Home (`/`), Login (`/login`), and Sign Up (`/signup`) backed by centralized `src/data/` modules and `src/services/` API clients.
- `backend/` — Reserved directory for the REST API server (port `5000`).
- `docs/` — Verified site content audit (`mastertest-content-audit.md`), visual design spec (`testranking-design-spec.md`), and backend REST API contract (`api-contract.md`).

## Running the Frontend Locally

```powershell
cd frontend
npm.cmd install
npm.cmd run dev
```

Build for production:

```powershell
cd frontend
npm.cmd run build
```
