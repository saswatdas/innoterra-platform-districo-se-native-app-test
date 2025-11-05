import { createStore, combineReducers, applyMiddleware } from 'redux'
import thunk from 'redux-thunk'
import { persistStore, persistReducer } from 'redux-persist'
//import { AsyncStorage } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createLogger } from 'redux-logger'
import { userDevice, userRolesAndGroups, /* userGeography, */ lastLoggedInUserEmailOrNumber } from './reducer/userDetailReducer'
import { commonReducer } from './reducer/signedInUserReducer'

const rootReducer = combineReducers({
  commonReducer,
  userDevice,
  userRolesAndGroups,
  lastLoggedInUserEmailOrNumber
})

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  timeout: null,
  blacklist: ['farmer']
}

const persistedReducer = persistReducer(persistConfig, rootReducer)

// global.variables.storeInitialized = false
// const pSCB = async () => {
//   console.log('redux store restored, time = ', (new Date()).toString())
//   const state = store.getState()
//   const userDeviceDetails = getDeviceSidFromStore()
//   console.log('redux store restored 2, time = ', (new Date()).toString(), ', userDeviceDetails = ', userDeviceDetails)
//   global.variables.storeInitialized = true
// }

const middleware = [thunk]

if (process.env.NODE_ENV !== 'production') {
  middleware.push(createLogger())
}

export const store = createStore(persistedReducer, applyMiddleware(...middleware))
export const persistor = persistStore(store)
