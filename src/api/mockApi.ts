import { Balance, Opportunity, Transaction } from '../types';
import { createMoney } from '../utils/money';

const SIMULATED_DELAY_MS = 800;

function delay(ms: number = SIMULATED_DELAY_MS): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const mockBalance: Balance = {
  available: createMoney(8500),
  invested: createMoney(15000),
};

const mockTransactions: Transaction[] = [
  {
    id: 'txn-001',
    type: 'DEPOSIT',
    amount: createMoney(5000),
    createdAt: '2026-01-10T14:30:00Z',
  },
  {
    id: 'txn-002',
    type: 'INVEST',
    amount: createMoney(3000),
    createdAt: '2026-01-08T09:15:00Z',
  },
  {
    id: 'txn-003',
    type: 'DEPOSIT',
    amount: createMoney(10000),
    createdAt: '2026-01-05T16:45:00Z',
  },
  {
    id: 'txn-004',
    type: 'INVEST',
    amount: createMoney(2000),
    createdAt: '2026-01-03T11:00:00Z',
  },
  {
    id: 'txn-005',
    type: 'INVEST',
    amount: createMoney(10000),
    createdAt: '2025-12-28T08:20:00Z',
  },
];

const mockOpportunities: Opportunity[] = [
  {
    id: 'opp-001',
    name: 'Real Estate Fund',
    description:
      'A diversified real estate investment fund focusing on commercial properties in major Saudi cities. This fund offers stable returns through rental income and capital appreciation.',
    expectedReturn: 12.5,
    durationMonths: 24,
    minimumInvestment: createMoney(1000),
  },
  {
    id: 'opp-002',
    name: 'Tech Startup Portfolio',
    description:
      'Invest in a curated portfolio of promising technology startups in the MENA region. Higher risk with potential for significant returns.',
    expectedReturn: 18.0,
    durationMonths: 36,
    minimumInvestment: createMoney(5000),
  },
  {
    id: 'opp-003',
    name: 'Green Energy Bonds',
    description:
      'Fixed-income securities supporting renewable energy projects. Lower risk with steady returns and positive environmental impact.',
    expectedReturn: 8.5,
    durationMonths: 12,
    minimumInvestment: createMoney(500),
  },
  {
    id: 'opp-004',
    name: 'Islamic Sukuk Fund',
    description:
      'Shariah-compliant investment certificates offering fixed returns. Suitable for conservative investors seeking stable income.',
    expectedReturn: 6.0,
    durationMonths: 18,
    minimumInvestment: createMoney(2000),
  },
];

export async function fetchBalance(): Promise<Balance> {
  await delay();
  return mockBalance;
}

export async function fetchTransactions(): Promise<Transaction[]> {
  await delay();
  return [...mockTransactions].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function fetchOpportunities(): Promise<Opportunity[]> {
  await delay();
  return [...mockOpportunities];
}

export async function fetchOpportunityById(
  id: string
): Promise<Opportunity | null> {
  await delay();
  return mockOpportunities.find((opp) => opp.id === id) ?? null;
}
