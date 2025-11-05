

import { createAsyncThunk, createSlice, current } from '@reduxjs/toolkit'
import { mandatoryHeadersOption } from '../../utils/mandatoryHeaders'
import { getState } from '../../utils/injectStore'
import { baseUrl, axios } from '../../utils/general'


const fetchLastMinuteItemsApi = async (customerId, headerOptions = {}) => {
    try {
        const url = `${baseUrl}order/frequently-bought-items?customerId=${customerId}`
        const response = await axios.get(url, headerOptions)
        return response.data
    } catch (error) {
        throw error
    }
}

const fetchDeliverySlotApi = async (headerOptions = {}) => {
    try {
        const url = `${baseUrl}delivery-slot`
        const response = await axios.get(url, headerOptions)
        return response.data
    } catch (error) {
        throw error
    }
}

export const fetchLastMinuteItems = createAsyncThunk(
    'commonOrder/fetchLastMinuteItems',
    async (requestData, { rejectWithValue }) => {
        try {
            let headerOptions = await mandatoryHeadersOption()
            const axiosHeaders = { headers: headerOptions }
            const customerId = requestData.customerId
            const response = await fetchLastMinuteItemsApi(customerId, axiosHeaders)
            //console.log('response --------------------->>', response)

            const cartItem = getState().cart.cartItems
            const productData = [...response.frequentlyBoughtItems]
            cartItem.map(elem => {
                if (elem.variantId) {
                    const existingPrdouctIndex = productData.findIndex((item) => item.productId + item.sellerName + item.variantId === elem.productId + elem.sellerName + elem.variantId)
                    if (existingPrdouctIndex > -1) {
                        productData[existingPrdouctIndex] = {
                            ...productData[existingPrdouctIndex],
                            quantity: elem.quantity
                        }
                    }
                } else {
                    const existingPrdouctIndex = productData.findIndex((item) => !item.variantId && (item.productId + item.sellerName === elem.productId + elem.sellerName))
                    if (existingPrdouctIndex > -1) {
                        productData[existingPrdouctIndex] = {
                            ...productData[existingPrdouctIndex],
                            quantity: elem.quantity
                        }
                    }
                }
            })
            return productData
        } catch (error) {
            return rejectWithValue(error.response)
        }
    },
)

export const fetchDeliverySlot = createAsyncThunk(
    'commonOrder/deliverySlot',
    async (requestData, { rejectWithValue }) => {
        try {
            let headerOptions = await mandatoryHeadersOption()
            const axiosHeaders = { headers: headerOptions }

            const response = await fetchDeliverySlotApi(axiosHeaders)
            return response.deliverySlot
        } catch (error) {
            console.log('error', error)
            return rejectWithValue(error.response)
        }
    },
)

const initialState = {
    lastMinuteItem: [],
    lastMinuteItemStatus: false,
    deliverySlot: [],
    deliverySlotStatus: false
}

const commonOrderSlice = createSlice({
    name: "commonOrder",
    initialState,
    reducers: {
        addFrequentProducts: (state, action) => {
            if (action.payload.variantId) {
                const existingPrdouctIndex = state.lastMinuteItem.findIndex((item) => item.productId + item.sellerName + item.variantId === action.payload.productId + action.payload.sellerName + action.payload.variantId)
                if (existingPrdouctIndex >= 0) {
                    state.lastMinuteItem[existingPrdouctIndex] = {
                        ...state.lastMinuteItem[existingPrdouctIndex],
                        quantity: state.lastMinuteItem[existingPrdouctIndex].quantity ? state.lastMinuteItem[existingPrdouctIndex].quantity + 1 : 1,
                    }
                }
            } else {
                const existingIndex = state.lastMinuteItem.findIndex((item) => !item.variantId && (item.productId + item.sellerName === action.payload.productId + action.payload.sellerName))

                if (existingIndex >= 0) {
                    state.lastMinuteItem[existingIndex] = {
                        ...state.lastMinuteItem[existingIndex],
                        quantity: state.lastMinuteItem[existingIndex].quantity ? state.lastMinuteItem[existingIndex].quantity + 1 : 1
                    }
                }
            }
        },
        decrementFreqentProduct: (state, action) => {
            if (action.payload.variantId) {
                const existingPrdouctIndex = state.lastMinuteItem.findIndex((item) => item.productId + item.sellerName + item.variantId === action.payload.productId + action.payload.sellerName + action.payload.variantId)
                if (existingPrdouctIndex >= 0) {
                    state.lastMinuteItem[existingPrdouctIndex] = {
                        ...state.lastMinuteItem[existingPrdouctIndex],
                        quantity: state.lastMinuteItem[existingPrdouctIndex].quantity ? state.lastMinuteItem[existingPrdouctIndex].quantity - 1 : 0,
                    }
                }
            } else {
                const existingIndex = state.lastMinuteItem.findIndex((item) => !item.variantId && (item.productId + item.sellerName === action.payload.productId + action.payload.sellerName))
                if (existingIndex >= 0) {
                    state.lastMinuteItem[existingIndex] = {
                        ...state.lastMinuteItem[existingIndex],
                        quantity: state.lastMinuteItem[existingIndex].quantity ? state.lastMinuteItem[existingIndex].quantity - 1 : 0
                    }
                }
            }
        },
        removeFromFreqentProduct(state, action) {
            const addItem = { ...action.payload }
            if (addItem.variantId) {
              const deleteIndex = state.lastMinuteItem.findIndex(item => item.variantId && (item.productId + item.sellerName + item.variantId === addItem.productId + addItem.sellerName + addItem.variantId))
              if (deleteIndex > -1) {
                state.lastMinuteItem[deleteIndex] = {
                    ...state.lastMinuteItem[deleteIndex],
                    quantity: state.lastMinuteItem[deleteIndex].quantity = 0
                }
              }
            } else {
              const deleteIndex = state.lastMinuteItem.findIndex(item => !item.variantId && (item.productId + item.sellerName === addItem.productId + addItem.sellerName))
              if (deleteIndex > -1) {
                state.lastMinuteItem[deleteIndex] = {
                    ...state.lastMinuteItem[deleteIndex],
                    quantity: state.lastMinuteItem[deleteIndex].quantity = 0
                }
              }
            }
          },
        clearFreqentProduct: (state, action) => {
            state.lastMinuteItem = []
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchLastMinuteItems.fulfilled, (state, action) => {
                return (state = {
                    ...state,
                    lastMinuteItemStatus: false,
                    lastMinuteItem: action.payload
                })
            })
            .addCase(fetchLastMinuteItems.rejected, (state, action) => {
                return (state = {
                    ...state,
                    lastMinuteItemStatus: false
                })
            })
            .addCase(fetchLastMinuteItems.pending, (state) => {
                return (state = {
                    ...state,
                    lastMinuteItemStatus: true
                })
            })
            .addCase(fetchDeliverySlot.fulfilled, (state, action) => {
                return (state = {
                    ...state,
                    deliverySlotStatus: false,
                    deliverySlot: action.payload
                })
            })
            .addCase(fetchDeliverySlot.rejected, (state, action) => {
                return (state = {
                    ...state,
                    deliverySlot: []
                })
            })
            .addCase(fetchDeliverySlot.pending, (state) => {
                return (state = {
                    ...state,
                    deliverySlotStatus: true
                })
            })
    }
})

export const { addFrequentProducts, decrementFreqentProduct, removeFromFreqentProduct, clearFreqentProduct } =
    commonOrderSlice.actions

export default commonOrderSlice.reducer
