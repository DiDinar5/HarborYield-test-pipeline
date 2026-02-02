# 📦 Component Reference Guide

Complete reference for all components in the Harbor Yield RWA Dashboard.

---

## 🎯 Core Components

### 1. App.tsx
**Purpose**: Main application container  
**Location**: `/src/app/App.tsx`  
**State**: activeTab, selectedVault, isModalOpen

**Features**:
- Manages global application state
- Coordinates navigation and modals
- Renders main layout structure

**Usage**:
```typescript
export default function App() {
  return (
    <div className="min-h-screen">
      <AnimatedBackground />
      <Navigation />
      <main>...</main>
    </div>
  );
}
```

---

### 2. Navigation
**Purpose**: Top navigation bar with wallet integration  
**Location**: `/src/app/components/Navigation.tsx`  
**Props**: `activeTab: string`, `onTabChange: (tab) => void`

**Features**:
- 3 navigation tabs (Home, Portfolio, P2P Market)
- Active state highlighting (teal)
- Mobile hamburger menu
- Integrated wallet button
- Sticky positioning

**Usage**:
```typescript
<Navigation 
  activeTab={activeTab} 
  onTabChange={setActiveTab} 
/>
```

**Responsive**:
- Desktop: Full horizontal nav
- Mobile: Hamburger menu with slide-out

---

### 3. VaultCard
**Purpose**: Display individual RWA investment opportunities  
**Location**: `/src/app/components/VaultCard.tsx`  
**Props**: `vault: RWAVault`, `onDeposit: (vault) => void`

**Features**:
- Unsplash image background
- APY badge (top-right)
- Type badge (top-left)
- Hover lift effect (-8px)
- Stats grid (TVL, Lock Period)
- Deposit button
- Status indicator

**Usage**:
```typescript
<VaultCard 
  vault={vaultData[0]} 
  onDeposit={handleDeposit} 
/>
```

**Animations**:
```typescript
whileHover={{ y: -8 }}
transition={{ duration: 0.2 }}
```

---

### 4. DepositModal
**Purpose**: Investment deposit flow  
**Location**: `/src/app/components/DepositModal.tsx`  
**Props**: `vault: RWAVault | null`, `isOpen: boolean`, `onClose: () => void`

**Features**:
- Amount input with validation
- Quick amount buttons (1k, 2.5k, 5k, 10k)
- Wallet connection flow
- Vault information display
- Connected state indicator
- Backdrop blur overlay

**Usage**:
```typescript
<DepositModal
  vault={selectedVault}
  isOpen={isModalOpen}
  onClose={handleCloseModal}
/>
```

**Validations**:
- Minimum investment check
- Wallet connected requirement
- Numeric input only

---

### 5. YieldChart
**Purpose**: Historical performance visualization  
**Location**: `/src/app/components/YieldChart.tsx`  
**Props**: None (uses mock data)

**Features**:
- Recharts area chart
- 7 months of data
- Gradient fill
- Interactive tooltip
- Responsive container (100% width, 300px height)
- Grid lines and axes

**Usage**:
```typescript
<YieldChart />
```

**Customization**:
```typescript
<Area
  type="monotone"
  dataKey="yield"
  stroke="#14b8a6"
  fill="url(#colorYield)"
/>
```

---

### 6. StatsOverview
**Purpose**: Dashboard key metrics  
**Location**: `/src/app/components/StatsOverview.tsx`  
**Props**: None (static data)

**Features**:
- 4 metric cards
- Gradient icon backgrounds
- Change indicators
- Staggered entrance animations
- Hover states

**Metrics**:
1. Total Value Locked - $4.35M (+12.5%)
2. Average APY - 9.2% (+2.1%)
3. Active Vaults - 3 (Live)
4. Total Investors - 2,847 (+156)

**Usage**:
```typescript
<StatsOverview />
```

---

### 7. WalletButton
**Purpose**: Wallet connection UI  
**Location**: `/src/app/components/WalletButton.tsx`  
**Props**: None (self-contained state)

**Features**:
- Connect/disconnect states
- Loading animation (1.5s)
- Connected dropdown menu
- Wallet address display
- Balance preview
- Animated transitions

**Usage**:
```typescript
<WalletButton />
```

**States**:
1. Disconnected - "Connect Wallet" button
2. Connecting - Loading spinner
3. Connected - Green badge with address

---

### 8. AnimatedBackground
**Purpose**: Visual depth and atmosphere  
**Location**: `/src/app/components/AnimatedBackground.tsx`  
**Props**: None

**Features**:
- 3 pulsing gradient orbs
- Grid pattern overlay
- Fixed positioning
- Pointer-events disabled
- Staggered animation delays

**Usage**:
```typescript
<AnimatedBackground />
```

**Orbs**:
- Teal (top-left, 0s delay)
- Cyan (bottom-right, 1s delay)
- Purple (center, 2s delay)

---

### 9. ScrollToTop
**Purpose**: Smooth scroll to page top  
**Location**: `/src/app/components/ScrollToTop.tsx`  
**Props**: None (tracks scroll position)

**Features**:
- Appears after 500px scroll
- Gradient button
- Smooth scroll behavior
- Scale animation
- Fixed bottom-right position

**Usage**:
```typescript
<ScrollToTop />
```

**Behavior**:
```typescript
window.scrollTo({
  top: 0,
  behavior: 'smooth'
});
```

---

### 10. Toast
**Purpose**: User notifications  
**Location**: `/src/app/components/Toast.tsx`  
**Props**: `message: string`, `type: 'success' | 'error' | 'info'`, `isVisible: boolean`, `onClose: () => void`, `duration?: number`

**Features**:
- 3 types (success, error, info)
- Auto-dismiss (default 3s)
- Manual close button
- Top-center positioning
- Slide animation

**Usage**:
```typescript
<Toast
  message="Deposit successful!"
  type="success"
  isVisible={showToast}
  onClose={() => setShowToast(false)}
  duration={3000}
/>
```

---

## 🎨 Supporting Components

### LoadingSpinner
**Purpose**: Loading states  
**Location**: `/src/app/components/LoadingSpinner.tsx`

**Features**:
- Dual-ring animation
- Teal color scheme
- Centered layout
- Pulsing inner circle

---

### ImageWithFallback
**Purpose**: Image error handling  
**Location**: `/src/app/components/figma/ImageWithFallback.tsx`

**Features**:
- Lazy loading
- Error fallback
- Standard img props

---

## 📊 Data Components

### mockData.ts
**Location**: `/src/lib/mockData.ts`

**Exports**:
1. `RWAVault` interface
2. `vaultData` array (3 vaults)
3. `generateChartData()` function

**Vault Fields**:
```typescript
{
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

---

### utils.ts
**Location**: `/src/lib/utils.ts`

**Functions**:
1. `cn()` - Tailwind class merger
2. `formatCurrency()` - USD formatting
3. `formatPercent()` - Percentage formatting

---

## 🎭 Animation Patterns

### Motion Variants

**Page Entrance**:
```typescript
initial={{ opacity: 0, y: -20 }}
animate={{ opacity: 1, y: 0 }}
```

**Card Hover**:
```typescript
whileHover={{ y: -8 }}
transition={{ duration: 0.2 }}
```

**Modal**:
```typescript
initial={{ opacity: 0, scale: 0.95 }}
animate={{ opacity: 1, scale: 1 }}
exit={{ opacity: 0, scale: 0.95 }}
```

**Staggered Children**:
```typescript
transition={{ delay: index * 0.1 }}
```

---

## 🎨 Styling Conventions

### Tailwind Classes

**Containers**:
- `container mx-auto px-4`
- `max-w-7xl`

**Cards**:
- `rounded-2xl`
- `bg-gradient-to-br from-gray-800/50 to-gray-900/50`
- `border border-gray-700/50`
- `backdrop-blur-sm`

**Buttons**:
- Primary: `bg-gradient-to-r from-teal-500 to-cyan-600`
- Secondary: `bg-gray-800/50 border border-gray-700`

**Text**:
- Heading: `text-white font-bold`
- Body: `text-gray-400`
- Label: `text-sm font-semibold`

---

## 📱 Responsive Utilities

**Grid Layouts**:
```typescript
grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
```

**Flex Layouts**:
```typescript
flex flex-col md:flex-row items-center gap-4
```

**Visibility**:
```typescript
hidden md:flex  // Show on desktop
md:hidden      // Show on mobile
```

---

## 🔧 Common Props

### Children Components
```typescript
interface ComponentProps {
  className?: string;
  children?: React.ReactNode;
}
```

### Callback Props
```typescript
interface CallbackProps {
  onClick?: () => void;
  onChange?: (value: string) => void;
  onSubmit?: (data: FormData) => void;
}
```

---

## 📚 Import Paths

Using `@` alias for clean imports:

```typescript
import { Component } from '@/app/components/Component';
import { mockData } from '@/lib/mockData';
import { cn } from '@/lib/utils';
```

**Configured in**: `vite.config.ts`
```typescript
resolve: {
  alias: {
    '@': '/src'
  }
}
```

---

## 🎯 Best Practices

1. **Use TypeScript** - All props typed
2. **Consistent Naming** - PascalCase for components
3. **Single Responsibility** - One purpose per component
4. **Reusable** - Props for customization
5. **Accessible** - ARIA labels and semantic HTML
6. **Responsive** - Mobile-first approach
7. **Performant** - Memoization when needed
8. **Tested** - Easy to test isolated components

---

**Component Library Complete! 🎉**

Total: **10 core + 2 supporting = 12 components**
