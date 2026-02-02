# 🔥 Harbor Yield RWA Dashboard - Project Structure

## Overview
Production-ready Real World Asset (RWA) dashboard built with React, TypeScript, and Tailwind CSS.
Features interactive vault cards, yield charts, and deposit modals with wallet integration placeholders.

## Tech Stack
- **Framework**: React 18.3.1 + Vite 6.3.5
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Motion/React (Framer Motion)
- **Charts**: Recharts
- **Icons**: Lucide React
- **Fonts**: Inter (Google Fonts)

## Project Structure

```
src/
├── app/
│   ├── App.tsx                  # Main application component
│   └── components/
│       ├── Navigation.tsx        # Top navigation bar with tabs
│       ├── VaultCard.tsx         # Individual vault display card
│       ├── DepositModal.tsx      # Deposit form modal
│       ├── YieldChart.tsx        # Portfolio performance chart
│       ├── StatsOverview.tsx     # Dashboard statistics cards
│       ├── LoadingSpinner.tsx    # Loading state component
│       ├── ui/                   # Shadcn/ui components
│       └── figma/                # Figma imported components
│           └── ImageWithFallback.tsx
├── lib/
│   ├── mockData.ts               # Mock RWA vault data
│   └── utils.ts                  # Utility functions
├── styles/
│   ├── fonts.css                 # Inter font import
│   ├── theme.css                 # Dark theme CSS variables
│   ├── tailwind.css              # Tailwind base styles
│   └── index.css                 # Global styles
└── imports/                      # Figma imported assets

```

## Features Implemented

### ✅ Navigation
- Responsive sidebar with active states
- Mobile hamburger menu
- Sticky header with wallet connect button

### ✅ Vault Cards
- 3 RWA Vaults:
  1. Real Estate Bali - 12.5% APY - $2.3M TVL
  2. Company Equity Fund - 8.3% APY - $1.2M TVL
  3. Gold Reserves - 6.7% APY - $850K TVL
- Hover effects with smooth transitions
- APY badges and type indicators
- Real Unsplash images

### ✅ Deposit Modal
- Amount input with validation
- Wallet connect placeholder (MetaMask/Rainbow Kit)
- Quick amount buttons
- Lock period and TVL display
- Responsive design

### ✅ Charts & Analytics
- Recharts area chart for yield performance
- 7-month historical data visualization
- Gradient fill and smooth curves
- Responsive container

### ✅ Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Grid layouts adjust automatically
- Mobile navigation menu

### ✅ Animations
- Motion/React page transitions
- Card hover effects
- Modal entrance/exit animations
- Staggered content loading

## Design System

### Colors (Dark Theme)
- **Background**: `#0a0f1a` → `#0f1419`
- **Primary**: Teal `#14b8a6`
- **Accent**: Cyan `#06b6d4`
- **Text**: White `#ffffff`, Gray-400 `#9ca3af`
- **Borders**: Gray-700 `#374151`

### Typography
- **Font Family**: Inter
- **Weights**: 400 (Regular), 500 (Medium), 600 (Semi-Bold), 700 (Bold)
- **Scale**: 
  - Headings: 2xl-6xl
  - Body: sm-base
  - Labels: xs-sm

### Spacing
- **Container**: max-w-7xl with px-4
- **Gaps**: 4px, 8px, 12px, 16px, 24px
- **Padding**: 4-8 (cards), 2-4 (buttons)
- **Rounded**: lg (8px), xl (12px), 2xl (16px)

## Mock Data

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

## Wallet Integration (Placeholder)

The current implementation includes placeholder functions for:
- MetaMask connection
- Rainbow Kit integration
- Wallet balance display
- Transaction signing

**Note**: Replace with actual Web3 providers for production use.

## Future Enhancements

1. **Backend Integration**
   - Connect to real blockchain (Ethereum, Polygon)
   - Smart contract interactions
   - Real-time TVL updates

2. **Authentication**
   - Web3 wallet authentication
   - User profiles and portfolios
   - Transaction history

3. **Additional Features**
   - P2P marketplace implementation
   - Portfolio tracking page
   - Asset detail pages
   - Withdrawal functionality
   - Staking/unstaking flows

4. **Analytics**
   - Enhanced charts (candlesticks, pie charts)
   - Performance metrics
   - Risk assessments
   - Historical APY tracking

## Running the Project

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License
MIT

## Credits
- Images: Unsplash
- Icons: Lucide React
- UI Components: Shadcn/ui + Custom
