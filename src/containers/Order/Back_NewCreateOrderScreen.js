import React, { useState, useEffect, useCallback } from 'react'
import { useFocusEffect, useIsFocused, useNavigation } from '@react-navigation/native'
import { useDispatch, useSelector } from 'react-redux'
import { addProducts, addToCart, getTotals } from '../../store/slices/addToCartSlice'

import { toastAndroid } from '../../utils/general'

import NewCreateOrderScreenComponent from '../../components/Order/NewCreateOrderScreenComponent'
import { Colors } from '../../config/constants'

import { useLazyGetCategoryListQuery, useLazyGetProductsQuery } from '../../api/product'
import { useLazyGetCartItemsQuery, useInsertCartItemMutation, useUpdateCartItemMutation } from '../../api/Cart'

const NewCreateOrderScreen = (props) => {
    const navigation = useNavigation()
    const isFocused = useIsFocused()
    const dispatch = useDispatch()

    const cart = useSelector((state) => state.cart)


    const [categoryDataResponse] = useLazyGetCategoryListQuery()
    const [productDataResponse] = useLazyGetProductsQuery()
    const [cartItemsResponse] = useLazyGetCartItemsQuery()
    const [insertCartItem] = useInsertCartItemMutation()
    const [updateCartItem] = useUpdateCartItemMutation()




    const [loading, setLoading] = useState(false)
    const [moreLoading, setMoreLoading] = useState(false)
    const [listEnd, setListEnd] = useState(false)

    const [selectedCustomer, setSelectedCustomer] = useState(props.route.params?.customer ? props.route.params.customer : '')

    const [filters, setFilters] = useState([])
    const [category, setCategory] = useState([])
    const [subCategory, setSubCategory] = useState([])
    const [filterType, setFilterType] = useState({ label: 'Select Category' })


    const [selectedCategory, setSelectedCategory] = useState(null)
    const [selectedSubCategory, setSelectedSubCategory] = useState(null)
    const [selectedProduct, setSelectProduct] = useState({})
    const [productData, setProductData] = useState([])
    const [currentPage, setCurrentPage] = useState(1)
    const [cartItems, setCartIems] = useState(null)

    //Modal state
    const [showModal, setShowModal] = useState(false)
    const [showHalfModal, setShowHalfModal] = useState(false)


    const fetchProductCategory = async () => {
        try {
            const response = await categoryDataResponse().unwrap()
            setFilters(response.categories)
        } catch (error) {
            console.log('error while fetchProductCategory data:-', error)
            toastAndroid('error while fetchProductCategory data')
        }
    }


    const fetchCartItems = async (products) => {
        try {
            const response = await cartItemsResponse({ customerId: selectedCustomer.customerId }).unwrap()
            setCartIems(response.cartData)
        } catch (error) {
            console.log('error while fetchCartItems data:-', error)
            toastAndroid('error while fetchCartItems data')
        }
    }


    const fetchProducts = async (cat) => {
        try {
            setLoading(true)
            const reqbody = {
                route: cat,
                pageNo: 1,
                pageSize: 10
            }
            const response = await productDataResponse(reqbody).unwrap()
            const newProducts = response.products.map((elem) => {
                const newelem = { ...elem }
                const cartItem = cart.cartItems.find((item) => item.productId === elem.productId)
                if (cartItem && Object.keys(cartItem).length) {
                    newelem.qty = cartItem.qty
                } else {
                    newelem.qty = 0
                }
                return newelem
            })
            setProductData(newProducts)
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log('error while fetchProducts data:-', error)
            toastAndroid('error while fetchProducts data')
        }
    }




    useFocusEffect(
        useCallback(() => {
            setSelectedCustomer(props.route.params?.customer ? props.route.params.customer : '')
            setFilterType({ label: 'Select Category' })
            setCartIems(null)
            setCategory([])
            setSubCategory([])
            setListEnd(false)
            setCurrentPage(1)
            setMoreLoading(false)
            setProductData([])
            fetchProductCategory()
            fetchCartItems()
        }, [isFocused])
    )


    useEffect(() => {
        dispatch(getTotals())
        fetchCartItems()
    }, [cart, dispatch])


    const onSelectCategory = async (value) => {
        setListEnd(false)
        setCurrentPage(1)
        if (selectedCategory && selectedCategory.value === value) {
            setSelectedCategory(null)
            setSelectedSubCategory(null)
            setSubCategory([])
            await fetchProducts(filterType.value)
        } else {
            const newContegory = category.find(elem => elem.value === value)
            setSelectedCategory(newContegory)
            setSubCategory(newContegory.child)
            await fetchProducts(newContegory.value)
        }
    }

    const onSelectSubCategory = async (value) => {
        setCurrentPage(1)
        setListEnd(false)
        if (selectedSubCategory && selectedSubCategory.value === value) {
            setSelectedSubCategory(null)
            await fetchProducts(selectedCategory.value)
        } else {
            const newContegory = subCategory.find(elem => elem.value === value)
            setSelectedSubCategory(newContegory)
            await fetchProducts(newContegory.value)
        }
    }

    const onPressAddToCart = async (selectItem) => {
        let myIndex = -1
        productData.map((elem, index) => {
            if (elem.productId === selectItem.productId) {
                myIndex = index
            }
        })
        const formData = {
            customerId: selectedCustomer.customerId,
            productId: selectItem.productId,
            qty: 1,
            qtyType: "",
            rate: 10,
            cartType: "Shopping Cart",
            business: selectItem.business
        }
        const createCustomerResponse = await insertCartItem(formData).unwrap()
        if (createCustomerResponse.message === "Product added to cart sucessfully") {
            dispatch(addToCart(selectItem))
            if (myIndex !== -1) {
                const newproduct = productData
                console.log('newproduct', newproduct)
                newproduct[myIndex].qty = 1
                setProductData(newproduct)
            }
        }
    }

    const onPlusClick = async (selectItem) => {
        let myIndex = -1
        productData.map((elem, index) => {
            if (elem.productId === selectItem.productId) {
                myIndex = index
            }
        })

        const updateItem = cartItems.cartProducts.find(elem => elem.productId === selectItem.productId)

        const formData = {
            cartId: updateItem.cartId,
            qty: updateItem.quantity + 1,
            qtyType: ""
        }

        console.log('formData', formData)

        const updateCustomerResponse = await updateCartItem(formData).unwrap()
        if (updateCustomerResponse.message) {
            dispatch(addToCart(selectItem))
            if (myIndex !== -1) {
                const newproduct = productData
                newproduct[myIndex].qty = newproduct[myIndex].qty + 1
                setProductData(newproduct)
            }
        }



    }

    const onClickMinus = (selectItem) => {
        if (selectItem.qty > 0) {
            let myIndex = -1
            productData.map((elem, index) => {
                if (elem.productId === selectItem.productId) {
                    myIndex = index
                }
            })
            if (myIndex !== -1) {
                const newproduct = productData
                newproduct[myIndex].qty = newproduct[myIndex].qty - 1
                setProductData(newproduct)
            }
        }
    }

    const onChangeFilterType = async (option) => {
        setSelectedCategory(null)
        setSelectedSubCategory(null)
        setMoreLoading(false)
        setListEnd(false)
        setCurrentPage(1)
        setSubCategory([])
        setCategory([...option.child])
        setFilterType(option)
        setShowModal(false)
        await fetchProducts(option.value)
    }


    const fetchMoreProducts = async () => {
        try {
            if (moreLoading) return
            if (!listEnd && productData && productData.length) {
                const nextPage = currentPage + 1
                const reqbody = {
                    pageNo: nextPage,
                    pageSize: 10
                }
                if (selectedSubCategory && Object.keys(selectedSubCategory).length > 0) {
                    reqbody.route = selectedSubCategory.value
                } else if (selectedCategory && Object.keys(selectedCategory).length > 0) {
                    reqbody.route = selectedCategory.value
                } else {
                    reqbody.route = filterType.value
                }
                console.log('route is reqbody', reqbody, listEnd)
                setMoreLoading(true)
                const response = await productDataResponse(reqbody).unwrap()
                setProductData(prevData => [...prevData, ...response.products])
                if (response.products && response.products.length) {
                    setCurrentPage(nextPage)
                } else {
                    setListEnd(true)
                }
                setMoreLoading(false)
            }
        } catch (error) {
            console.log('fetchMoreProducts', error)
        }
    }

    return (
        <>
            <NewCreateOrderScreenComponent
                navigation={navigation}
                selectedCustomer={selectedCustomer}
                loading={loading}

                filters={filters}
                category={category}
                subCategory={subCategory}

                onSelectCategory={onSelectCategory}
                onSelectSubCategory={onSelectSubCategory}

                filterType={filterType}
                onChangeFilterType={onChangeFilterType}


                setShowModal={setShowModal}
                showModal={showModal}



                productData={productData}
                setProductData={setProductData}

                onPlusClick={onPlusClick}
                onClickMinus={onClickMinus}
                onPressAddToCart={onPressAddToCart}

                showHalfModal={showHalfModal}
                setShowHalfModal={setShowHalfModal}

                selectedProduct={selectedProduct}
                setSelectProduct={setSelectProduct}

                selectedCategory={selectedCategory}
                selectedSubCategory={selectedSubCategory}

                fetchMoreProducts={fetchMoreProducts}
                moreLoading={moreLoading}
                listEnd={listEnd}
                setListEnd={setListEnd}
                cart={cart}
            />
        </>
    )

}


export default NewCreateOrderScreen