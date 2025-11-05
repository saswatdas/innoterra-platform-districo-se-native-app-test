import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { rawBaseQuery } from '../utils/general'

// Define a service using a base URL and expected endpoints
export const visitApi = createApi({
  reducerPath: 'visitApi',
  baseQuery: rawBaseQuery,
  endpoints: (builder) => ({
    getVisitListByDate: builder.query({
      query: (payload) => {
        const {fromDate, toDate, pageNo, pageSize} = payload.body
        const url = `visit?fromDate=${fromDate}&toDate=${toDate}&pageNo=${pageNo}&pageSize=${pageSize}`
        return {
          url: url,
          method: 'get',
          headers: payload.headerOptions
        }
      } 
    }),
    getVisitListByDateRange: builder.query({
      query: (payload) => {
        const {pageNo, pageSize} = payload.body
        const url = `visit/summary?pageNo=${pageNo}&pageSize=${pageSize}` 
        return {
          url: url,
          method: 'get',
          headers: payload.headerOptions
        }
      } 
    }),
    getVisitDetails: builder.query({
      query: (payload) => {
        const {visitId} = payload.body
        const url = `visit/${visitId}`
        return {
          url : url,
          method: 'get',
          headers: payload.headerOptions
        }
      }
    }),
    createVisit: builder.mutation({
      query: (payload) => ({
        url: `visit`,
        method: 'post',
        body: payload.body,
        headers: payload.headerOptions

      })
    }),
  }),
})

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const { 
  useLazyGetVisitListByDateQuery,
  useLazyGetVisitListByDateRangeQuery,
  useLazyGetVisitDetailsQuery,
  useCreateVisitMutation
} = visitApi