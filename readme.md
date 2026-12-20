# FraudLens

Explainable, deterministic fraud decision and investigation platform — Team Goodfellas, Acentra Build to Care hackathon.

## Run locally (recommended)

Requirements: Python 3.12+, Node 22+, npm. Start two terminals in the project directory.

**Terminal 1 — API with synthetic seed data and persistent local SQLite:**

```bash
python -m pip install -r backend/requirements.txt -r backend/requirements-dev.txt
```

PowerShell:

```powershell
$env:DATABASE_URL="sqlite:///./fraudlens.db"
$env:AUTO_SEED="true"
python -m uvicorn app.main:app --app-dir backend --port 8000
```

macOS/Linux:

```bash
DATABASE_URL=sqlite:///./fraudlens.db AUTO_SEED=true python -m uvicorn app.main:app --app-dir backend --port 8000
```

**Terminal 2 — frontend:**

```bash
npm ci
npm run dev
```

Open http://localhost:5173. API documentation: http://localhost:8000/docs.

For PostgreSQL, set DATABASE_URL to your PostgreSQL connection string (see backend/.env.example). PostgreSQL must be reachable; connection errors are not silently replaced with local data. Notification delivery is mocked unless configured for AWS. Data is synthetic by default. This is a local development/portfolio application, not a production banking deployment: authentication, authorization, rate limiting, production migrations, currency normalization and security review are required before exposure to real transactions.

## Features

- Dashboard: database-derived counts, rolling 24-hour activity, risk distribution and recent events.
- Transaction submission, searchable review queue, risk/status filters, CSV export of returned rows (up to 500).
- Evidence-led investigation: historical rule results, per-rule risk contributions, human review/clear workflow, audit timeline.
- Rule studio: configure, create, edit, toggle, replay draft or saved policies against stored transactions, delete custom policies. Built-in policies can be disabled rather than deleted.
- Scenario simulator: generates new synthetic customers, evaluates the active engine, returns actual scores and records the synthetic transactions. The simulator is not an isolated sandbox; use a development database.
- Searchable audit log with CSV export (latest 500 events).
- Responsive, dark workspace; persistent connection settings; route-level code splitting; explicit offline/demo mode (sample data is temporary, not the real engine).

## Architecture

React / TypeScript / Vite → FastAPI → deterministic rule registry and aggregator → SQLAlchemy → PostgreSQL or explicit local SQLite.
Transactions and review decisions are persisted with audit records. Rule replay is read-only. Scenarios intentionally persist synthetic transactions.

Risk bands from the engine: LOW 0–24, MEDIUM 25–59, HIGH 60–79, CRITICAL 80–100. The sum of triggered rule weights is capped at 100. VEL001 checks velocity, AMT001 checks amount anomalies, GEO001 checks impossible geography, and CONDITION policies support declarative logic.

## Validation

```bash
npm run build
python -m pytest -q
```

The upgraded source was built with TypeScript and Vite and passed 29 backend/engine tests using SQLite, including regression tests for dynamic scenario scoring, dashboard trends, search and rule deletion/audit. Browser smoke test passed for the dashboard, rule create/edit/replay/delete, simulator, investigation, activity log and CSV export; tested on a 1440px desktop and 390px mobile viewport. PostgreSQL and AWS were not tested against live services. 

## Portfolio demonstration

1. Start the seeded application and open the overview.
2. Run a multi-signal scenario; inspect the evidence and score.
3. Open the review queue and record a reviewer decision.
4. Create a condition policy, replay it against historical data, and toggle it.
5. Open the audit log and export the records.

Original repository: https://github.com/JaiAakash21/acentra-Goodfellas (source revision d4d4edff9d18e05914bd80348e05e229e8ddb42c). This archive is an upgraded working copy; the original GitHub repository was not changed.
