import { persistStore, persistReducer } from 'redux-persist'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { combineReducers, configureStore } from '@reduxjs/toolkit'
import { commonApi } from '../api/CommonServices'
import { leadApi } from '../api/LeadServices'
import { customerApi } from '../api/CustomerServices'
import { masterApi } from '../api/MasterServices'
import { categoryApi } from '../api/product'
import { cartItemsApi } from '../api/Cart'
import cartReducer, { getTotals } from './slices/addToCartSlice'
import customerReducer from './slices/customerSilce'
import { setupListeners } from '@reduxjs/toolkit/query'
import { visitApi } from '../api/VisitServices'
import { orderApi } from '../api/OrderServices'
import { paymentsApi } from '../api/payments'
import { loginApi } from '../api/login'
import productReducer from './slices/productSlice'
import productCategoryReducer from './slices/productCategorySlice'
import orderReducer from './slices/orderSlice'
import dateFilterReducer from './slices/dateFilterSlice'
import commonOrderReducer from './slices/commonOrderSlice'
import userReducer from './slices/userDetailsSlice'
import internetReducer from './slices/internetSlice'

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
}

const combinedReducer = combineReducers({
  cart: cartReducer,
  customer: customerReducer,
  product: productReducer,
  order: orderReducer,
  productCategory: productCategoryReducer,
  dateFilter: dateFilterReducer,
  commonOrder: commonOrderReducer,
  user:userReducer,
  internetContent: internetReducer,
  [commonApi.reducerPath]: commonApi.reducer,
  [leadApi.reducerPath]: leadApi.reducer,
  [customerApi.reducerPath]: customerApi.reducer,
  [masterApi.reducerPath]: masterApi.reducer,
  [categoryApi.reducerPath]: categoryApi.reducer,
  [cartItemsApi.reducerPath]: cartItemsApi.reducer,
  [visitApi.reducerPath]: visitApi.reducer,
  [orderApi.reducerPath]: orderApi.reducer,
  [paymentsApi.reducerPath]: paymentsApi.reducer,
  [loginApi.reducerPath]: loginApi.reducer
})

const rootReducer = (state, action) => {
  return combinedReducer(state, action)
}

const persistedReducer = persistReducer(persistConfig, combinedReducer)

export const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware => getDefaultMiddleware({ immutableCheck: false, serializableCheck: false }).concat([
    commonApi.middleware,
    leadApi.middleware,
    customerApi.middleware,
    masterApi.middleware,
    categoryApi.middleware,
    cartItemsApi.middleware,
    visitApi.middleware,
    orderApi.middleware,
    paymentsApi.middleware,
    loginApi.middleware
  ])
})

setupListeners(store.dispatch)

export const persistor = persistStore(store)
