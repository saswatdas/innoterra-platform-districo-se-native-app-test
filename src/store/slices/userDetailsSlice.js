

import { createAsyncThunk, createSlice, current } from '@reduxjs/toolkit'


const initialState = {
    marketPlaceSettings:{},
    userDetails: {},
    isOnboardingComplete: false,
    isDeviceIdUpdated: false
}

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        addUserToStore(state, action) {
            state.userDetails = action.payload
        },
        setOnBoardingCompete(state, action) {
            state.isOnboardingComplete = action.payload
        },
        clearUser(state, action) {
            state.userDetails = {}
        },
        setDeviceIdUpdated(state, action) {
            state.isDeviceIdUpdated = action.payload
        },
        addUserSEToSMStore(state, action) {
            state.userDetails = { ...state.userDetails, selected_se: action.payload }
        },
        addMarkPlaceSettingsToStore(state, action) {
            state.marketPlaceSettings = action.payload
        },
        clearMarketPlaceSettings(state, action) {
            state.marketPlaceSettings = {}
        }
    }
})

export const { addUserToStore, setOnBoardingCompete, clearUser, setDeviceIdUpdated, addUserSEToSMStore, addMarkPlaceSettingsToStore, clearMarketPlaceSettings } = userSlice.actions

export default userSlice.reducer
