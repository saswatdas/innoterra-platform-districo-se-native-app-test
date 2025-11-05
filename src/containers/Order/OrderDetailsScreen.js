import React, { useState, useCallback, useEffect } from 'react'

import { useNavigation, useFocusEffect, useIsFocused } from "@react-navigation/native"
import { useDispatch, useSelector } from 'react-redux'

import OrderDetailsScreenComponent from '../../components/Order/OrderDetailsScreenComponent'
import { Colors } from '../../config/constants'
import { fetchOrderDetails, getEditTotals } from '../../store/slices/orderSlice'



const OrderDetailsScreen = (props) => {

    const navigation = useNavigation()
    const isFocused = useIsFocused()
    const dispatch = useDispatch()
    const readOnly = true

    const loading = useSelector((state) => state.order.status)
    const selectedOrder = useSelector((state) => state.order.selectedOrder)
    const orderDetails = useSelector((state) => state.order.orderDetails)

    useEffect(() => {
        if (orderDetails && Object.keys(orderDetails).length > 0) {
            dispatch(getEditTotals())
        }

    }, [orderDetails, dispatch])


    useFocusEffect(
        useCallback(() => {
            dispatch(fetchOrderDetails({ orderId: selectedOrder.orderId }))
        }, [isFocused])
    )

    return (
        <>
            <OrderDetailsScreenComponent
                orderDetails={orderDetails}
                readOnly={readOnly}
                loading={loading}
                selectedOrder={selectedOrder}
            />
        </>
    )

}


export default OrderDetailsScreen