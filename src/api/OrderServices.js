import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { rawBaseQuery } from '../utils/general'

// Define a service using a base URL and expected endpoints
export const orderApi = createApi({
  reducerPath: 'orderApi',
  baseQuery: rawBaseQuery,
  endpoints: (builder) => ({
    getOrderList: builder.query({
      query: (payload) => {
        const { pageNo, pageSize, searchOrder, statusValue } = payload.body
        let url = `order?pageNo=${pageNo}&pageSize=${pageSize}`
        if (searchOrder) {
          url = url + `&searchOrder=${searchOrder}`
        }
        if (statusValue) {
          url = url + `&status=${statusValue}`
        }

        return {
          url: url,
          method: 'get',
          headers: payload.headerOptions
        }
      }
    }),
    getReturnReplacementList: builder.query({
      query: (payload) => {
        const { fromDate, toDate, pageNo, pageSize } = payload.body
        url = `order/returns-replacement?fromDate=${fromDate}&toDate=${toDate}&pageNo=${pageNo}&pageSize=${pageSize}`
        return {
          url: url,
          method: 'get',
          headers: payload.headerOptions
        }
      }
    }),
    getReturnReplacementEligibleList: builder.query({
      query: (payload) => {
        const { headerOptions, searchOrder } = payload
        let url = `order/returns-replacement/eligible-orders`
        if (searchOrder) {
          url = url + `?searchOrder=${searchOrder}`
        }
        return {
          url: url,
          method: 'get',
          headers: headerOptions
        }
      }
    }),
    updateOrder: builder.mutation({
      query: (payload) => ({
        url: `order/${payload.orderId}`,
        method: 'patch',
        body: payload.body,
        headers: payload.headerOptions
      })
    }),
    getReturnEligibleItemList: builder.query({
      query: ({ orderId, headerOptions }) => ({
        url: `order/${orderId}/returns-replacement/eligible-order`,
        method: 'get',
        headers: headerOptions
      })
    }),
    getReturnReplacementDetails: builder.query({
      query: ({ orderId, headerOptions }) => ({
        url: `order/returns-replacement/${orderId}`,
        method: 'get',
        headers: headerOptions
      })
    }),
    createReturnRequest: builder.mutation({
      query: (payload) => ({
        url: `order/return`,
        method: 'post',
        body: payload.body,
        headers: payload.headerOptions
      })
    }),
    cancelOrder: builder.mutation({
      query: (payload) => ({
        url: `order/cancel`,
        method: 'post',
        body: payload.body,
        headers: payload.headerOptions
      })
    }),
    markdownOrder: builder.mutation({
      query: (payload) => ({
        url: `order/markdown`,
        method: 'post',
        body: payload.body,
        headers: payload.headerOptions
      })
    }),
    getOrderDetails: builder.query({
      query: ({orderId, headerOptions}) => ({
        url: `order/${orderId}`,
        method: 'get',
        headers: headerOptions
      })
    })
  })
})
// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const {
  useUpdateOrderMutation,
  useLazyGetOrderListQuery,
  useLazyGetReturnReplacementListQuery,
  useLazyGetReturnReplacementEligibleListQuery,
  useLazyGetReturnEligibleItemListQuery,
  useLazyGetReturnReplacementDetailsQuery,
  useCreateReturnRequestMutation,
  useCancelOrderMutation,
  useMarkdownOrderMutation,
  useLazyGetOrderDetailsQuery
} = orderApi

