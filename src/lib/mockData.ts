export interface RWAVault {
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

export const vaultData: RWAVault[] = [
  {
    id: '1',
    name: 'Real Estate Bali',
    type: 'Real Estate',
    apy: 12.5,
    tvl: '$2.3M',
    location: 'Bali, Indonesia',
    image: 'https://images.unsplash.com/photo-1752769041956-1af511b2a225?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMHJlc29ydCUyMGJhbGl8ZW58MXx8fHwxNzcwMDYxMDA2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Tokenized luxury resort properties in Bali with stable rental income',
    minInvestment: 1000,
    lockPeriod: '12 months',
    status: 'Active'
  },
  {
    id: '2',
    name: 'Company Equity Fund',
    type: 'Equity',
    apy: 8.3,
    tvl: '$1.2M',
    location: 'Global',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBidWlsZGluZ3xlbnwxfHx8fDE3NzAwMzgyNjN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Diversified portfolio of tokenized equity in growth companies',
    minInvestment: 500,
    lockPeriod: '6 months',
    status: 'Active'
  },
  {
    id: '3',
    name: 'Gold Reserves',
    type: 'Commodities',
    apy: 6.7,
    tvl: '$850K',
    location: 'Switzerland',
    image: 'https://images.unsplash.com/photo-1762463176312-1757d5125c85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwYmFycyUyMHZhdWx0fGVufDF8fHx8MTc3MDA2MTAwN3ww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Physical gold backed tokens stored in Swiss vaults',
    minInvestment: 250,
    lockPeriod: '3 months',
    status: 'Active'
  }
];

// Mock chart data
export const generateChartData = () => {
  const months = ['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'];
  return months.map((month, index) => ({
    month,
    yield: 8 + Math.random() * 6 + index * 0.5
  }));
};