import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action) {
      const product = action.payload
      const existing = state.items.find(item => item.id === product.id)
      if (existing) {
        existing.quantity += 1
      } else {
        state.items.push({ ...product, quantity: 1 })
      }
    },
    removeItem(state, action) {
      state.items = state.items.filter(item => item.id !== action.payload)
    },
    updateQuantity(state, action) {
      const { id, quantity } = action.payload
      const item = state.items.find(cart => cart.id === id)
      if (!item) return
      if (quantity < 1) {
        state.items = state.items.filter(cart => cart.id !== id)
      } else {
        item.quantity = quantity
      }
    },
    clearCart(state) {
      state.items = []
    },
  },
})

export const { addItem, removeItem, updateQuantity, clearCart } = cartSlice.actions

export const totalItems = state => state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
export const totalPrice = state => state.cart.items.reduce((sum, item) => sum + item.quantity * item.price, 0)
export const selectCartItems = state => state.cart.items

export default cartSlice.reducer
