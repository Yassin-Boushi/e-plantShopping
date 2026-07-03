import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action) {
      const product = action.payload
      const existing = state.items.find(item => item.id === product.id)
      if (existing) {
        existing.quantity += 1
      } else {
        state.items.push({ ...product, quantity: 1 })
      }
    },
    removeFromCart(state, action) {
      state.items = state.items.filter(item => item.id !== action.payload)
    },
    incrementQuantity(state, action) {
      const item = state.items.find(cart => cart.id === action.payload)
      if (item) {
        item.quantity += 1
      }
    },
    decrementQuantity(state, action) {
      const item = state.items.find(cart => cart.id === action.payload)
      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1
        } else {
          state.items = state.items.filter(cart => cart.id !== action.payload)
        }
      }
    },
    clearCart(state) {
      state.items = []
    },
  },
})

export const { addToCart, removeFromCart, incrementQuantity, decrementQuantity, clearCart } = cartSlice.actions

export const totalItems = state => state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
export const totalPrice = state => state.cart.items.reduce((sum, item) => sum + item.quantity * item.price, 0)
export const selectCartItems = state => state.cart.items

export default cartSlice.reducer
