import React, { useState, useCallback, useEffect } from 'react'
import RequestMarkdownScreenComponent from '../../components/Order/RequestMarkdownScreenComponent'
import { handleFinalOnSubmit, ERROR_MESSAGES, COMMON_REGEXES, getUpdatedValuesOnly, validateFormControl2 } from '../../components/InnoterraFormComponents/InnoterraReactNativeFormHelper'
import { useFocusEffect, useIsFocused } from "@react-navigation/native"
import { useDispatch, useSelector } from 'react-redux'
import { fetchOrderDetails } from '../../store/slices/orderSlice'
import { errorHandler } from '../../utils/errorHandling'
import { useLazyGetOrderDetailsQuery } from '../../api/OrderServices'
import { mandatoryHeadersOption } from '../../utils/mandatoryHeaders'

const RequestMarkdownScreen = (props) => {

    const readOnly = false
    const isFocused = useIsFocused()
    const dispatch = useDispatch()

    // const selectedOrder = useSelector((state) => state.order.selectedOrder)
    // const orderDetails = useSelector((state) => state.order.orderDetails)

    const [getOrderDetails] = useLazyGetOrderDetailsQuery()
    const selectedOrder = props.route.params.order

    const [orderDetails, setOrderDetails] = useState()
    const [buttonLoading, setButtonLoading] = useState(false)
    const [loading, setLoading] = useState(false)

    const rawFormData = {
        sku: {
            value: '',
            error: null,
            options: [],
            dbValue: '',
            isDisabled: false,
        }
    }

    useFocusEffect(
        useCallback(() => {
            setFormControls(rawFormData)
            // dispatch(fetchOrderDetails({ orderId: selectedOrder.orderId }))
            setProductList()
        }, [isFocused])
    )

    const sectionArrangement = [
        {
            uiArrangements: ['sku']
        }
    ]

    const uiConfiguration = { // onsubmit functions should come ver here to be handled withing config
        uiControls: {
            sku: {
                label: 'SKU',
                name: 'sku',
                type: 'single-select',
                text_type: 'string',
                isRequired: true,
                isValidationRequired: true,
                errorMessage: ERROR_MESSAGES.SELECT_OPTION,
                validationRules: {
                    regex_test: [
                        COMMON_REGEXES.MANDATORY_DROP_DOWN_FIELD_REGEX,
                    ]
                }
            }
        },
        sectionArrangements: sectionArrangement,
        onSubmit: async (fieldLabel, value, higherLevelFieldLabel = null) => {
            handleFinalOnSubmit(fieldLabel, value, formControls, uiConfiguration, setFormControls, submitFormData, higherLevelFieldLabel)
        }
    }

    const submitFormData = async (formData) => {
        return { return_code: 1 }
    }

    const [formControls, setFormControls] = useState(rawFormData)

    const setProductList = async () => {
        try {
            setLoading(true)
            const tempFormControl = rawFormData
            const headerOptions = await mandatoryHeadersOption()
            const payload = {
                orderId: selectedOrder.orderId,
                headerOptions: headerOptions
            }
            const response = await getOrderDetails(payload).unwrap()
            //console.log("response:-",response)
            if (response.status === 'Success') {
                tempFormControl.sku.options = response.orderDetails.products
                setOrderDetails({...response.orderDetails, ...{ 'orderStatus': selectedOrder.orderStatus }})
            } else {
                errorHandler(response)
            }
            setFormControls(tempFormControl)
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log('error creating the farmer', error)
            errorHandler(error)
        }
    }

    const onSubmit = async () => {
        try {
            setButtonLoading(true)
            const isValid = validateFormControl2(uiConfiguration, formControls, setFormControls)
            console.log('isValid', isValid)
            if (isValid === false) {
                setButtonLoading(false)
                return
            } else {
                const formData = getUpdatedValuesOnly(formControls, uiConfiguration)
                console.log('getUpdatedValuesOnly', formData)

                const selectedObj = formControls.sku.options.filter(elem => {
                    return elem.value === formData.sku
                })
                console.log("selectedObj:-", selectedObj)

                setButtonLoading(false)
                props.navigation.navigate('EditMarkdown', {
                    orderDetails: selectedOrder,
                    skuValue: selectedObj[0]
                })
            }
        } catch (error) {
            setButtonLoading(false)
            console.log('error creating the farmer', error)
            errorHandler(error)
        }
    }

    return (
        <>
            <RequestMarkdownScreenComponent
                orderDetails={orderDetails}
                onSubmit={onSubmit}
                uiConfiguration={uiConfiguration}
                setFormControls={setFormControls}
                formControls={formControls}
                readOnly={readOnly}
                loading={loading}
                buttonLoading={buttonLoading} />
        </>
    )

}

export default RequestMarkdownScreen