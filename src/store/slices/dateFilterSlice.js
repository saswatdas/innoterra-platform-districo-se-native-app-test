import { createAsyncThunk, createSlice, current } from '@reduxjs/toolkit'

const initialState = {
    fromDate: null,
    toDate: null
}


const dateFilterSilce = createSlice({
    name: 'dateFilter',
    initialState: initialState,
    reducers: {
        setDateFilter: (state, action) => {
            state.fromDate = action.payload.fromDate
            state.toDate = action.payload.toDate
        }
    }
})


export const { setDateFilter } = dateFilterSilce.actions

export default dateFilterSilce.reducer
