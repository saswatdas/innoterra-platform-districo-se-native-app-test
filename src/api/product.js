import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { rawBaseQuery } from '../utils/general'

// Define a service using a base URL and expected endpoints
export const categoryApi = createApi({
    reducerPath: 'categoryApi',
    baseQuery: rawBaseQuery,
    refetchOnFocus: true,
    endpoints: (builder) => ({
        getCategoryList: builder.query({
            query: () => `category`,
        }),
        getProducts: builder.query({
            query: (payload) => ({
                url: `product`,
                method: 'post',
                body: payload.body,
                headers: payload.headerOptions
            }),
        })
    })
})

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const { useGetCategoryListQuery, useLazyGetCategoryListQuery, useLazyGetProductsQuery } = categoryApi
