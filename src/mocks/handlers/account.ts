import { orders } from '@/mocks/fixtures/orders'
import { addresses } from '@/mocks/fixtures/addresses'
import {
  paymentMethods,
  notifications,
  coupons,
  giftCards,
  walletTransactions,
  loyalty,
} from '@/mocks/fixtures/account'
import { sleep } from '@/lib/utils'

const MOCK_LATENCY_MS = 500

export async function getOrders() {
  await sleep(MOCK_LATENCY_MS)
  return orders
}

export async function getOrderById(id: string) {
  await sleep(MOCK_LATENCY_MS)
  return orders.find((order) => order.id === id) ?? null
}

export async function getAddresses() {
  await sleep(400)
  return addresses
}

export async function getPaymentMethods() {
  await sleep(400)
  return paymentMethods
}

export async function getNotifications() {
  await sleep(400)
  return notifications
}

export async function getCoupons() {
  await sleep(400)
  return coupons
}

export async function getGiftCards() {
  await sleep(400)
  return giftCards
}

export async function getWalletTransactions() {
  await sleep(400)
  return walletTransactions
}

export async function getLoyaltyStatus() {
  await sleep(400)
  return loyalty
}
