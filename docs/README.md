# OrbitPay - Cross-Border Payroll & Prize Distribution dApp

A comprehensive solution for global payroll and hackathon prize distribution built on Aptos blockchain.

## 🚀 Features

### For Companies
- **Batch Payroll**: Pay hundreds of employees in a single transaction
- **Salary Streaming**: Real-time salary distribution with vesting options
- **Auto-FX Conversion**: Automatic currency conversion using Aptos DEX liquidity
- **Audit Trails**: Complete on-chain records for compliance

### For Hackathon Organizers
- **Prize Pools**: Transparent prize distribution with Merkle proof verification
- **Instant Claims**: Winners can claim prizes immediately
- **Batch Distribution**: Distribute prizes to multiple winners efficiently
- **Real-time Tracking**: Monitor claim status and distribution progress

### For Recipients
- **Mobile-first UX**: Clean, intuitive interface for all devices
- **Multi-currency Support**: Receive payments in preferred stablecoins
- **Instant Access**: Claim payments and prizes in seconds
- **Receipt Generation**: Download payslips and proof of payment

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │    Backend      │    │   Smart         │
│   (React)       │◄──►│   (Node.js)     │◄──►│   Contracts     │
│                 │    │                 │    │   (Move)        │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Wallet        │    │   Database      │    │   Aptos         │
│   Integration   │    │   (PostgreSQL)  │    │   Network       │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 📁 Project Structure

```
OrbitPay/
├── contracts/                 # Move smart contracts
│   ├── sources/
│   │   ├── PayrollManager.move
│   │   ├── PrizeManager.move
│   │   ├── Stream.move
│   │   ├── FXRouter.move
│   │   └── AccessControl.move
│   ├── tests/
│   └── Move.toml
├── frontend/                  # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   └── utils/
│   ├── public/
│   └── package.json
├── backend/                   # Node.js backend
│   ├── src/
│   │   ├── routes/
│   │   ├── models/
│   │   ├── services/
│   │   └── utils/
│   └── package.json
└── docs/                      # Documentation
    ├── architecture/
    ├── api/
    └── deployment/
```

## 🛠️ Tech Stack

### Smart Contracts
- **Language**: Move
- **Platform**: Aptos
- **Features**: Parallel execution, sub-second finality, low fees

### Frontend
- **Framework**: React 18
- **Styling**: Tailwind CSS
- **Wallet**: Aptos Wallet Adapter
- **Build Tool**: Vite

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Sequelize
- **API**: REST + GraphQL

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Aptos CLI
- PostgreSQL 14+

### 1. Clone and Setup
```bash
git clone <repository-url>
cd OrbitPay
```

### 2. Smart Contracts
```bash
cd contracts
aptos move compile
aptos move test
```

### 3. Backend
```bash
cd backend
npm install
cp .env.example .env
# Configure your .env file
npm run dev
```

### 4. Frontend
```bash
cd frontend
npm install
npm run dev
```

## 📊 Smart Contracts

### PayrollManager
Manages payroll creation, approval, and execution with role-based access control.

**Key Functions:**
- `create_payroll()`: Create new payroll runs
- `execute_payroll()`: Execute approved payrolls
- `get_payroll()`: Retrieve payroll details

### PrizeManager
Handles hackathon prize pool creation and distribution.

**Key Functions:**
- `create_prize_pool()`: Create new prize pools
- `claim_prize()`: Claim prizes with Merkle proof verification
- `complete_prize_pool()`: Mark prize pools as completed

### Stream
Enables real-time salary streaming with pause/resume capabilities.

**Key Functions:**
- `start_stream()`: Begin salary streaming
- `pause_stream()`: Pause active streams
- `claim_stream()`: Claim streamed amounts

## 🔌 API Endpoints

### Payroll API
- `GET /api/payroll` - List all payrolls
- `POST /api/payroll` - Create new payroll
- `GET /api/payroll/:id` - Get payroll details
- `POST /api/payroll/:id/execute` - Execute payroll

### Prize API
- `GET /api/prizes` - List all prize pools
- `POST /api/prizes` - Create new prize pool
- `GET /api/prizes/:id` - Get prize pool details
- `POST /api/prizes/:id/claim` - Claim prize

### Merkle API
- `POST /api/merkle/generate` - Generate Merkle tree
- `POST /api/merkle/verify` - Verify Merkle proof

## 🎯 Demo Flow

1. **Create Payroll**: HR creates a payroll run for 25 employees
2. **Approve & Execute**: Finance approves and executes batch payout
3. **Instant Confirmation**: Sub-second transaction confirmation
4. **Employee Claims**: Employees claim payments instantly
5. **Auto-FX**: Automatic conversion to preferred stablecoin
6. **Generate Receipts**: Download payslips and on-chain proofs

## 🔒 Security Features

- **Role-based Access Control**: Admin, HR, Finance, Auditor roles
- **Merkle Proof Verification**: Gas-efficient prize claims
- **Audit Trails**: Complete on-chain transaction history
- **Multi-signature Support**: Enhanced security for large transactions

## 📈 Performance Targets

- **Speed**: Pay 100 recipients in under 5 seconds
- **Cost**: <$0.05 median gas cost per recipient
- **FX Spread**: <0.5% effective spread vs reference
- **UX**: 95%+ task completion rate for non-crypto users

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🆘 Support

- Documentation: [docs/](docs/)
- Issues: [GitHub Issues](https://github.com/your-org/orbitpay/issues)
- Discord: [Join our community](https://discord.gg/orbitpay)
