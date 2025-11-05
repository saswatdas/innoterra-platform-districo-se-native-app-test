import { createAsyncThunk, createSlice, current } from '@reduxjs/toolkit'
import { fetchProductsApi, fetchSearchProductsApi } from '../Apis/product'
import { getState } from '../../utils/injectStore'
import { useDispatch, useSelector } from 'react-redux'
import { mandatoryHeadersOption } from '../../utils/mandatoryHeaders'


export const fetchProducts = createAsyncThunk(
  'product/fetchProducts',
  async (requestData, { rejectWithValue }) => {
    try {
      let headerOptions = await mandatoryHeadersOption()
      const axiosHeaders = { headers: headerOptions }

      const response = await fetchProductsApi(requestData, axiosHeaders)
      const cartItem = getState().cart.cartItems
      const productData = [...response.products]
      cartItem.map(elem => {
        const existingPrdouctIndex = productData.findIndex((item) => item.productId + item.sellerName === elem.productId + elem.sellerName)
        if (existingPrdouctIndex >= 0) {
          if (elem.variantId && productData[existingPrdouctIndex].variants && productData[existingPrdouctIndex].variants.length > 0) {
            const existingPrdouctVariantIndex = productData[existingPrdouctIndex].variants.findIndex((item) => item.variantId === elem.variantId)
            console.log('existingPrdouctVariantIndex', existingPrdouctVariantIndex)
            if (existingPrdouctVariantIndex >= 0) {
              productData[existingPrdouctIndex].variants[existingPrdouctVariantIndex] = {
                ...productData[existingPrdouctIndex].variants[existingPrdouctVariantIndex],
                quantity: elem.quantity
              }
              if (productData[existingPrdouctIndex].defaultVariant.variantId === productData[existingPrdouctIndex].variants[existingPrdouctVariantIndex].variantId) {
                productData[existingPrdouctIndex].defaultVariant = {
                  ...productData[existingPrdouctIndex].defaultVariant,
                  quantity: elem.quantity
                }
              }
            }
          } else {
            productData[existingPrdouctIndex] = {
              ...productData[existingPrdouctIndex],
              quantity: elem.quantity
            }
          }

        }
      })
      //console.log('cartItem', cartItem)
      return productData
    } catch (error) {
      return rejectWithValue(error.response)
    }
  },
)

export const fetchSearchProducts = createAsyncThunk(
  'product/fetchSearchProducts',
  async (requestData, { rejectWithValue }) => {
    try {
      let headerOptions = await mandatoryHeadersOption()
      const axiosHeaders = { headers: headerOptions }
      const response = await fetchSearchProductsApi(requestData, axiosHeaders)
      return response.products
    } catch (error) {
      return rejectWithValue(error.response)
    }
  },
)

const initialState = {
  products: [],
  status: false,
  selectedProduct: {},
  searchData: [],
  productSearchStatus: false
}


const productSlice = createSlice({
  name: 'product',
  initialState: initialState,
  reducers: {
    addProducts: (state, action) => {
      if (action.payload.variantId) {
        const existingPrdouctIndex = state.products.findIndex((item) => item.productId + item.sellerName === action.payload.productId + action.payload.sellerName)
        if (existingPrdouctIndex >= 0) {
          const existingPrdouctVariantIndex = state.products[existingPrdouctIndex].variants.findIndex((item) => item.variantId === action.payload.variantId)
          if (existingPrdouctVariantIndex >= 0) {
            state.products[existingPrdouctIndex].variants[existingPrdouctVariantIndex] = {
              ...state.products[existingPrdouctIndex].variants[existingPrdouctVariantIndex],
              quantity: state.products[existingPrdouctIndex].variants[existingPrdouctVariantIndex].quantity ? state.products[existingPrdouctIndex].variants[existingPrdouctVariantIndex].quantity + 1 : 1,
            }
            if (state.products[existingPrdouctIndex].defaultVariant.variantId === state.products[existingPrdouctIndex].variants[existingPrdouctVariantIndex].variantId) {
              state.products[existingPrdouctIndex].defaultVariant = {
                ...state.products[existingPrdouctIndex].defaultVariant,
                quantity: state.products[existingPrdouctIndex].defaultVariant.quantity ? state.products[existingPrdouctIndex].defaultVariant.quantity + 1 : 1
              }
            }
            state.selectedProduct = state.products[existingPrdouctIndex]
          }
        }
      } else {
        const existingIndex = state.products.findIndex((item) => item.productId + item.sellerName === action.payload.productId + action.payload.sellerName)

        if (existingIndex >= 0) {
          if (state.products[existingIndex].defaultVariant && state.products[existingIndex].variants.length) {
            const existingPrdouctVariantIndex = state.products[existingIndex].variants.findIndex((item) => item.variantId === action.payload.defaultVariant.variantId)
            state.products[existingIndex].variants[existingPrdouctVariantIndex] = {
              ...state.products[existingIndex].variants[existingPrdouctVariantIndex],
              quantity: state.products[existingIndex].variants[existingPrdouctVariantIndex].quantity ? state.products[existingIndex].variants[existingPrdouctVariantIndex].quantity + 1 : 1,
            }
            if (state.products[existingIndex].defaultVariant.variantId === action.payload.defaultVariant.variantId) {
              state.products[existingIndex].defaultVariant = {
                ...state.products[existingIndex].defaultVariant,
                quantity: state.products[existingIndex].defaultVariant.quantity ? state.products[existingIndex].defaultVariant.quantity + 1 : 1,
              }
            }
          } else {
            state.products[existingIndex] = {
              ...state.products[existingIndex],
              quantity: state.products[existingIndex].quantity ? state.products[existingIndex].quantity + 1 : 1,
            }
          }
        }
      }
    },
    decrementProduct: (state, action) => {
      if (action.payload.variantId) {
        const existingPrdouctIndex = state.products.findIndex((item) => item.productId + item.sellerName === action.payload.productId + action.payload.sellerName)
        if (existingPrdouctIndex >= 0) {
          const existingPrdouctVariantIndex = state.products[existingPrdouctIndex].variants.findIndex((item) => item.variantId === action.payload.variantId)
          if (existingPrdouctVariantIndex >= 0) {
            state.products[existingPrdouctIndex].variants[existingPrdouctVariantIndex] = {
              ...state.products[existingPrdouctIndex].variants[existingPrdouctVariantIndex],
              quantity: state.products[existingPrdouctIndex].variants[existingPrdouctVariantIndex].quantity ? state.products[existingPrdouctIndex].variants[existingPrdouctVariantIndex].quantity - 1 : 0,
            }
            if (state.products[existingPrdouctIndex].defaultVariant.variantId === state.products[existingPrdouctIndex].variants[existingPrdouctVariantIndex].variantId) {
              state.products[existingPrdouctIndex].defaultVariant = {
                ...state.products[existingPrdouctIndex].defaultVariant,
                quantity: state.products[existingPrdouctIndex].defaultVariant.quantity ? state.products[existingPrdouctIndex].defaultVariant.quantity - 1 : 0
              }
            }
            state.selectedProduct = state.products[existingPrdouctIndex]
          }
        }
      } else {
        const existingIndex = state.products.findIndex((item) => item.productId + item.sellerName === action.payload.productId + action.payload.sellerName)
        if (existingIndex >= 0) {
          if (state.products[existingIndex].defaultVariant && state.products[existingIndex].variants.length) {
            const existingPrdouctVariantIndex = state.products[existingIndex].variants.findIndex((item) => item.variantId === action.payload.defaultVariant.variantId)
            state.products[existingIndex].variants[existingPrdouctVariantIndex] = {
              ...state.products[existingIndex].variants[existingPrdouctVariantIndex],
              quantity: state.products[existingIndex].variants[existingPrdouctVariantIndex].quantity ? state.products[existingIndex].variants[existingPrdouctVariantIndex].quantity - 1 : 0,
            }
            if (state.products[existingIndex].defaultVariant.variantId === action.payload.defaultVariant.variantId) {
              state.products[existingIndex].defaultVariant = {
                ...state.products[existingIndex].defaultVariant,
                quantity: state.products[existingIndex].defaultVariant.quantity ? state.products[existingIndex].defaultVariant.quantity - 1 : 0,
              }
            }
          } else {
            state.products[existingIndex] = {
              ...state.products[existingIndex],
              quantity: state.products[existingIndex].quantity ? state.products[existingIndex].quantity - 1 : 0,
            }
          }
        }
      }
    },
    removeFromCartProduct: (state, action) => {
      const existingIndex = state.products.findIndex((item) => item.productId + item.sellerName === action.payload.productId + action.payload.sellerName)
      if (existingIndex >= 0) {
        state.products[existingIndex] = {
          ...state.products[existingIndex],
          quantity: 0
        }
      }
    },
    moreProducts: (state, action) => {
      //console.log('moreProducts', action)
      state.products = [...state.products, ...action.payload]
    },
    clearProducts: (state, action) => {
      state.products = []
    },
    selectProduct: (state, action) => {
      state.selectedProduct = action.payload
    },
    addProductsQtyForEdit: (state, action) => {
      state.products = action.payload
    },
    clearSearchData: (state, action) => {
      state.searchData = []
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.fulfilled, (state, action) => {
        return (state = {
          ...state,
          status: false,
          products: action.payload,

        })
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        return (state = {
          ...state,
          status: false
        })
      })
      .addCase(fetchProducts.pending, (state) => {
        return (state = {
          ...state,
          status: true
        })
      })
      .addCase(fetchSearchProducts.fulfilled, (state, action) => {
        return (state = {
          ...state,
          productSearchStatus: false,
          searchData: action.payload
        })
      })
      .addCase(fetchSearchProducts.rejected, (state, action) => {
        return (state = {
          ...state,
          productSearchStatus: false
        })
      })
      .addCase(fetchSearchProducts.pending, (state) => {
        return (state = {
          ...state,
          productSearchStatus: true
        })
      })
  }
})


export const { addProducts, decrementProduct, removeFromCartProduct, moreProducts, clearProducts, selectProduct, addProductsQtyForEdit, clearSearchData } = productSlice.actions

export default productSlice.reducer
