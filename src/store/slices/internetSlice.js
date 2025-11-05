import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    isConnected: true,
};

const internetSlice = createSlice({
    name: 'internet',
    initialState,
    reducers: {
        setInternetState: (state, action) => {
            if (action.payload !== state.isConnected) {
                state.isConnected = action.payload
            }
        },
    },
});

export const { setInternetState } = internetSlice.actions

export const isConnectedSelector = state => state.internetContent.isConnected

export default internetSlice.reducer