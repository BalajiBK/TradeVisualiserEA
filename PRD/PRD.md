# PRD: Algo-Trading Analytics Dashboard
**Version:** 1.0
**Goal:** Create a read-only, real-time dashboard to monitor MT5 EA performance, execution quality, and system health using Supabase and React.

## 1. User Personas
* **The Quant:** Wants to see if the strategy logic held up (Signal vs. Result).
* **The DevOps:** Wants to know if the EA crashed or if RAM usage is spiking.
* **The Trader:** Wants to know PnL, Drawdown, and current exposure.

## 2. Core Features & Pages

### A. Dashboard (Home)
* **KPI Cards:** Total Net Profit, Win Rate %, Active Magic Numbers, Total Trades.
* **Live Health Monitor:** Grid of "Status Cards" for each active `magic` number (from `session_heartbeats`).
    * *Green/Red dot for connection status.*
    * *Memory usage sparkline.*
* **Recent Alerts:** specific focus on `critical_failures` and `order_failures`.

### B. Performance Analytics
* **Equity Curve:** Line chart of cumulative profit over time (Data: `trade_logs` -> `profit`).
* **PnL Distribution:** Histogram of trade results (Are winners paying for losers?).
* **Symbol Breakdown:** Pie/Bar chart of Profit by `symbol`.

### C. Execution Analysis (The "Alpha" Feature)
* **Slippage Analysis:** Scatter plot of `signal_price` vs. `executed_price` (Data: `trade_logs`).
* **Latency Monitoring:** Bar chart of `fill_latency_ms`.
* **Signal Accuracy:** Table comparing `condition_snapshots` (Signal) vs. `trade_logs` (Outcome).

### D. Trade Journal
* **Data Grid:** A sortable, filterable table of `trade_logs`.
* **Detail View:** Clicking a row opens a drawer showing the `risk_events` associated with that `ticket` (e.g., seeing how the Stop Loss trailed).

## 3. Data Architecture (Supabase)
* **Pattern:** "Backend-less" architecture. React queries Supabase views directly.
* **Real-time:** Subscribe to `session_heartbeats` for live status updates.
* **Filtering:** Global "Magic Number" and "Date Range" context providers to filter all charts.

## 4. UI/UX Requirements
* **Theme:** Dark Mode (Financial data is best viewed on dark backgrounds).
* **Library:** Shadcn/UI for components, Recharts for analytics.
* **Responsiveness:** Desktop-first, but "Health Monitor" must work on Mobile.