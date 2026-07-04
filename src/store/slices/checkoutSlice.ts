import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export type PaymentMethodType = 'card' | 'upi' | 'net-banking' | 'wallet' | 'bnpl' | 'cod'
export type PaymentResult = 'success' | 'failed' | 'pending'

export interface CheckoutAddress {
  fullName: string
  line1: string
  city: string
  postalCode: string
  country: string
  phone: string
}

const emptyAddress: CheckoutAddress = {
  fullName: '',
  line1: '',
  city: '',
  postalCode: '',
  country: '',
  phone: '',
}

interface CheckoutState {
  isGuestCheckout: boolean
  shippingAddress: CheckoutAddress
  billingAddress: CheckoutAddress
  billingSameAsShipping: boolean
  paymentMethod: PaymentMethodType
  simulatedResult: PaymentResult
}

const initialState: CheckoutState = {
  isGuestCheckout: false,
  shippingAddress: emptyAddress,
  billingAddress: emptyAddress,
  billingSameAsShipping: true,
  paymentMethod: 'card',
  simulatedResult: 'success',
}

const checkoutSlice = createSlice({
  name: 'checkout',
  initialState,
  reducers: {
    setGuestCheckout(state, action: PayloadAction<boolean>) {
      state.isGuestCheckout = action.payload
    },
    setShippingAddress(state, action: PayloadAction<CheckoutAddress>) {
      state.shippingAddress = action.payload
    },
    setBillingAddress(state, action: PayloadAction<CheckoutAddress>) {
      state.billingAddress = action.payload
    },
    setBillingSameAsShipping(state, action: PayloadAction<boolean>) {
      state.billingSameAsShipping = action.payload
    },
    setPaymentMethod(state, action: PayloadAction<PaymentMethodType>) {
      state.paymentMethod = action.payload
    },
    setSimulatedResult(state, action: PayloadAction<PaymentResult>) {
      state.simulatedResult = action.payload
    },
    resetCheckout() {
      return initialState
    },
  },
})

export const {
  setGuestCheckout,
  setShippingAddress,
  setBillingAddress,
  setBillingSameAsShipping,
  setPaymentMethod,
  setSimulatedResult,
  resetCheckout,
} = checkoutSlice.actions

export default checkoutSlice.reducer
