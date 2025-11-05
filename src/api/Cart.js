import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { rawBaseQuery } from '../utils/general'

// Define a service using a base URL and expected endpoints
export const cartItemsApi = createApi({
    reducerPath: 'cartItemsApi',
    baseQuery: rawBaseQuery,
    refetchOnFocus: true,
    endpoints: (builder) => ({
        createOrder: builder.mutation({
            query: (payload) => ({
                url: `order`,
                method: 'post',
                body: payload.body,
                headers: payload.headerOptions
            }),
        }),
        // getCartItems: builder.query({
        //     query: ({customerId}) => `cart?customerId=${customerId}`,
        // }),
        // insertCartItem: builder.mutation({
        //     query: (payload) => ({
        //         url: `cart`,
        //         method: 'post',
        //         body: payload
        //     }),
        // }),
        // updateCartItem: builder.mutation({
        //     query: (payload) => ({
        //         url: `cart/${payload.cartId}`,
        //         method: 'patch',
        //         body: payload
        //     }),
        // }),
        // deleteCartItem: builder.mutation({
        //     query: (cartId) => ({
        //         url: `cart/${cartId}`,
        //         method: 'delete',
        //     }),
        // }),
    })
})

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const { useCreateOrderMutation } = cartItemsApi

//useLazyGetCartItemsQuery, useInsertCartItemMutation, useUpdateCartItemMutation, useDeleteCartItemMutation
