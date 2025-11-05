import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { rawBaseQuery } from '../utils/general'

// Define a service using a base URL and expected endpoints
export const commonApi = createApi({
  reducerPath: 'commonApi',
  baseQuery: rawBaseQuery,
  endpoints: (builder) => ({
    getOutstandingList: builder.query({
      query: (value) => `payment/outstanding?seId=${value}`,
    }),
    getCollectionListByDateRange: builder.query({
      query: ({ seId, fromDate, toDate }) => `payment/collection?seId=${seId}&fromDate=${fromDate}&toDate=${toDate}`,
    }),
    getUserProfile: builder.query({
      query: ({ headerOptions }) => ({
        url: `user-profile`,
        method: 'get',
        headers: headerOptions
      })
    }),
    getDashBoardData: builder.query({
      query: ({ fromDate, toDate, headerOptions }) => ({
        url: `dashboard?fromDate=${fromDate}&toDate=${toDate}`,
        method: 'get',
        headers: headerOptions
      })
    }),
    getSalesExecutiveList: builder.query({
      query: ({ headerOptions }) => ({
        url: `sales-executive`,
        method: 'get',
        headers: headerOptions
      })
    }),
    updateDeviceId: builder.mutation({
      query: (payload) => ({
        url: `user-device`,
        method: 'post',
        body: payload.body,
        headers: payload.headerOptions
      }),
    }),
    getMarketPlaceData: builder.query({
      query: ({ center, headerOptions }) => ({
        url: `marketplace-config?center=${center}`,
        method: 'get',
        headers: headerOptions
      }),      
    }),
    getSalesExecutiveRoutes: builder.query({
      query: ({ isASM, headerOptions }) => ({
        url: `sales-executive/routes?isASM=${isASM}`,
        method: 'get',
        headers: headerOptions
      }),      
    }),
    getSalesExecutiveItemWiseReport: builder.query({
      query: ({ isASM, fromDate, toDate, route, headerOptions }) => {

        let url = `sales-executive/itemwise-report?isASM=${isASM}&fromDate=${fromDate}&toDate=${toDate}`

        if(route){
          url = url + `&route=${route}`
        }

        return {
          url: url,
          method: 'get',
          headers: headerOptions
        }

      },      
    }),
    createPaymentCapture: builder.mutation({
      query: (payload) => ({
        url: `payment-capture`,
        method: 'post',
        body: payload.body,
        headers: payload.headerOptions

      })
    }),
  })
})

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const {
  useLazyGetOutstandingListQuery,
  useLazyGetUserProfileQuery,
  useLazyGetCollectionListByDateRangeQuery,
  useLazyGetDashBoardDataQuery,
  useLazyGetSalesExecutiveListQuery,
  useUpdateDeviceIdMutation,
  useLazyGetMarketPlaceDataQuery,
  useLazyGetSalesExecutiveRoutesQuery,
  useLazyGetSalesExecutiveItemWiseReportQuery,
  useCreatePaymentCaptureMutation
} = commonApi
