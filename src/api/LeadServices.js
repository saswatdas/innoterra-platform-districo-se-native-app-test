import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { rawBaseQuery } from '../utils/general'

// Define a service using a base URL and expected endpoints
export const leadApi = createApi({
  reducerPath: 'leadApi',
  baseQuery: rawBaseQuery,
  endpoints: (builder) => ({
    getLeadList: builder.query({
      query: (payload) => {
        const { pageNo, pageSize, searchLead, statusValue } = payload
        let url = `lead?pageNo=${pageNo}&pageSize=${pageSize}`
        if (searchLead) {
            url = url + `&searchLead=${searchLead}`
        }
        if (statusValue) {
            url = url + `&status=${statusValue}`
        }
        console.log('getLeadList', url)
        return {
          url : url,
          method: 'get',
          headers: payload.headerOptions
        }
      }
    }),
    getSpecificLeadVisitHistory: builder.query({
      query: (payload) => {
        const { leadId, fromDate, toDate, pageNo, pageSize } = payload.body
        const url = `lead/${leadId}/visit-history?fromDate=${fromDate}&toDate=${toDate}&pageNo=${pageNo}&pageSize=${pageSize}`
        return {
          url : url,
          method: 'get',
          headers: payload.headerOptions
        }
      }
    }),
    createLead: builder.mutation({
      query: (payload) => ({
        url: `lead`,
        method: 'post',
        body: payload.body,
        headers: payload.headerOptions
      })
    }),
    updateLeadStatus: builder.mutation({
      query: (payload) => ({
        url: `lead/${payload.leadId}`,
        method: 'patch',
        body: payload.body,
        headers: payload.headerOptions
      }),
    }),
    getLeadDetails: builder.query({
      query: (payload) => {
        const {leadId} = payload
        return {
          url : `lead/${leadId}`,
          method: 'get',
          headers: payload.headerOptions
        }
      }
    }),
    searchLead: builder.query({
      query: (payload) => {
        const {searchLead} = payload
        return {
          url : `lead/visit-lead-list?searchLead=${searchLead}`,
          method: 'get',
          headers: payload.headerOptions
        }
      }
    })
  }),
})

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const { 
  useLazyGetLeadListQuery,
  useLazyGetSpecificLeadVisitHistoryQuery,
  useCreateLeadMutation,
  useUpdateLeadStatusMutation,
  useLazyGetLeadDetailsQuery,
  useLazySearchLeadQuery
 } = leadApi
