import React, { useState, useCallback, useEffect } from 'react'
import { useNavigation, useFocusEffect, useIsFocused } from "@react-navigation/native"
import { useDispatch, useSelector } from 'react-redux'

import { handleFinalOnSubmit, ERROR_MESSAGES, COMMON_REGEXES, getUpdatedValuesOnly, validateFormControl2 } from '../../components/InnoterraFormComponents/InnoterraReactNativeFormHelper'

import EditOrderScreenComponent from '../../components/Order/EditOrderScreenComponent'
import { fetchOrderDetails, getEditTotals } from '../../store/slices/orderSlice'
import { useUpdateOrderMutation } from '../../api/OrderServices'
import { useCancelOrderMutation } from '../../api/OrderServices'
import { toastAndroid } from '../../utils/general'
import { clearSelectedCustomerForOrder, addSelectedCustomerForOrder } from '../../store/slices/customerSilce'
import { resetProductCategoryRoute } from "../../store/slices/productCategorySlice"
import { addProductsToCartFromDetailsCart } from '../../store/slices/addToCartSlice'
import { useLazyGetMasterDataQuery } from '../../api/MasterServices'
import { mandatoryHeadersOption, mandatoryHeadersOptionBasedOnRole } from '../../utils/mandatoryHeaders'
import { errorHandler } from '../../utils/errorHandling'

const EditOrderScreen = (props) => {

    const navigation = useNavigation()
    const isFocused = useIsFocused()
    const dispatch = useDispatch()

    const [updateOrder] = useUpdateOrderMutation()
    const [requestCancelOrder] = useCancelOrderMutation()
    const [getMasterData] = useLazyGetMasterDataQuery()


    const [showModel, setShowModel] = useState(false)
    const [buttonLoading, setButtonLoading] = useState(false)
    const readOnly = false

    const [loading, setLoading] = useState(false)
    const orderDetailsStatus = useSelector((state) => state.order.status)
    const selectedOrder = useSelector((state) => state.order.selectedOrder)
    const orderDetails = useSelector((state) => state.order.orderDetails)
    console.log('orderDetails -------------->', orderDetails)


    const [updateLoading, setUpdateLoading] = useState(false)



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



    const rawFormControl = {
        cancellation_reason: {
            value: '',
            error: null,
            options: [],
            dbValue: '',
            isDisabled: false,
        }
    }

    const [formControls, setFormControls] = useState(rawFormControl)



    useFocusEffect(
        useCallback(() => {
            setFormControls({ ...rawFormControl })
            fetchMasterData()
            dispatch(fetchOrderDetails({ orderId: selectedOrder.orderId }))
        }, [isFocused])
    )

    useEffect(() => {
        if (orderDetails && Object.keys(orderDetails).length > 0) {
            dispatch(getEditTotals())
            const orderInfo = { ...orderDetails }
            delete orderInfo.products
            dispatch(addSelectedCustomerForOrder(orderInfo))
        }

    }, [orderDetails, dispatch])

    const fetchMasterData = async () => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            setLoading(true)
            const tempFormControls = { ...rawFormControl }
            const masterDataParams = {
                queryId: "orderCancelReason",
                headerOptions: headerOptions
            }
            const response = await getMasterData(masterDataParams).unwrap()
            tempFormControls.cancellation_reason.options = response?.orderCancelReason || []
            setFormControls({ ...tempFormControls })
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log('error while fetching master data:-', error)
            errorHandler(error)
        }
    }


    const submitFormData = async (formData) => {
        return { return_code: 1 }
    }


    const Cancel = () => {
        setShowModel(false)
    }

    const Confirm = async () => {
        try {
            const headerOptions = await mandatoryHeadersOptionBasedOnRole()
            const isValid = validateFormControl2(uiConfiguration, formControls, setFormControls)
            console.log('isValid', isValid)
            if (isValid === false) {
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

            const response = await requestCancelOrder(payload).unwrap()
            //console.log("useCancelOrderMutation response:-", response)
            setButtonLoading(false)
            if (response.status === 'Success') {
                const orderinfo = {
                    orderId: selectedOrder.orderId,
                    customerName: selectedOrder.storeName
                }

                setShowModel(false)
                props.navigation.navigate('CancelOrder', {
                    orderDetails: orderinfo
                })
            } else {
                errorHandler(response)
            }
        } catch (error) {
            setButtonLoading(false)
            console.log("Error occured while cancelling Order:-", error)
            errorHandler(response)
        }
    }

    const onSelectCategory = (value) => {
        navigation.navigate('ProductCategoryList', { category: value })
    }


    const onUpdateOrder = async () => {
        try {
            const headerOptions = await mandatoryHeadersOptionBasedOnRole()
            setUpdateLoading(true)
            const products = orderDetails.products.map((item) => {
                const newItem = { productId: item.productId, quantity: item.quantity, business: item.business }
                if (item.variantId) {
                    newItem.variantId = item.variantId
                }
                return newItem
            })

            const orderPayload = {
                orderId: selectedOrder.orderId,
                body: {
                    products: products
                },
                headerOptions: headerOptions
            }
            console.log('orderPayload', orderPayload, selectedOrder.orderId)

            const createOrderRes = await updateOrder(orderPayload).unwrap()
            console.log('createOrder --------------------------------->', createOrderRes)

            if (createOrderRes.status === 'Success') {
                toastAndroid(createOrderRes.message)
                navigation.navigate("OrderStack", {
                    screen: "CreateOrderSuccess",
                    params: {
                        customer: selectedOrder,
                        isOrderEdit: true
                    }
                })
            } else if (createOrderRes.status === 'Failed') {
                errorHandler(createOrderRes)
            }
            setUpdateLoading(false)

        } catch (error) {
            console.log('error while creating order', error)
            setUpdateLoading(false)
            errorHandler(error)
        }
    }


    const onPressAddNewProduct = () => {
        const orderInfo = { ...orderDetails }
        dispatch(addProductsToCartFromDetailsCart(orderInfo.products))
        delete orderInfo.products
        dispatch(addSelectedCustomerForOrder(orderInfo))
        dispatch(resetProductCategoryRoute())
        navigation.navigate("OrderStack", {
            screen: "NewCreateOrder",
            params: {
                isOrderEdit: true,
                editOrderDetails: orderDetails
            }
        })
    }

    return (
        <>
            <EditOrderScreenComponent
                navigation={navigation}
                showModel={showModel}
                setShowModel={setShowModel}
                Cancel={Cancel}
                Confirm={Confirm}
                uiConfiguration={uiConfiguration}
                setFormControls={setFormControls}
                formControls={formControls}
                readOnly={readOnly}
                orderDetails={orderDetails}
                onUpdateOrder={onUpdateOrder}
                updateLoading={updateLoading}
                loading={loading}
                buttonLoading={buttonLoading}
                selectedOrder={selectedOrder}
                onPressAddNewProduct={onPressAddNewProduct}
                orderDetailsStatus={orderDetailsStatus}
            />
        </>
    )

}


export default EditOrderScreen