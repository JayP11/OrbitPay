**Cross-Border Payroll on Aptos**
Build a global payroll rail on Aptos that lets companies pay teams anywhere in seconds with near-zero fees and bank-grade reliability. The app supports batch payouts, salary streaming, auto-FX conversion via on-chain liquidity, and one-tap cash-out to local options — all with a clean, mobile-first UX.

**Problem**
Paying global teams is slow, expensive, and opaque. SWIFT transfers take days, intermediaries add 5–10% in fees, and reconciliation is painful. Contractors and employees want fast, predictable payouts they can actually use.

**Solution**
Aptos-native payroll rails that deliver instant, auditable, and programmable payouts:

- Batch payroll to hundreds in one transaction
- Salary streaming for real-time earnings
- Auto-FX at execution time using Aptos DEX/CLOB liquidity
- Embedded, custodial or self-custodial wallets
- Exportable payslips and on-chain proofs for audits
- Optional compliance hooks for KYC/tax reporting

Core Features

- Mass payouts Create, sign, and execute payroll runs with role-based approvals
- Streaming pay Start/stop/update streams with cliffs and vesting
- Auto-conversion USD stablecoin in, recipient chooses stablecoin out
- Treasury tools Schedule runs, hold funds, earn low-risk yield between cycles
- Receipts and analytics On-chain receipts, downloadable payslips, team-level reports
- Developer-first API Webhooks for payroll events, accounting exports

**Why Aptos**

- Parallel execution handles large batches without UI lag
- Sub-second finality makes payroll feel instant
- Low fees enable micro-streams and frequent payouts
- Composable with Aptos DEXs/CLOBs for best-execution FX

**Architecture**

- Move smart contracts PayrollManager, Stream, PayoutBatch, AccessControl
- Indexer and API Service reads events, exposes REST/GraphQL, webhooks
- Web app Admin dashboard for HR/finance, recipient portal for workers
- Optional Telegram bot Pay notifications, start/stop streams, balance checks

**Smart-Contract Outline (Move)**

- PayrollManager create payrolls, add recipients, approve/execute batches
- Stream start, pause, resume, close salary streams; claim function for recipients
- FXRouter route via supported DEX/CLOB for target asset at payout time
- AccessControl roles for admin, finance, auditor

**Differentiators**

- Payroll + Remittance in one Workers can split salary to family instantly
- Real-time UX Live earnings and one-tap claims
- Compliance-ready Receipts, identity hooks, export formats for accounting

**Success Criteria**

- Pay 100 recipients in under 5 seconds end-to-end
- Effective FX spread under 0.5% vs reference
- <$0.05 median gas cost per recipient
- 95%+ task completion in UX tests for non-crypto users

**Milestones**

- Week 1 Contracts for batch payouts and streaming pay with events
- Week 2 FX routing, indexer, and admin dashboard v1
- Week 3 Recipient portal, payslips, demo data, and polished pitch

**Demo Flow**

1. Create a payroll run with 25 recipients in mixed currencies
2. Approve and execute batch payouts; show sub-second confirmations
3. Recipient claims instantly and toggles auto-conversion to local stablecoin
4. Export payslips and show on-chain receipt links
