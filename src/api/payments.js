import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { rawBaseQuery } from '../utils/general'

// Define a service using a base URL and expected endpoints
export const paymentsApi = createApi({
    reducerPath: 'paymentsApi',
    baseQuery: rawBaseQuery,
    endpoints: (builder) => ({
        getOutstandingList: builder.query({
            query: ({ searchOutStanding, headerOptions }) => {
                let url = `payment/outstanding`
                if (searchOutStanding) url = url + `?searchOutStanding=${searchOutStanding}`
                return {
                    url: url,
                    method: 'get',
                    headers: headerOptions
                }
            }

        }),
        getOutstandingDetails: builder.query({
            query: ({ customerId, headerOptions }) => ({
                url: `payment/outstanding/${customerId}`,
                method: 'get',
                headers: headerOptions
            })
        }),
        collectOutstandingAmount: builder.mutation({
            query: (payload) => ({
                url: `payment/outstanding`,
                method: 'post',
                body: payload.body,
                headers: payload.headerOptions
            })
        }),
        getCollectionListByDateRange: builder.query({
            query: ({ fromDate, toDate, pageNo, pageSize, searchCustomer, headerOptions }) => {
                let url = `payment/collection?fromDate=${fromDate}&toDate=${toDate}&pageNo=${pageNo}&pageSize=${pageSize}`
                if (searchCustomer) {
                    url = url + `&searchCustomer=${searchCustomer}`
                }

                return {
                    url: url,
                    method: 'get',
                    headers: headerOptions
                }
            },
        }),
    }),
})

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const { useCollectOutstandingAmountMutation, useLazyGetOutstandingDetailsQuery, useLazyGetOutstandingListQuery, useLazyGetCollectionListByDateRangeQuery } = paymentsApi
