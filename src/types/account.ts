export type OrderStatus = 'processing' | 'shipped' | 'out-for-delivery' | 'delivered' | 'cancelled'

export interface OrderItem {
  productId: string
  productSlug: string
  name: string
  image: string
  variantLabel: string
  quantity: number
  unitPrice: number
}

export interface Order {
  id: string
  placedAt: string
  status: OrderStatus
  items: OrderItem[]
  subtotal: number
  shipping: number
  tax: number
  total: number
  shippingAddress: Address
  trackingNumber: string
  estimatedDelivery: string
}

export interface Address {
  id: string
  label: string
  fullName: string
  line1: string
  line2?: string
  city: string
  state: string
  postalCode: string
  country: string
  phone: string
  isDefault: boolean
}

export interface PaymentMethod {
  id: string
  brand: 'Visa' | 'Mastercard' | 'Amex'
  last4: string
  expiryMonth: number
  expiryYear: number
  isDefault: boolean
}

export interface AccountNotification {
  id: string
  title: string
  body: string
  createdAt: string
  isRead: boolean
  category: 'order' | 'promotion' | 'account'
}

export interface Coupon {
  id: string
  code: string
  description: string
  discountLabel: string
  expiresAt: string
  isUsed: boolean
}

export interface GiftCard {
  id: string
  code: string
  balance: number
  originalAmount: number
  expiresAt: string
}

export interface WalletTransaction {
  id: string
  label: string
  amount: number
  date: string
  type: 'credit' | 'debit'
}
