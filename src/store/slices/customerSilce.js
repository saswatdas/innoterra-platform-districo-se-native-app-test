

import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    selectedCustomerForOrder: {}
}

const customer = createSlice({
    name: "customer",
    initialState,
    reducers: {
        addSelectedCustomerForOrder(state, action) {
            state.selectedCustomerForOrder = { ...action.payload }
        },
        clearSelectedCustomerForOrder(state, action) {
            state.selectedCustomerForOrder = {}
        }
    }
})

export const { addSelectedCustomerForOrder, clearSelectedCustomerForOrder } = customer.actions

export default customer.reducer
