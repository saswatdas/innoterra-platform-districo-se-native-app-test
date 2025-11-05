import { createAsyncThunk, createSlice, current } from '@reduxjs/toolkit'
import { mandatoryHeadersOption } from '../../utils/mandatoryHeaders'

import { baseUrl, axios } from '../../utils/general'

const fetchProductCategoryApi = async (headerOptions = {}) => {
    try {
        const url = `${baseUrl}category`
        const response = await axios.get(url, headerOptions)
        //console.log('fetchProductCategoryApi', response.data)
        return response.data
    } catch (error) {
        throw error
    }
}



const initialState = {
    mainCategory: [],
    category: [],
    subCategory: [],
    selectedMainCategory: { label: 'Select Category' },
    selectedCategory: {},
    selectedSubCategory: {},
    route: null,
    status: false
}

export const fetchProductCategory = createAsyncThunk(
    'product/fetchProductCategory',
    async (requestData, { rejectWithValue }) => {
        try {
            let headerOptions = await mandatoryHeadersOption()
            const axiosHeaders = { headers: headerOptions }
            const response = await fetchProductCategoryApi(axiosHeaders)
            //console.log('fetchProductCategory', response.categories)
            return response.categories
        } catch (error) {
            console.log('fetchProductCategory', error)
            return rejectWithValue(error.response)
        }
    },
)


const productCategorySlice = createSlice({
    name: 'productCategory',
    initialState: initialState,
    reducers: {
        setCategory: (state, action) => {
            state.category = action.payload
        },
        resetCategory: (state, action) => {
            state.category = []
        },
        setSelectedCategory: (state, action) => {
            state.selectedCategory = action.payload
        },
        resetSelectedCategory: (state, action) => {
            state.selectedCategory = []
        },
        setSubCategory: (state, action) => {
            state.subCategory = action.payload
        },
        resetSubCategory: (state, action) => {
            state.subCategory = []
        },
        setSelectedSubCategory: (state, action) => {
            state.selectedSubCategory = action.payload
        },
        resetSelectedSubCategory: (state, action) => {
            state.selectedSubCategory = {}
        },
        setProductCategoryRoute: (state, action) => {
            state.route = action.payload
        },
        resetProductCategoryRoute: (state, action) => {
            state.route = null
        },
        setSelectedMainCategory: (state, action) => {
            state.selectedMainCategory = action.payload
        },
        resetSelectedMainCategory: (state, action) => {
            state.selectedMainCategory = { label: 'Select Category' }
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProductCategory.fulfilled, (state, action) => {
                return (state = {
                    ...state,
                    status: false,
                    mainCategory: action.payload
                })
            })
            .addCase(fetchProductCategory.rejected, (state, action) => {
                return (state = {
                    ...state,
                    status: false
                })
            })
            .addCase(fetchProductCategory.pending, (state) => {
                return (state = {
                    ...state,
                    status: true
                })
            })
    }

})


export const { setCategory, resetCategory, setSelectedCategory, resetSelectedCategory, setSubCategory, resetSubCategory, setSelectedSubCategory, resetSelectedSubCategory, setProductCategoryRoute, resetProductCategoryRoute, setSelectedMainCategory, resetSelectedMainCategory } = productCategorySlice.actions

export default productCategorySlice.reducer
