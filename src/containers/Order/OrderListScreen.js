import React, { useState, useEffect, useCallback } from 'react'
import { useFocusEffect, useIsFocused } from '@react-navigation/native'
import { useLazyGetOrderListQuery } from '../../api/OrderServices'
import { handleFinalOnSubmit, ERROR_MESSAGES, COMMON_REGEXES, getUpdatedValuesOnly, validateFormControl2 } from '../../components/InnoterraFormComponents/InnoterraReactNativeFormHelper'
import OrderListScreenComponent from '../../components/Order/OrderListScreenComponent'
import { useCancelOrderMutation } from '../../api/OrderServices'
import { useLazyGetMasterDataQuery } from '../../api/MasterServices'
import { mandatoryHeadersOption } from '../../utils/mandatoryHeaders'
import { errorHandler } from '../../utils/errorHandling'

const ButtonText = 'Add Customer'
const ButtonText2 = 'Search for Customer'
const ButtonText5 = 'Initiate New Order'

const filters = [
    {
        label: 'All',
        value: 'All'
    },
    {
        label: 'Placed',
        value: 'Placed',
    },
    {
        label: 'Packed',
        value: 'Packed',
    },
    {
        label: 'Shipped',
        value: 'Shipped',
    },
    {
        label: 'Delivered',
        value: 'Delivered',
    },
    {
        label: 'Completed',
        value: 'Completed',
    },
    {
        label: 'Cancelled',
        value: 'Cancelled',
    }
]

const OrderListScreen = (props) => {

    const filterView = props.route.params.filterView

    const [getOrderList] = useLazyGetOrderListQuery()
    const [requestCancelOrder] = useCancelOrderMutation()
    const [getMasterData] = useLazyGetMasterDataQuery()

    const isFocused = useIsFocused()

    const [option, setOption] = useState(filters[0].value)
    const [selectedOrder, setSelectedOrder] = useState(null)
    const [orderList, setOrderList] = useState([])
    const [loading, setLoading] = useState(false)
    const [showModel, setShowModel] = useState(false)
    const [buttonLoading, setButtonLoading] = useState(false)
    const [currentPage, setCurrentPage] = useState(1)
    const [moreLoading, setMoreLoading] = useState(false)
    const [listEnd, setListEnd] = useState(false)
    const [searchData, setSearchData] = useState([])
    const [searchView, setSearchView] = useState(false)
    const [searchLoading, setSearchLoading] = useState(false)
    const [showHalfModal, setShowHalfModal] = useState(false)

    const readOnly = false

    const sectionArrangement = [
        {
            uiArrangements: ['cancellation_reason']
        }
    ]

    const uiConfiguration = { // onsubmit functions should come ver here to be handled withing config
        uiControls: {
            cancellation_reason: {
                label: 'Reason for cancellation',
                name: 'cancellation_reason',
                type: 'single-select',
                text_type: 'string',
                isRequired: true,
                isValidationRequired: true,
                errorMessage: ERROR_MESSAGES.MANDATORY_REASON_FIELD,
                validationRules: {
                    regex_test: [
                        COMMON_REGEXES.MANDATORY_DROP_DOWN_FIELD_REGEX,
                    ]
                }
            },
        },
        sectionArrangements: sectionArrangement,
        onSubmit: async (fieldLabel, value, higherLevelFieldLabel = null) => {
            handleFinalOnSubmit(fieldLabel, value, formControls, uiConfiguration, setFormControls, submitFormData, higherLevelFieldLabel)
        }
    }

    const submitFormData = async (formData) => {
        return { return_code: 1 }
    }

    const rawFormData = {
        cancellation_reason: {
            value: '',
            error: null,
            options: [],
            dbValue: '',
            isDisabled: false,
        }
    }

    const [formControls, setFormControls] = useState(rawFormData)

    const Cancel = () => {
        setShowModel(false)
    }

    const Confirm = async () => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            const isValid = validateFormControl2(uiConfiguration, formControls, setFormControls)
            console.log('isValid', isValid)
            if (isValid === false) {
                setLoading(false)
                return
            }

            setButtonLoading(true)

            const formData = getUpdatedValuesOnly(formControls, uiConfiguration)
            console.log('getUpdatedValuesOnly', formData)
            const payload = {
                body: {
                    "orderId": selectedOrder.orderId,
                    "reason": formData.cancellation_reason
                },
                headerOptions: headerOptions
            }
            console.log("useCancelOrderMutation payload:-", payload)
            const response = await requestCancelOrder(payload).unwrap()
            //console.log("useCancelOrderMutation response:-", response)
            setButtonLoading(false)
            if (response.status === 'Success') {
                const orderDetails = {
                    orderId: selectedOrder.orderId,
                    customerName: selectedOrder.storeName
                }

                setShowModel(false)
                props.navigation.navigate('CancelOrder', {
                    orderDetails: orderDetails
                })
            } else {
                errorHandler(response)

            }
        } catch (error) {
            setButtonLoading(false)
            console.log("Error occured while cancelling Order:-", error)
            errorHandler(error)
        }
    }

    useFocusEffect(
        useCallback(() => {
            setOption(filters[0].value)
            setSelectedOrder(null)
            setSearchView(false)
            setOrderList([])
            setFormControls(rawFormData)
            fetchMasterDataAndOrders()
        }, [isFocused])
    )

    const fetchMasterDataAndOrders = async () => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            setLoading(true)
            const reqbody = {
                pageNo: 1,
                pageSize: 10
            }
            const payload = {
                body: reqbody,
                headerOptions: headerOptions
            }
            const tempFormControls = { ...formControls }
            const masterDataParams = {
                queryId: "orderCancelReason",
                headerOptions: headerOptions
            }
            const response = await getMasterData(masterDataParams).unwrap()
            tempFormControls.cancellation_reason.options = response?.orderCancelReason || []
            const orderListResponse = await getOrderList(payload).unwrap()
            console.log('useLazyGetOrderListQuery', orderListResponse)
            if(orderListResponse.status === 'Success') {
            setOrderList(orderListResponse.orders)
            setFormControls({ ...tempFormControls })
            setCurrentPage(1)
            } else {
                errorHandler(orderListResponse)
            }
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log('error while fetchMasterDataAndOrders:-', error)
            errorHandler(error)
        }
    }

    const fetchMoreOrders = async () => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            if (moreLoading) return
            if (!listEnd && orderList.length && !searchView) {
                const nextPage = currentPage + 1
                let reqBody = {
                    pageNo: nextPage,
                    pageSize: 10,
                }
                if (option !== filters[0].value) {
                    reqBody = { ...reqBody, ...{ statusValue: option } }
                }
                console.log('route is reqbody', reqBody, listEnd)
                const payload = {
                    body: reqBody,
                    headerOptions: headerOptions
                }
                setMoreLoading(true)
                const response = await getOrderList(payload).unwrap()
                const newcollectionList = orderList.concat(response.orders)
                setOrderList(newcollectionList)
                if (response.orders && response.orders.length) {
                    setCurrentPage(nextPage)
                } else {
                    setListEnd(true)
                }
                setMoreLoading(false)
            }
        } catch (error) {
            console.log('fetchMoreCollections', error)
            errorHandler(error)
        }
    }

    const changeFilter = async (value) => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            setLoading(true)
            let reqBody = {
                pageNo: 1,
                pageSize: 10
            }
            if (value !== filters[0].value) {
                reqBody = { ...reqBody, ...{ statusValue: value } }
            }

            const payload = {
                body: reqBody,
                headerOptions: headerOptions
            }

            const filterResponse = await getOrderList(payload).unwrap()
            console.log('filterResponse', filterResponse)
            if (filterResponse.status === 'Success') {
                setOrderList(filterResponse.orders)
                setOption(value)
                setSelectedOrder(null)
                setCurrentPage(1)
                setListEnd(false)
            } else {
                errorHandler(filterResponse)
            }
            if (searchView) {
                setSearchView(false)
            }
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log("changeFilter", error)
            errorHandler(error)
        }
    }

    const searchOrder = async (value) => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            setSearchLoading(true)
            let reqBody = {
                pageNo: 1,
                pageSize: 10,
                searchOrder: value
            }
            if (option !== filters[0].value) {
                reqBody = { ...reqBody, ...{ statusValue: option } }
            }

            const payload = {
                body: reqBody,
                headerOptions: headerOptions
            }

            const searchResponse = await getOrderList(payload).unwrap()
            console.log('searchOrder response', searchResponse)
            if (searchResponse.status === 'Success') {
                setSearchData(searchResponse.orders)
                setSelectedOrder(null)
            } else {
                errorHandler(searchResponse)
            }
            setSearchLoading(false)
        } catch (error) {
            setSearchLoading(false)
            console.log("searchOrder", error)
            errorHandler(error)
        }
    }

    const showSearchResult = (result) => {
        setSearchView(true)
        setOrderList([result])
        setSearchData([])
    }

    const onPressCard = (selectItem) => {
        setShowHalfModal(true)
        setSelectedOrder(selectItem)
    }

    const initateNewOrder = () => {
        props.navigation.navigate('HomeTabs', { screen: 'Customer' })
    }

    return (
        <>
            <OrderListScreenComponent
                ButtonText={ButtonText}
                ButtonText2={ButtonText2}
                ButtonText5={ButtonText5}
                orderList={orderList}
                filterView={filterView}
                onPressCard={onPressCard}
                selectedOrder={selectedOrder}
                filters={filters}
                changeFilter={changeFilter}
                loading={loading}
                initateNewOrder={initateNewOrder}
                showModel={showModel}
                setShowModel={setShowModel}
                Cancel={Cancel}
                Confirm={Confirm}
                uiConfiguration={uiConfiguration}
                setFormControls={setFormControls}
                formControls={formControls}
                readOnly={readOnly}
                buttonLoading={buttonLoading}
                moreLoading={moreLoading}
                fetchMoreOrders={fetchMoreOrders}
                searchOrder={searchOrder}
                searchData={searchData}
                setSearchData={setSearchData}
                searchLoading={searchLoading}
                showSearchResult={showSearchResult}
                searchView={searchView}
                showHalfModal={showHalfModal}
                setShowHalfModal={setShowHalfModal}
            />
        </>
    )

}

export default OrderListScreen