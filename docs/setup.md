# OrbitPay Setup Guide

## Prerequisites

Before setting up OrbitPay, ensure you have the following installed:

- **Node.js** 18+ ([Download](https://nodejs.org/))
- **Aptos CLI** ([Installation Guide](https://aptos.dev/cli-tools/aptos-cli-tool/install-aptos-cli/))
- **PostgreSQL** 14+ ([Download](https://www.postgresql.org/download/))
- **Git** ([Download](https://git-scm.com/))

## Quick Start

### 1. Clone the Repository

```bash
git clone <repository-url>
cd OrbitPay
```

### 2. Smart Contracts Setup

```bash
cd contracts

# Install Aptos CLI (if not already installed)
curl -fsSL "https://aptos.dev/scripts/install_cli.py" | python3

# Initialize Aptos project
aptos init

# Compile contracts
aptos move compile

# Run tests
aptos move test

# Deploy to testnet
aptos move publish --profile default
```

### 3. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env with your configuration
nano .env
```

**Required Environment Variables:**
```env
DATABASE_URL=postgresql://username:password@localhost:5432/orbitpay
APTOS_NODE_URL=https://fullnode.testnet.aptoslabs.com
APTOS_FAUCET_URL=https://faucet.testnet.aptoslabs.com
PORT=3001
JWT_SECRET=your-secret-key-here
```

```bash
# Start the backend server
npm run dev
```

### 4. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will be available at `http://localhost:3000`

## Database Setup

### PostgreSQL Installation

**macOS (using Homebrew):**
```bash
brew install postgresql
brew services start postgresql
```

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
```

**Windows:**
Download and install from [postgresql.org](https://www.postgresql.org/download/windows/)

### Create Database

```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE orbitpay;

# Create user (optional)
CREATE USER orbitpay_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE orbitpay TO orbitpay_user;

# Exit
\q
```

## Aptos Setup

### 1. Install Aptos CLI

```bash
# Using Python
curl -fsSL "https://aptos.dev/scripts/install_cli.py" | python3

# Or using Homebrew (macOS)
brew install aptos
```

### 2. Initialize Aptos Account

```bash
# Create new account
aptos init

# Fund account with testnet tokens
aptos account fund-with-faucet --account default
```

### 3. Configure Network

```bash
# Set testnet as default
aptos config set-global-config --config-type testnet

# Verify configuration
aptos config show-profiles
```

## Development Workflow

### Smart Contract Development

```bash
cd contracts

# Compile contracts
aptos move compile

# Run tests
aptos move test

# Deploy to testnet
aptos move publish --profile default

# View account resources
aptos account list --query resources
```

### Backend Development

```bash
cd backend

# Start with hot reload
npm run dev

# Run tests
npm test

# Check linting
npm run lint
```

### Frontend Development

```bash
cd frontend

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Testing

### Smart Contract Tests

```bash
cd contracts
aptos move test
```

### Backend Tests

```bash
cd backend
npm test
```

### Frontend Tests

```bash
cd frontend
npm test
```

## Deployment

### Smart Contracts to Mainnet

```bash
cd contracts

# Switch to mainnet
aptos config set-global-config --config-type mainnet

# Deploy to mainnet
aptos move publish --profile mainnet
```

### Backend Deployment

1. Set up production environment variables
2. Configure database connection
3. Deploy to your preferred hosting service (AWS, GCP, etc.)
4. Set up monitoring and logging

### Frontend Deployment

```bash
cd frontend

# Build for production
npm run build

# Deploy to your hosting service
# (Vercel, Netlify, AWS S3, etc.)
```

## Troubleshooting

### Common Issues

**1. Aptos CLI not found**
```bash
# Add to PATH
export PATH="$HOME/.local/bin:$PATH"
```

**2. Database connection failed**
- Check PostgreSQL is running
- Verify connection string in .env
- Ensure database exists

**3. Frontend build errors**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**4. Smart contract compilation errors**
- Check Move syntax
- Verify dependencies in Move.toml
- Ensure Aptos CLI is up to date

### Getting Help

- Check the [documentation](docs/)
- Join our [Discord community](https://discord.gg/orbitpay)
- Open an [issue on GitHub](https://github.com/your-org/orbitpay/issues)

## Next Steps

1. **Explore the Codebase**: Familiarize yourself with the project structure
2. **Run the Demo**: Follow the demo flow in the main README
3. **Customize**: Modify the contracts and frontend for your needs
4. **Deploy**: Set up your own instance for production use

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines.
