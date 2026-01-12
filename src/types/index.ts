export type Currency = 'SAR';

export interface Money {
  readonly amount: number;
  readonly currency: Currency;
}

export interface Balance {
  readonly available: Money;
  readonly invested: Money;
}

export type TransactionType = 'DEPOSIT' | 'INVEST';

export interface Transaction {
  readonly id: string;
  readonly type: TransactionType;
  readonly amount: Money;
  readonly createdAt: string;
}

export interface Opportunity {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly expectedReturn: number;
  readonly durationMonths: number;
  readonly minimumInvestment: Money;
}
