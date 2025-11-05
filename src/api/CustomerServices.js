import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { rawBaseQuery } from '../utils/general'

// Define a service using a base URL and expected endpoints
export const customerApi = createApi({
  reducerPath: 'customerApi',
  baseQuery: rawBaseQuery,
  endpoints: (builder) => ({
    getCustomerList: builder.query({
      query: (payload) => ({
        url: `customer${subUrl}`,
        method: 'get',
        headers: payload.headerOptions
      })
    }),
    getCustomerOrderHistory: builder.query({
      query: ({ customerId, fromDate, toDate, pageNo, pageSize, headerOptions }) => ({
        url: `customer/${customerId}/order-history?fromDate=${fromDate}&toDate=${toDate}&pageNo=${pageNo}&pageSize=${pageSize}`,
        method: 'get',
        headers: headerOptions
      })
    }),
    getCustomerPaymentHistory: builder.query({
      query: ({ customerId, fromDate, toDate, pageNo, pageSize, headerOptions }) => ({
        url: `customer/${customerId}/payment-history?fromDate=${fromDate}&toDate=${toDate}&pageNo=${pageNo}&pageSize=${pageSize}`,
        method: 'get',
        headers: headerOptions
      })
    }),
    getCustomerVisitHistory: builder.query({
      query: ({ customerId, fromDate, toDate, pageNo, pageSize, headerOptions }) => ({
        url: `customer/${customerId}/visit-history?fromDate=${fromDate}&toDate=${toDate}&pageNo=${pageNo}&pageSize=${pageSize}`,
        method: 'get',
        headers: headerOptions
      })
    }),
    createCustomer: builder.mutation({
      query: (payload) => ({
        url: `customer`,
        method: 'post',
        body: payload.body,
        headers: payload.headerOptions
      }),
    }),
    searchCustomer: builder.query({
      query: (payload) => ({
        url: `customer?searchText=${payload.searchCustomer}`,
        method: 'get',
        headers: payload.headerOptions
      })
    }),
    uploadCustomerDocuments: builder.mutation({
      query: (payload) => ({
        url: `customer/upload-store-images`,
        method: 'post',
        body: payload.body,
        headers: payload.headerOptions

      })
    }),
    uploadCustomerKycDocuments: builder.mutation({
      query: (payload) => ({
        url: `customer/kyc`,
        method: 'post',
        body: payload.body,
        headers: payload.headerOptions
      })
    }),
    getCustomerProfile: builder.query({
      query: (payload) => ({
        url: `customer/${payload.customerId}`,
        method: 'get',
        headers: payload.headerOptions
      })
    }),
    updateCustomer: builder.mutation({
      query: (payload) => ({
        url: `customer/${payload.customerId}`,
        method: 'patch',
        body: payload.body,
        headers: payload.headerOptions
      }),
    }),
  })
})

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const { useUploadCustomerKycDocumentsMutation, useUploadCustomerDocumentsMutation, useLazyGetCustomerListQuery, useLazyGetCustomerOrderHistoryQuery, useLazyGetCustomerPaymentHistoryQuery, useLazyGetCustomerVisitHistoryQuery, useCreateCustomerMutation, useLazySearchCustomerQuery, useLazyGetCustomerProfileQuery, useUpdateCustomerMutation } = customerApi
