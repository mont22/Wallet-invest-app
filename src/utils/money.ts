import { Balance, Currency, Money } from '../types';

const HALALAS_PER_SAR = 100;
const DEFAULT_CURRENCY: Currency = 'SAR';

const currencyFormatter = new Intl.NumberFormat('en-SA', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatMoney(money: Money): string {
  const value = money.amount / HALALAS_PER_SAR;
  return `${currencyFormatter.format(value)} ${money.currency}`;
}

export function createMoney(
  decimalValue: number,
  currency: Currency = DEFAULT_CURRENCY
): Money {
  return {
    amount: Math.round(decimalValue * HALALAS_PER_SAR),
    currency,
  };
}

export function createMoneyFromHalalas(
  halalas: number,
  currency: Currency = DEFAULT_CURRENCY
): Money {
  return { amount: halalas, currency };
}

function assertSameCurrency(a: Money, b: Money): void {
  if (a.currency !== b.currency) {
    throw new Error(
      `Currency mismatch: cannot operate on ${a.currency} and ${b.currency}`
    );
  }
}

export function addMoney(a: Money, b: Money): Money {
  assertSameCurrency(a, b);
  return { amount: a.amount + b.amount, currency: a.currency };
}

export function subtractMoney(a: Money, b: Money): Money {
  assertSameCurrency(a, b);
  return { amount: a.amount - b.amount, currency: a.currency };
}

export function hasSufficientFunds(available: Money, required: Money): boolean {
  assertSameCurrency(available, required);
  return available.amount >= required.amount;
}

export function computeTotalBalance(balance: Balance): Money {
  return addMoney(balance.available, balance.invested);
}
