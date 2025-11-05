import React, { useState, useCallback, useEffect } from 'react'
import { useFocusEffect, useIsFocused, useNavigation } from '@react-navigation/native'
import { useDispatch, useSelector } from 'react-redux'

import { Colors } from '../../config/constants'
import { toastAndroid, throwAlert, validateOrderGeoCoordinates } from '../../utils/general'
import { navigateToHome } from '../../utils/service'
import MyCartScreenComponent from '../../components/Order/MyCartScreenComponent'
import { fetchLastMinuteItems, fetchDeliverySlot } from '../../store/slices/commonOrderSlice'
import { useCreateOrderMutation } from '../../api/Cart'
import { useUpdateOrderMutation } from '../../api/OrderServices'
import { handleFinalOnSubmit, ERROR_MESSAGES, COMMON_REGEXES, getUpdatedValuesOnly, validateFormControl2 } from '../../components/InnoterraFormComponents/InnoterraReactNativeFormHelper'
import { mandatoryHeadersOptionBasedOnRole } from '../../utils/mandatoryHeaders'
import { errorHandler } from '../../utils/errorHandling'
import { getLocation1 } from '../../utils/Location'


const CustomerScreen = (props) => {

    const navigation = useNavigation()
    const isFocused = useIsFocused()
    const dispatch = useDispatch()

    const { marketPlaceSettings } = useSelector(state => state.user)
    //console.log("marketPlaceSettings", marketPlaceSettings)
    const selectedCustomer = useSelector((state) => state.customer.selectedCustomerForOrder)
    const cart = useSelector((state) => state.cart)
    const lastMinuteItem = useSelector((state) => state.commonOrder.lastMinuteItem)
    const deliverSlotOtions = useSelector((state) => state.commonOrder.deliverySlot)
    const [isOrderEdit, setIsOrderEdit] = useState(props.route.params?.isOrderEdit)

    const [createOrder] = useCreateOrderMutation()
    const [updateOrder] = useUpdateOrderMutation()

    const [loading, setLoading] = useState(false)
    const [isLocationFaked, setIsLocationFaked] = useState(false)
    const [geoLocation, setGeoLocation] = useState({})

    const rawFormData = {
        deliverSlot: {
            value: '',
            error: null,
            options: [],
            dbValue: '',
            isDisabled: false,
            onSubmitHandler: (fieldLabel, value, _updatedFormControls) => onDeliverySlotChange(fieldLabel, value, _updatedFormControls)
        },
        preferredDeliverySlot: {
            value: '',
            error: null,
            options: [],
            dbValue: '',
            isDisabled: true,
            // onSubmitHandler: (fieldLabel, value, _updatedFormControls) => onDeliverySlotChange(fieldLabel, value, _updatedFormControls)
        }
    }

    const sectionArrangement = [
        {
            sectionTitle: 'Delivery Date',
            uiArrangements: ['deliverSlot']
        },
        {
            sectionTitle: 'Preferred Delivery Slot',
            uiArrangements: ['preferredDeliverySlot']
        }
    ]

    const [uiConfiguration, setUIConfiguration] = useState({ // onsubmit functions should come ver here to be handled withing config
        uiControls: {
            deliverSlot: {
                label: 'Delivery Date',
                name: 'deliverSlot',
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
            },
            preferredDeliverySlot: {
                label: 'Preferred Delivery Slot',
                name: 'preferredDeliverySlot',
                type: 'single-select',
                text_type: 'string',
                isRequired: true,
                // isValidationRequired: true,
                // errorMessage: ERROR_MESSAGES.SELECT_OPTION,
                // validationRules: {
                //     regex_test: [
                //         COMMON_REGEXES.MANDATORY_DROP_DOWN_FIELD_REGEX,
                //     ]
                // }
            }
        },
        sectionArrangements: sectionArrangement,
        onSubmit: async (fieldLabel, value, higherLevelFieldLabel = null) => {
            handleFinalOnSubmit(fieldLabel, value, formControls, uiConfiguration, setFormControls, submitFormData, higherLevelFieldLabel)
        }
    })
    const [formControls, setFormControls] = useState(rawFormData)

    useFocusEffect(
        useCallback(() => {
            getLocation1(positon => {
                console.log('Current Coordinates:', positon)
                if (!positon.mocked) {
                    setGeoLocation(positon.coords)
                } else {
                    setIsLocationFaked(true)
                }
            });
            setIsOrderEdit(props.route.params?.isOrderEdit)
            setFormControls(rawFormData)
            dispatch(fetchDeliverySlot())
            dispatch(fetchLastMinuteItems({ customerId: selectedCustomer.customerId }))
        }, [isFocused])
    )

    useEffect(() => {
        if (isLocationFaked) {
            throwAlert({ message: 'Please turn off fake GPS to get the correct location', cb: navigateToHome })
        }
    }, [isLocationFaked])

    useEffect(() => {
        const updatedFormControls = { ...formControls }
        updatedFormControls.deliverSlot.options = deliverSlotOtions
        //console.log("deliverSlotOtions", deliverSlotOtions)
        if (deliverSlotOtions.length === 1) {
            updatedFormControls.deliverSlot.value = deliverSlotOtions[0].value
            updatedFormControls.deliverSlot.isDisabled = true

            if (deliverSlotOtions[0].slots.length === 1) {
                updatedFormControls.preferredDeliverySlot.options = deliverSlotOtions[0].slots
                updatedFormControls.preferredDeliverySlot.value = deliverSlotOtions[0].slots[0].value
                updatedFormControls.preferredDeliverySlot.isDisabled = true
            } else {
                updatedFormControls.preferredDeliverySlot.options = deliverSlotOtions[0].slots
                if (deliverSlotOtions[0].slots.length > 0) {
                    updatedFormControls.preferredDeliverySlot.value = deliverSlotOtions[0].slots[0].value
                }
                updatedFormControls.preferredDeliverySlot.isDisabled = false
            }
        } else {
            if (deliverSlotOtions.length > 0) {
                const tomorrow = new Date();
                tomorrow.setDate(tomorrow.getDate() + 1);
                const formattedTomorrow = tomorrow.toISOString().split('T')[0];
                const selectedValue = deliverSlotOtions.filter(elem => elem.value === formattedTomorrow)

                if(selectedValue.length > 0){
                    updatedFormControls.deliverSlot.value = selectedValue[0].value

                    if (selectedValue[0].slots.length === 1) {
                        updatedFormControls.preferredDeliverySlot.options = selectedValue[0].slots
                        updatedFormControls.preferredDeliverySlot.value = selectedValue[0].slots[0].value
                        updatedFormControls.preferredDeliverySlot.isDisabled = true
                    } else {
                        updatedFormControls.preferredDeliverySlot.options = selectedValue[0].slots
                        if (selectedValue[0].slots.length > 0) {
                            updatedFormControls.preferredDeliverySlot.value = selectedValue[0].slots[0].value
                        }
                        updatedFormControls.preferredDeliverySlot.isDisabled = false
                    }
                }

            }
        }


        setFormControls(updatedFormControls)
    }, [deliverSlotOtions])


    const onDeliverySlotChange = (fieldLabel, value, _updatedFormControls) => {
        const tempFormControls = { ..._updatedFormControls }
        const options = formControls[fieldLabel].options
        tempFormControls.preferredDeliverySlot.value = ''
        if (value) {
            const selectedValue = options.filter(elem => elem.value === value)

            if (selectedValue && selectedValue.length > 0) {
                tempFormControls.preferredDeliverySlot.options = selectedValue[0].slots

                if (selectedValue[0].slots.length === 1) {
                    tempFormControls.preferredDeliverySlot.value =  selectedValue[0].slots[0].value
                    tempFormControls.preferredDeliverySlot.isDisabled = true
                } else {
                    if (selectedValue[0].slots.length > 0) {
                        tempFormControls.preferredDeliverySlot.value = selectedValue[0].slots[0].value
                    }
                    tempFormControls.preferredDeliverySlot.isDisabled = false
                }
            }
        }
        // console.log("tempFormControls.preferredDeliverySlot.options--------------", tempFormControls.preferredDeliverySlot.options)
        setFormControls(tempFormControls)
    }


    const submitFormData = async (formData) => {
        return { return_code: 1 }
    }

    const onConfrimOrder = async () => {
        try {
            const headerOptions = await mandatoryHeadersOptionBasedOnRole()
            setLoading(true)
            const isValid = validateFormControl2(uiConfiguration, formControls, setFormControls)
            console.log('isValid', isValid)
            if (isValid === false) {
                setLoading(false)
                return
            }

            isGeoValid = validateOrderGeoCoordinates(selectedCustomer, marketPlaceSettings, geoLocation)

            if (isGeoValid === 0) {
                setLoading(false)
                return
            }

            const formData = getUpdatedValuesOnly(formControls, uiConfiguration)
            const timeSlot = formData.preferredDeliverySlot.split('-')
            const products = cart.cartItems.map((item) => {
                const newItem = { productId: item.productId, business: item.business, quantity: item.quantity }
                if (item.variantId) {
                    newItem.variantId = item.variantId
                }
                return newItem
            })

            const orderPayload = {
                body: {
                    customerId: selectedCustomer.customerId,
                    deliverySlot: {
                        date: formData.deliverSlot,
                        fromTime: timeSlot[0],
                        toTime: timeSlot[1]
                    },
                    products
                },
                headerOptions: headerOptions
            }

            const createOrderRes = await createOrder(orderPayload).unwrap()
            console.log('order created successfully', createOrderRes)

            if (createOrderRes.status === 'Success') {
                toastAndroid(createOrderRes.message)
                navigation.navigate('CreateOrderSuccess', {
                    customer: { ...selectedCustomer, orderId: createOrderRes.orderId },
                    isOrderEdit: isOrderEdit,
                    alreadyPlaced: (createOrderRes.message === "You have already placed an order") ? true : false
                })
            } else if (createOrderRes.errorCode === -1) {
                errorHandler(createOrderRes)
            }
            setLoading(false)

        } catch (error) {
            console.log('error while creating order', error)
            errorHandler(error)
            setLoading(false)
        }
    }

    const onUpdateOrder = async () => {
        try {
            const headerOptions = await mandatoryHeadersOptionBasedOnRole()
            setLoading(true)
            const products = cart.cartItems.map((item) => {
                const newItem = { productId: item.productId, business: item.business, quantity: item.quantity }
                if (item.variantId) {
                    newItem.variantId = item.variantId
                }
                return newItem
            })
            const orderPayload = {
                orderId: selectedCustomer.orderId,
                body: {
                    products: products
                },
                headerOptions: headerOptions
            }
            console.log('update order payload', orderPayload, selectedCustomer.orderId)

            const createOrderRes = await updateOrder(orderPayload).unwrap()
            console.log('order updated successfully', createOrderRes)

            if (createOrderRes.status === 'Success') {
                toastAndroid(createOrderRes.message)
                navigation.navigate('CreateOrderSuccess', {
                    customer: selectedCustomer,
                    isOrderEdit: isOrderEdit
                })
            } else if (createOrderRes.errorCode === -1) {
                errorHandler(createOrderRes)

            }
            setLoading(false)

        } catch (error) {
            console.log('error while updating order', error)
            errorHandler(error)
            setLoading(false)
        }
    }



    return (
        <>
            <MyCartScreenComponent
                navigation={navigation}
                selectedCustomer={selectedCustomer}
                lastMinuteItem={lastMinuteItem}
                cart={cart}
                onConfrimOrder={onConfrimOrder}
                loading={loading}
                uiConfiguration={uiConfiguration}
                setFormControls={setFormControls}
                formControls={formControls}
                isOrderEdit={isOrderEdit}
                onUpdateOrder={onUpdateOrder}
            />
        </>
    )

}


export default CustomerScreen