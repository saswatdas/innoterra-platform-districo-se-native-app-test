

import { createAsyncThunk, createSlice, current } from '@reduxjs/toolkit'


const initialState = {
  cartItems: [],
  cartTotalQuantity: 0,
  cartTotalAmount: 0,
  status: false
}

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
      const addItem = { ...action.payload }
      //console.log('addItem', addItem)
      if (addItem.variantId) {
        const exIndex = state.cartItems.findIndex(item => item.variantId && (item.productId + item.sellerName + item.variantId === addItem.productId + addItem.sellerName + addItem.variantId))
        if (exIndex > -1) {
          state.cartItems[exIndex] = {
            ...state.cartItems[exIndex],
            quantity: state.cartItems[exIndex].quantity + 1
          }
        } else {
          const temPayload = { ...addItem, quantity: 1 }
          state.cartItems.push(temPayload)
        }
      } else {
        const exIndex = state.cartItems.findIndex(item => !item.variantId && (item.productId + item.sellerName === addItem.productId + addItem.sellerName))
        if (exIndex > -1) {
          state.cartItems[exIndex] = {
            ...state.cartItems[exIndex],
            quantity: state.cartItems[exIndex].quantity + 1
          }
        } else {
          const temPayload = { ...addItem, quantity: 1 }
          state.cartItems.push(temPayload)
        }
      }
    },
    decreaseCart(state, action) {
      const addItem = { ...action.payload }
      if (addItem.variantId) {
        const exIndex = state.cartItems.findIndex(item => item.variantId && (item.productId + item.sellerName + item.variantId === addItem.productId + addItem.sellerName + addItem.variantId))
        if (exIndex > -1) {
          if (state.cartItems[exIndex].quantity > 1) {
            state.cartItems[exIndex].quantity -= 1
          }
        }
      } else {
        const exIndex = state.cartItems.findIndex(item => !item.variantId && (item.productId + item.sellerName === addItem.productId + addItem.sellerName))
        if (exIndex > -1) {
          if (state.cartItems[exIndex].quantity > 1) {
            state.cartItems[exIndex].quantity -= 1
          }
        }
      }
    },
    removeFromCart(state, action) {
      const addItem = { ...action.payload }
      if (addItem.variantId) {
        const deleteIndex = state.cartItems.findIndex(item => item.variantId && (item.productId + item.sellerName + item.variantId === addItem.productId + addItem.sellerName + addItem.variantId))
        if (deleteIndex > -1) {
          state.cartItems.splice(deleteIndex, 1)
        }
      } else {
        const deleteIndex = state.cartItems.findIndex(item => !item.variantId && (item.productId + item.sellerName === addItem.productId + addItem.sellerName))
        if (deleteIndex > -1) {
          state.cartItems.splice(deleteIndex, 1)
        }
      }
    },
    getTotals(state, action) {
      let { total, quantity } = state.cartItems.reduce(
        (cartTotal, cartItem) => {
          const { productPrice, quantity } = cartItem
          const itemTotal = productPrice * quantity
          cartTotal.total += itemTotal
          cartTotal.quantity += quantity
          return cartTotal
        },
        {
          total: 0,
          quantity: 0,
        }
      )
      total = parseFloat(total.toFixed(2))
      state.cartTotalQuantity = quantity
      state.cartTotalAmount = total
    },
    clearCart(state, action) {
      state.cartItems = []
    },
    addProductsToCartFromDetailsCart(state, action) {
      state.cartItems = action.payload
    }
  }
})

export const { addToCart, decreaseCart, removeFromCart, getTotals, clearCart, addProductsToCartFromDetailsCart } =
  cartSlice.actions

export default cartSlice.reducer
