import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { rawBaseQuery } from '../utils/general'

// Define a service using a base URL and expected endpoints
export const loginApi = createApi({
  reducerPath: 'loginApi',
  baseQuery: rawBaseQuery,
  endpoints: (builder) => ({
    sendOtp: builder.query({
      query: ({ phoneNumber, headerOptions }) => {
        console.log('headerOptions', headerOptions)
        headerOptions.skipauthcheck = true
        console.log('headerOptions', headerOptions)
        return {
          url: `login/send-otp?phoneNumber=${phoneNumber}`,
          method: 'get',
          headers: headerOptions
        }
      }
    }),
    verifyOtp: builder.query({
      query: (payload) => {
        payload.headerOptions.skipauthcheck = true
        return {
          url: `login/verify-otp?phoneNumber=${payload.phoneNumber}&OTP=${payload.otp}`,
          method: 'get',
          headers: payload.headerOptions
        }
      }
    }),
  }),
})

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const { useLazySendOtpQuery, useLazyVerifyOtpQuery } = loginApi
