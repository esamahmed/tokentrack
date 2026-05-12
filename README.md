# Tokentrack

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.10.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:# TokenTrack — Digital Asset Operations Platform

A real-time tokenized asset monitoring and transaction lifecycle dashboard built for institutional operations teams. Designed to solve the operational blindspot that exists when financial institutions run tokenized MMF subscriptions, collateral transfers, and deposit token workflows on Ethereum.

---

## What It Does

Financial institutions tokenizing assets — money market funds, collateral, deposit tokens — have no unified view of on-chain transaction lifecycle. TokenTrack solves this with:

- **Real-time transaction monitoring** — live block confirmation tracking, SLA breach detection, smart contract event decoding
- **Asset registry** — tokenized asset inventory with on-chain balances and reconciliation status across ERC-20 and ERC-1400 token standards
- **Alert engine** — operational alerts for failed transactions, SLA breaches, and reconciliation diffs
- **Audit trail** — immutable, searchable event log for compliance teams
- **Reconciliation** — on-chain vs off-chain balance diff detection with delta reporting

---

## Tech Stack

### Frontend

| Technology      | Version  | Purpose                    |
| --------------- | -------- | -------------------------- |
| Angular         | 21.x     | SPA framework              |
| Tailwind CSS    | 4.x      | Utility-first styling      |
| TypeScript      | 5.x      | Type safety                |
| RxJS            | 7.x      | Async streams, live ticker |
| Angular Signals | Built-in | Reactive state management  |

### Architecture Patterns Demonstrated

- Standalone components (no NgModules)
- Lazy-loaded routes with `loadComponent`
- Angular Signals + `computed()` for reactive state
- `inject()` for dependency injection
- `takeUntilDestroyed()` for automatic RxJS cleanup
- `@for` / `@if` control flow syntax
- `RouterLink` + `RouterLinkActive` for navigation
- `TitleCasePipe` in templates

### Production Backend Design (Spring Boot)

```
Ethereum Node (Alchemy/Infura)
    └── Web3j Blockchain Listener (Spring Boot)
            └── Kafka Topic: tx-events
                    ├── Transaction Lifecycle Service → PostgreSQL
                    ├── Alert Engine (scheduled SLA checks)
                    └── WebSocket (SockJS) → Angular Frontend
                            └── REST API (Spring MVC) → Angular HTTP Client
```

---

## Project Structure

```
src/app/
├── layout/
│   ├── topbar/          # Live clock, network badge
│   └── sidebar/         # Navigation, reactive alert badge
├── pages/
│   ├── transactions/    # TX monitor, detail panel, confirmation chain
│   ├── assets/          # Asset registry, reconciliation bars
│   ├── alerts/          # Alert engine, severity levels
│   ├── audit/           # Immutable event log, search/filter
│   └── reconciliation/  # On-chain vs off-chain diff
├── services/
│   ├── transaction.ts   # Signal store + RxJS live ticker
│   └── alert.ts         # Alert signal store
└── models/
    ├── transaction.ts   # Transaction + TxEvent interfaces
    └── alert.ts         # Alert + AlertSeverity interfaces
```

---

## Getting Started

### Prerequisites

- Node.js 22+
- Angular CLI 21+

```bash
node -v   # v22+
ng version # Angular CLI: 21+
```

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/tokentrack.git
cd tokentrack
npm install
ng serve
```

Open `http://localhost:4200` in your browser.

---

## Key Features Walkthrough

### Live Transaction Ticker

Transactions auto-confirm every 3 seconds simulating real Ethereum block confirmations. Built with `RxJS interval()` + `takeUntilDestroyed()` — no manual cleanup required.

```typescript
private ticker$ = interval(3000).pipe(takeUntilDestroyed());

constructor() {
  this.ticker$.subscribe(() => this.tick());
}
```

### Angular Signals Reactive State

The alert badge in the sidebar updates instantly when an alert is resolved in the Alerts page — two completely separate components, zero prop drilling, zero event emitters.

```typescript
readonly unreadCount = computed(() =>
  this._alerts().filter(a => !a.resolved && a.severity === 'error').length
);
```

### Lazy Loaded Routes

Each page is a separate JavaScript chunk downloaded only when navigated to — critical for enterprise app performance.

```typescript
{
  path: 'transactions',
  title: 'Transactions — TokenTrack',
  loadComponent: () =>
    import('./pages/transactions/transactions')
    .then(m => m.Transactions)
}
```

---

## Tokenized Assets Covered

| Asset                | Standard | Type              |
| -------------------- | -------- | ----------------- |
| BlackRock BUIDL      | ERC-1400 | US Treasury Fund  |
| BNY Dreyfus MMF      | ERC-1400 | Money Market Fund |
| Fidelity FMF Token   | ERC-20   | Money Market Fund |
| GS Collateral Token  | ERC-1400 | Repo Collateral   |
| Federated Hermes MMF | ERC-1400 | Money Market Fund |
| BNY Deposit Token    | ERC-20   | Tokenized Deposit |

---

## Production Roadmap

- [ ] Web3j integration — live Ethereum RPC via Alchemy/Infura
- [ ] Spring Boot backend — transaction lifecycle service + Kafka event bus
- [ ] WebSocket real-time updates — replace interval ticker with live chain events
- [ ] Role-based access control — ops, compliance, risk manager views
- [ ] Multi-chain support — Canton Network for repo/collateral workflows
- [ ] SOC 2 Type I compliance preparation

---

## Background

This project was built as a proof-of-concept demonstrating the operational tooling gap in the institutional tokenized asset market. As of 2026, major financial institutions including BNY, Goldman Sachs, BlackRock, and Fidelity are running live tokenized MMF products — but no dedicated operations monitoring dashboard exists for the teams running these workflows day to day.

---

## License

MIT

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
