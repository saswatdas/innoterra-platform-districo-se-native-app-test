import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { rawBaseQuery } from '../utils/general'

// Define a service using a base URL and expected endpoints
export const masterApi = createApi({
  reducerPath: 'masterApi',
  baseQuery: rawBaseQuery,
  endpoints: (builder) => ({
    getMasterData: builder.query({
      query: ({ queryId, headerOptions }) => ({
        url: `masters?queryId=${queryId}`,
        method: 'get',
        headers: headerOptions
      })
    }),
    getFilterdedMasterData: builder.query({
      query: ({ queryId, filter, headerOptions }) => ({
        url: `masters?queryId=${queryId}&filter=${filter}`,
        method: 'get',
        headers: headerOptions
      })
    }),
    getDeliveryExecutiveData: builder.query({
      query: ({ headerOptions }) => ({
        url: `delivery-executive`,
        method: 'get',
        headers: headerOptions
      })
    }),
  })
})

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const { 
  useLazyGetMasterDataQuery, 
  useLazyGetFilterdedMasterDataQuery,
  useLazyGetDeliveryExecutiveDataQuery
  } = masterApi
