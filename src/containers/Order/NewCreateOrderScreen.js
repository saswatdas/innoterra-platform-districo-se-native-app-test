import React, { useState, useEffect, useCallback } from 'react'
import { useFocusEffect, useIsFocused, useNavigation } from '@react-navigation/native'
import { useDispatch, useSelector } from 'react-redux'
import { getTotals, clearCart, addProductsToCartFromDetailsCart } from '../../store/slices/addToCartSlice'
import { setCategory, resetCategory, setSelectedCategory, resetSelectedCategory, setSubCategory, resetSubCategory, setSelectedSubCategory, resetSelectedSubCategory, setProductCategoryRoute, resetProductCategoryRoute, setSelectedMainCategory, resetSelectedMainCategory } from '../../store/slices/productCategorySlice'

import NewCreateOrderScreenComponent from '../../components/Order/NewCreateOrderScreenComponent'
import { Colors } from '../../config/constants'

import { useLazyGetCategoryListQuery, useLazyGetProductsQuery } from '../../api/product'
import { useLazyGetCartItemsQuery, useUpdateCartItemMutation } from '../../api/Cart'

import { addProducts, fetchProducts, clearProducts, moreProducts, fetchSearchProducts, selectProduct, addProductsQtyForEdit, clearSearchData } from '../../store/slices/productSlice'
import { fetchProductCategory } from '../../store/slices/productCategorySlice'
import { fetchLastMinuteItems, clearFreqentProduct } from '../../store/slices/commonOrderSlice'
import { mandatoryHeadersOption } from '../../utils/mandatoryHeaders'
import { errorHandler } from '../../utils/errorHandling'

const NewCreateOrderScreen = (props) => {
    const navigation = useNavigation()
    const isFocused = useIsFocused()
    const dispatch = useDispatch()

    const [productDataResponse] = useLazyGetProductsQuery()

    const [isOrderEdit, setIsOrderEdit] = useState(props.route.params?.isOrderEdit)

    // page pagination states
    const [moreLoading, setMoreLoading] = useState(false)
    const [listEnd, setListEnd] = useState(false)
    const [currentPage, setCurrentPage] = useState(1)

    //Modal state
    const [showModal, setShowModal] = useState(false)
    const [showHalfModal, setShowHalfModal] = useState(false)
    const [searchView, setSearchView] = useState(false)
    const [editOrderDetails, setEditOrderDetails] = useState(props.route.params?.editOrderDetails || null)

    const cart = useSelector((state) => state.cart)
    const selectedCustomer = useSelector((state) => state.customer.selectedCustomerForOrder)
    const mainCategory = useSelector((state) => state.productCategory.mainCategory)
    const category = useSelector((state) => state.productCategory.category)
    const subCategory = useSelector((state) => state.productCategory.subCategory)

    const selectedMainCategory = useSelector((state) => state.productCategory.selectedMainCategory)
    const selectedCategory = useSelector((state) => state.productCategory.selectedCategory)
    const selectedSubCategory = useSelector((state) => state.productCategory.selectedSubCategory)
    const lastMinuteItem = useSelector((state) => state.commonOrder.lastMinuteItem)
    const lastMinuteItemStatus = useSelector((state) => state.commonOrder.lastMinuteItemStatus)



    const route = useSelector((state) => state.productCategory.route)

    const loading = useSelector((state) => state.product.status)
    const selectedProduct = useSelector((state) => state.product.selectedProduct)
    const searchData = useSelector((state) => state.product.searchData)
    const productData = useSelector((state) => state.product.products)
    const productSearchStatus = useSelector((state) => state.product.productSearchStatus)


    useFocusEffect(
        useCallback(() => {    
            dispatch(clearFreqentProduct())
            setIsOrderEdit(props.route.params?.isOrderEdit)
            dispatch(clearSearchData())
            dispatch(resetProductCategoryRoute())
            dispatch(clearProducts())
            dispatch(resetSelectedMainCategory())
            dispatch(resetCategory())
            dispatch(resetSubCategory())
            setListEnd(false)
            setCurrentPage(1)
            setMoreLoading(false)
            dispatch(fetchProductCategory())
            dispatch(fetchLastMinuteItems({ customerId: selectedCustomer.customerId }))
        }, [isFocused])
    )

    useEffect(() => {
        if (route) {
            console.log('route', route)
            dispatch(fetchProducts({ pageNo: 1, pageSize: 20, route, customerId: selectedCustomer.customerId }))
        }
    }, [route])


    useEffect(() => {
        dispatch(getTotals())
    }, [cart, dispatch])


    const onSelectCategory = async (value) => {
        setListEnd(false)
        setCurrentPage(1)
        if (selectedCategory && selectedCategory.value === value) {
            dispatch(setSelectedCategory(null))
            dispatch(setSelectedSubCategory(null))
            dispatch(setSubCategory([]))
            dispatch(setProductCategoryRoute(selectedMainCategory.value))
        } else {
            const newContegory = category.find(elem => elem.value === value)
            dispatch(setSelectedCategory(newContegory))
            dispatch(setSubCategory(newContegory.child))
            dispatch(setProductCategoryRoute(newContegory.value))
        }
    }

    const onSelectSubCategory = async (value) => {
        setCurrentPage(1)
        setListEnd(false)
        if (selectedSubCategory && selectedSubCategory.value === value) {
            dispatch(setSelectedSubCategory(null))
            dispatch(setProductCategoryRoute(selectedCategory.value))
        } else {
            const newContegory = subCategory.find(elem => elem.value === value)
            setSelectedSubCategory(newContegory)
            dispatch(setSelectedSubCategory(newContegory))
            dispatch(setProductCategoryRoute(newContegory.value))
        }
    }

    const onChangeFilterType = async (option) => {

        setMoreLoading(false)
        setListEnd(false)
        setCurrentPage(1)

        dispatch(setSelectedCategory(null))
        dispatch(setSelectedSubCategory(null))
        dispatch(setSubCategory([]))
        dispatch(setCategory([...option.child]))
        dispatch(setSelectedMainCategory(option))
        dispatch(setProductCategoryRoute(option.value))
        setShowModal(false)
    }


    const fetchMoreProducts = async () => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            if (moreLoading || searchView) return
            if (!listEnd && productData && productData.length) {
                const nextPage = currentPage + 1
                const reqbody = {
                    pageNo: nextPage,
                    pageSize: 20,
                    route: route,
                    customerId: selectedCustomer.customerId
                }
                const payload = {
                    body: reqbody,
                    headerOptions: headerOptions
                }
                console.log('route is reqbody', payload, listEnd)
                setMoreLoading(true)
                const response = await productDataResponse(payload).unwrap()
                console.log('route is reqbody', response)
                dispatch(moreProducts(response.products))
                if (response.products && response.products.length) {
                    setCurrentPage(nextPage)
                } else {
                    setListEnd(true)
                }
                setMoreLoading(false)
            }
        } catch (error) {
            setMoreLoading(false)
            console.log('fetchMoreProducts', error)
        }
    }

    const searchProduct = async (value) => {
        try {
            dispatch(fetchSearchProducts({ searchProduct: value, pageNo: 1, pageSize: 30, customerId: selectedCustomer.customerId }))
        } catch (error) {
            console.log('error while searching:-', error)
            errorHandler(error)

        }
    }

    const showSearchResult = (result) => {
        dispatch(resetProductCategoryRoute())
        dispatch(resetSelectedMainCategory())
        dispatch(resetCategory())
        dispatch(resetSubCategory())
        dispatch(resetSelectedCategory())
        dispatch(resetSelectedSubCategory())
        setSearchView(true)
        let searchResult = { ...result }
        cart.cartItems.map(elem => {
            if (elem.productId + elem.sellerName === searchResult.productId + searchResult.sellerName) {
                if (elem.variantId && searchResult.variants && searchResult.variants.length > 0) {
                    const existingPrdouctVariantIndex = searchResult.variants.findIndex((item) => item.variantId === elem.variantId)
                    console.log('existingPrdouctVariantIndex', elem)
                    if (existingPrdouctVariantIndex >= 0) {
                        searchResult.variants[existingPrdouctVariantIndex] = {
                            ...searchResult.variants[existingPrdouctVariantIndex],
                            quantity: elem.quantity,
                        }
                        if (searchResult.defaultVariant.variantId === searchResult.variants[existingPrdouctVariantIndex].variantId) {
                            searchResult.defaultVariant = {
                                ...searchResult.defaultVariant,
                                quantity: elem.quantity
                            }
                        }
                        dispatch(selectProduct(searchResult))
                    }

                } else {
                    searchResult = {
                        ...searchResult,
                        quantity: elem.quantity
                    }
                }
            }
        })
        dispatch(addProductsQtyForEdit([{ ...searchResult }]))
        dispatch(clearSearchData())
    }

    return (
        <>
            <NewCreateOrderScreenComponent
                navigation={navigation}
                selectedCustomer={selectedCustomer}
                loading={loading || lastMinuteItemStatus}

                filters={mainCategory}
                category={category}
                subCategory={subCategory}

                onSelectCategory={onSelectCategory}
                onSelectSubCategory={onSelectSubCategory}

                filterType={selectedMainCategory}
                onChangeFilterType={onChangeFilterType}


                setShowModal={setShowModal}
                showModal={showModal}



                productData={productData}

                showHalfModal={showHalfModal}
                setShowHalfModal={setShowHalfModal}

                selectedProduct={selectedProduct}

                selectedCategory={selectedCategory}
                selectedSubCategory={selectedSubCategory}

                fetchMoreProducts={fetchMoreProducts}
                moreLoading={moreLoading}
                listEnd={listEnd}
                setListEnd={setListEnd}
                cart={cart}

                searchData={searchData}
                searchProduct={searchProduct}
                showSearchResult={showSearchResult}
                isOrderEdit={isOrderEdit}
                searchLoading={productSearchStatus}
                lastMinuteItem={lastMinuteItem}
            />
        </>
    )

}


export default NewCreateOrderScreen