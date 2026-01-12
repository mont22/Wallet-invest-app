# Wallet & Investment App

A simple React Native app for managing a wallet and making investments. Built with Expo, TypeScript, and Redux Toolkit.

## Getting Started

```bash
npm install
npm start
```

Press `i` for iOS or `a` for Android.

## Project Structure

```
src/
├── api/          # Mock API with fake network delays
├── components/   # Reusable UI components
├── navigation/   # React Navigation setup
├── screens/      # Home, Wallet, OpportunityDetails
├── store/        # Redux slices for wallet & opportunities
├── types/        # TypeScript types
└── utils/        # Money & date helpers
```

## Key Features

- View balance (available + invested)
- Browse investment opportunities
- Make investments with balance validation
- Transaction history

## Tech Decisions

**Redux Toolkit** - Chose this because balance and transactions are shared across multiple screens. The invest action updates multiple things at once (balance, transactions), so having it in a reducer keeps everything in sync.

**Money as integers** - All money is stored in halalas (1 SAR = 100 halalas) to avoid floating-point bugs. We only convert to decimals when displaying.

```typescript
// 85.50 SAR stored as:
{ amount: 8550, currency: 'SAR' }
```

**Computed total balance** - Instead of storing total separately, we calculate it from available + invested. Less state to keep in sync.

## Stack

- Expo 54
- React Native 0.81
- TypeScript
- Redux Toolkit
- React Navigation 7
