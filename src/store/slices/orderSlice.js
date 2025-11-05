

import { createAsyncThunk, createSlice, current } from '@reduxjs/toolkit'
import { mandatoryHeadersOption } from '../../utils/mandatoryHeaders'

import { baseUrl, axios } from '../../utils/general'

const fetchOrderDetailsApi = async (orderId, headerOptions = {}) => {
    try {
        const url = `${baseUrl}order/${orderId}`
        const response = await axios.get(url, headerOptions)
        return response.data
    } catch (error) {
        throw error
    }
}

export const fetchOrderDetails = createAsyncThunk(
    'order/fetchOrderDetails',
    async (requestData, { rejectWithValue }) => {
        try {
            let headerOptions = await mandatoryHeadersOption()
            const axiosHeaders = { headers: headerOptions }
            const orderId = requestData.orderId

            const response = await fetchOrderDetailsApi(orderId, axiosHeaders)
            console.log('fetchOrderDetails', response)
            return response.orderDetails
        } catch (error) {
            return rejectWithValue(error.response)
        }
    },
)

const initialState = {
    status: false,
    orderDetails: {},
    selectedOrder: {}
}

const orderSlice = createSlice({
    name: "order",
    initialState,
    reducers: {
        addToEditCart(state, action) {

            const existingIndex = state.orderDetails.products.findIndex((item) => item.variantId + item.productId + item.sellerName === action.payload.variantId + action.payload.productId + action.payload.sellerName)
            if (existingIndex >= 0) {
                state.orderDetails.products[existingIndex] = {
                    ...state.orderDetails.products[existingIndex],
                    quantity: state.orderDetails.products[existingIndex].quantity ? state.orderDetails.products[existingIndex].quantity + 1 : 1,
                }
            }
        },
        decreaseEditCart(state, action) {
            const itemIndex = state.orderDetails.products.findIndex((item) => item.productId + item.sellerName + item.variantId === action.payload.productId + action.payload.sellerName + action.payload.variantId)

            if (state.orderDetails.products[itemIndex].quantity > 1) {
                state.orderDetails.products[itemIndex].quantity -= 1
            } else if (state.orderDetails.products[itemIndex].quantity === 1) {
                const nextCartItems = state.orderDetails.products.filter((item) => item.productId + item.sellerName === action.payload.productId + action.payload.sellerName)
                state.orderDetails.products = nextCartItems
            }
        },
        removeFromEditCart(state, action) {
            const nextCartItems = state.orderDetails.products.filter((item) => item.productId + item.sellerName + item.variantId !== action.payload.productId + action.payload.sellerName + action.payload.variantId)
            state.orderDetails.products = nextCartItems
        },
        getEditTotals(state, action) {
            let { total, quantity } = state.orderDetails?.products.reduce(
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
            state.orderDetails.subTotalAmount = total
            state.orderDetails.totalAmount = total
            state.orderDetails.noOfItems = quantity
        },
        clearEditCart(state, action) {
            state.orderDetails = {}
        },
        addSelectedOrder(state, action) {
            state.selectedOrder = action.payload
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchOrderDetails.fulfilled, (state, action) => {
                return (state = {
                    ...state,
                    status: false,
                    orderDetails: action.payload
                })
            })
            .addCase(fetchOrderDetails.rejected, (state, action) => {
                return (state = {
                    ...state,
                    status: false
                })
            })
            .addCase(fetchOrderDetails.pending, (state) => {
                return (state = {
                    ...state,
                    status: true
                })
            })
    }
})

export const { addToEditCart, decreaseEditCart, removeFromEditCart, getEditTotals, clearEditCart, addSelectedOrder } =
    orderSlice.actions

export default orderSlice.reducer
