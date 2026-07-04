import type { AccountNotification, Coupon, GiftCard, PaymentMethod, WalletTransaction } from '@/types/account'
import { daysAgo } from '@/mocks/generators/random'

export const paymentMethods: PaymentMethod[] = [
  { id: 'pm-1', brand: 'Visa', last4: '4242', expiryMonth: 9, expiryYear: 2027, isDefault: true },
  { id: 'pm-2', brand: 'Amex', last4: '1005', expiryMonth: 3, expiryYear: 2026, isDefault: false },
]

export const notifications: AccountNotification[] = [
  {
    id: 'notif-1',
    title: 'Your order has shipped',
    body: 'ORD-10556 is on its way and should arrive within 3 business days.',
    createdAt: daysAgo(1),
    isRead: false,
    category: 'order',
  },
  {
    id: 'notif-2',
    title: 'A rare release just dropped',
    body: 'Amber Reliquary is back in stock — limited to 200 bottles.',
    createdAt: daysAgo(3),
    isRead: false,
    category: 'promotion',
  },
  {
    id: 'notif-3',
    title: 'Your password was changed',
    body: 'If this wasn’t you, please contact support immediately.',
    createdAt: daysAgo(14),
    isRead: true,
    category: 'account',
  },
  {
    id: 'notif-4',
    title: 'Order delivered',
    body: 'ORD-10510 was delivered. We hope you love it.',
    createdAt: daysAgo(20),
    isRead: true,
    category: 'order',
  },
]

export const coupons: Coupon[] = [
  {
    id: 'coupon-1',
    code: 'WELCOME15',
    description: '15% off your first order',
    discountLabel: '15% OFF',
    expiresAt: daysAgo(-30),
    isUsed: false,
  },
  {
    id: 'coupon-2',
    code: 'ATELIER-VIP',
    description: 'Free shipping on any order',
    discountLabel: 'FREE SHIPPING',
    expiresAt: daysAgo(-10),
    isUsed: false,
  },
  {
    id: 'coupon-3',
    code: 'SUMMER10',
    description: '10% off seasonal collection',
    discountLabel: '10% OFF',
    expiresAt: daysAgo(5),
    isUsed: true,
  },
]

export const giftCards: GiftCard[] = [
  { id: 'gc-1', code: 'MN-GIFT-88DK', balance: 75, originalAmount: 100, expiresAt: daysAgo(-200) },
]

export const walletTransactions: WalletTransaction[] = [
  { id: 'wt-1', label: 'Refund — ORD-10402', amount: 42, date: daysAgo(30), type: 'credit' },
  { id: 'wt-2', label: 'Redeemed on ORD-10510', amount: 20, date: daysAgo(21), type: 'debit' },
  { id: 'wt-3', label: 'Referral bonus', amount: 25, date: daysAgo(60), type: 'credit' },
]

export const loyalty = {
  points: 1240,
  tier: 'Gold' as const,
  nextTier: 'Platinum' as const,
  pointsToNextTier: 760,
  rewards: [
    { id: 'reward-1', title: '$10 Off', pointsCost: 500 },
    { id: 'reward-2', title: 'Free Discovery Set', pointsCost: 800 },
    { id: 'reward-3', title: '$25 Off', pointsCost: 1200 },
    { id: 'reward-4', title: 'Early Access Pass', pointsCost: 2000 },
  ],
}
