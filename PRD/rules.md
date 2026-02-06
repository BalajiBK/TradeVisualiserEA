# Project Rules & Context

## 1. Tech Stack
* **Framework:** React (Vite) + TypeScript.
* **UI Library:** Tailwind CSS + Shadcn/UI + Lucide React (Icons).
* **Charts:** Recharts (preferred) or Lightweight Charts (for candles).
* **Data:** Supabase Client (`@supabase/supabase-js`).
* **State:** React Query (TanStack Query) for caching.

## 2. Database Schema Context (Strict Adherence)
You are connecting to an existing Supabase Postgres DB. Do not hallucinate columns. Use these exact definitions:

* **`trade_logs`**: The source of truth for PnL.
    * Use `profit` + `commission` + `swap` for "Net Result".
    * `magic` is the strategy ID. `symbol` is the pair.
* **`session_heartbeats`**: High-frequency updates.
    * Use `created_at` to determine "freshness" (e.g., if > 5 mins old, EA is offline).
* **`condition_snapshots`**: The "Why" behind the trade.
* **`risk_events`**: The lifecycle of a trade (SL moves).
    * Link to `trade_logs` via `ticket`.

## 3. Coding Standards
* **Type Safety:** Generate a `database.types.ts` file from the schema and use it everywhere.
* **Performance:**
    * Never `SELECT *` on `trade_logs` without a `LIMIT` or date filter.
    * Use Supabase `.rpc()` for complex math if provided, otherwise calculate simple sums on the frontend.
* **Components:**
    * Use functional components.
    * Separate Data Fetching (Hooks) from UI Rendering.
    * Example: `useTradeHistory(magicNumber)` returns `{ data, isLoading }`.

## 4. Specific Business Logic
* **Slippage:** Calculated as `slippage_bps` (basis points). Positive is bad, Negative is good (or vice versa, check logic).
* **Magic Numbers:** These are `int4`. Treat them as categorical tags, not math numbers.
* **Timestamps:** All DB times are `timestamptz`. Convert to User's Local Time for display.