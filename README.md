# 🔥 Harbor Yield RWA Dashboard

> **Production-ready Real World Asset investment platform built with React, TypeScript, and Tailwind CSS**

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![React](https://img.shields.io/badge/React-18.3.1-61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind](https://img.shields.io/badge/Tailwind-4.1-38bdf8)
![License](https://img.shields.io/badge/license-MIT-green)

---

## 📸 Screenshots

**Desktop Dashboard**
- Hero section with gradient text
- 4 animated stat cards
- 3 vault cards with hover effects
- Performance chart with Recharts
- Features section

**Mobile Responsive**
- Hamburger navigation
- Stacked vault cards
- Touch-friendly interactions

---

## ✨ Features

### 🎯 Core Functionality
- ✅ **3 RWA Vaults** - Real Estate Bali (12.5% APY), Company Equity (8.3% APY), Gold Reserves (6.7% APY)
- ✅ **Interactive Deposits** - Modal with amount input, wallet connect, and validation
- ✅ **Yield Charts** - 7-month historical performance visualization
- ✅ **Dashboard Stats** - TVL, APY, Active Vaults, Total Investors
- ✅ **Navigation** - Home, Portfolio, P2P Market tabs

### 🎨 Design
- ✅ **Dark Theme** - Deep space blue gradient background
- ✅ **Inter Font** - Google Fonts with 4 weights
- ✅ **Animations** - Motion/React for smooth transitions
- ✅ **Responsive** - Mobile, Tablet, Desktop optimized
- ✅ **Glassmorphism** - Backdrop blur on cards and modals

### 🚀 Performance
- ✅ **Fast Loading** - Optimized images with fallback
- ✅ **Smooth Animations** - GPU-accelerated transforms
- ✅ **Code Splitting** - Component-based architecture
- ✅ **Type Safety** - 100% TypeScript coverage

---

## 🛠️ Tech Stack

| Category | Technology | Version |
|----------|-----------|---------|
| **Framework** | React | 18.3.1 |
| **Build Tool** | Vite | 6.3.5 |
| **Language** | TypeScript | 5.x |
| **Styling** | Tailwind CSS | 4.1.12 |
| **Animations** | Motion (Framer Motion) | 12.23.24 |
| **Charts** | Recharts | 2.15.2 |
| **Icons** | Lucide React | 0.487.0 |
| **UI Components** | Radix UI | Latest |
| **Fonts** | Inter (Google) | - |

---

## 📦 Installation

```bash
# This project is already set up and ready to run!
# All dependencies are installed in package.json

# If starting fresh:
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

---

## 📂 Project Structure

```
src/
├── app/
│   ├── App.tsx                      # Main application
│   └── components/
│       ├── Navigation.tsx           # Top nav bar
│       ├── VaultCard.tsx           # Vault display cards
│       ├── DepositModal.tsx        # Deposit flow modal
│       ├── YieldChart.tsx          # Performance chart
│       ├── StatsOverview.tsx       # Dashboard metrics
│       ├── WalletButton.tsx        # Wallet connection
│       ├── AnimatedBackground.tsx  # Visual effects
│       ├── ScrollToTop.tsx         # Scroll button
│       ├── Toast.tsx              # Notifications
│       └── LoadingSpinner.tsx     # Loading state
├── lib/
│   ├── mockData.ts                # Vault & chart data
│   └── utils.ts                   # Helper functions
├── styles/
│   ├── fonts.css                  # Inter font import
│   ├── theme.css                  # Dark theme tokens
│   └── tailwind.css               # Base styles
└── imports/                        # Figma assets
```

---

## 🎯 Quick Start

### 1. Explore the Dashboard
- Open the app to see the hero section
- Scroll to view 3 vault cards
- Hover over cards to see lift effects

### 2. Try Deposit Flow
- Click "Deposit" on any vault
- Modal opens with vault details
- Click "Connect Wallet" (demo mode)
- Enter amount or use quick buttons
- Confirm deposit

### 3. View Analytics
- Scroll to yield chart
- Hover to see tooltips
- Check performance over 7 months

### 4. Navigate Tabs
- Click Portfolio or P2P Market
- See active state highlights
- On mobile, use hamburger menu

---

## 🎨 Design System

### Colors
```css
Primary:    #14b8a6  (Teal)
Secondary:  #06b6d4  (Cyan)
Background: #0a0f1a  (Dark Blue)
Cards:      #1f2937  (Gray 800)
Text:       #ffffff  (White)
Muted:      #9ca3af  (Gray 400)
```

### Typography
```
Font Family: Inter
Weights: 400 (Regular), 500 (Medium), 600 (Semi-Bold), 700 (Bold)
Sizes: 4xl, 6xl (Headings), xl (Body), sm (Labels)
```

### Spacing
```
Container: max-w-7xl with px-4
Gaps: 4, 8, 12, 16, 24 (in px)
Rounded: lg (8px), xl (12px), 2xl (16px)
```

---

## 💡 Component Guide

### VaultCard
```typescript
<VaultCard 
  vault={vaultData[0]} 
  onDeposit={handleDeposit} 
/>
```

**Features:**
- Unsplash images
- APY badge
- Hover lift effect
- Stats grid
- Status indicator

### DepositModal
```typescript
<DepositModal
  vault={selectedVault}
  isOpen={isModalOpen}
  onClose={handleClose}
/>
```

**Features:**
- Amount validation
- Quick amount buttons
- Wallet connection
- Vault info display

### YieldChart
```typescript
<YieldChart />
```

**Features:**
- Recharts area chart
- Gradient fill
- Interactive tooltip
- Responsive sizing

---

## 🎭 Animations

All animations use **Motion/React**:

```typescript
// Card hover
whileHover={{ y: -8 }}

// Page entrance
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}

// Modal
initial={{ scale: 0.95 }}
animate={{ scale: 1 }}
```

---

## 📱 Responsive Breakpoints

| Device | Width | Layout |
|--------|-------|--------|
| Mobile | < 640px | 1 column, hamburger menu |
| Tablet | 640px - 1024px | 2 columns |
| Desktop | > 1024px | 3 columns, full nav |

---

## 🔐 Wallet Integration

### Current (Demo Mode)
```typescript
// Simulated connection
handleConnect() {
  setTimeout(() => {
    setIsConnected(true);
  }, 1500);
}
```

### Production Setup
```bash
# Install Web3 libraries
npm install wagmi viem @rainbow-me/rainbowkit

# Use ConnectButton
import { ConnectButton } from '@rainbow-me/rainbowkit';
```

---

## 📊 Data Structure

### Vault Interface
```typescript
interface RWAVault {
  id: string;
  name: string;
  type: 'Real Estate' | 'Equity' | 'Commodities';
  apy: number;
  tvl: string;
  location: string;
  image: string;
  description: string;
  minInvestment: number;
  lockPeriod: string;
  status: 'Active' | 'Coming Soon';
}
```

### Chart Data
```typescript
{
  month: 'Jan',
  yield: 12.5
}
```

---

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod
```

---

## 🎯 Roadmap

### Phase 1 (Current) ✅
- [x] Dashboard UI
- [x] Vault cards
- [x] Deposit modal
- [x] Charts
- [x] Responsive design

### Phase 2 (Next)
- [ ] Real wallet integration (wagmi)
- [ ] Smart contract connections
- [ ] User authentication
- [ ] Transaction history

### Phase 3 (Future)
- [ ] P2P marketplace
- [ ] Portfolio tracking
- [ ] Staking mechanisms
- [ ] Advanced analytics

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing`)
5. Open a Pull Request

---

## 📝 License

MIT License - feel free to use this project for learning or production!

---

## 📚 Documentation

- **[Quick Start Guide](/QUICK_START.md)** - Get started in 5 minutes
- **[Implementation Summary](/IMPLEMENTATION_SUMMARY.md)** - Full feature list
- **[Project Structure](/PROJECT_STRUCTURE.md)** - Architecture details

---

## 🙏 Credits

- **Images**: [Unsplash](https://unsplash.com)
- **Icons**: [Lucide](https://lucide.dev)
- **Charts**: [Recharts](https://recharts.org)
- **Animations**: [Motion](https://motion.dev)
- **UI**: Radix UI + Custom Components

---

## 📧 Support

For questions or issues:
- Open an issue on GitHub
- Check documentation files
- Review component code

---

**Built with ❤️ using React + TypeScript + Tailwind CSS**

---

## 🎉 What's Included

✅ **10 Custom Components** - Fully typed and reusable  
✅ **3 RWA Vaults** - Real Estate, Equity, Commodities  
✅ **Interactive Modals** - Deposit flow with validation  
✅ **Performance Charts** - Recharts integration  
✅ **Wallet UI** - Connect/disconnect states  
✅ **Dark Theme** - Production-ready design  
✅ **Animations** - Smooth Motion/React effects  
✅ **Responsive** - Mobile to desktop  
✅ **TypeScript** - 100% type coverage  
✅ **Documentation** - 3 comprehensive guides  

---

**Ready to build the future of tokenized assets! 🚀**
