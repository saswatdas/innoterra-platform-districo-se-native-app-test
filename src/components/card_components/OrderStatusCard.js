import React from "react"
import { View, Text, StyleSheet } from "react-native"



import { Colors, FontFamily } from '../../config/constants'
import { genericStyles, commonStyles } from '../../config/styles'


import SvgImageViewer from "../sub_components/SvgImageViewer"


import DeliverySuccessIcon from '../../assets/svg/delivery.svg'
import OrderStatus from '../../assets/svg/order_status.svg'




const OrderStatusCard = (props) => {

    const {
        orderDetails
    } = props

    const getColorBasedOnStatus = (status) => {
        if (['Pending', 'In Transit'].includes(status)) {
            return Colors.beige_200
        } else if (['Rejected', 'Cancelled'].includes(status)) {
            return Colors.gray_200
        } else if (['Approved', 'Delivered', 'Order Placed', 'Order Confirmed', 'Shipped'].includes(status)) {
            return Colors.happyGreen4
        }
    }

    const getTextBasedOnStatus = (status) => {
        if (status === 'Rejected') {
            return orderDetails.cancelled_date
        } else if (status === 'Approved') {
            return orderDetails.approved_date
        } else if (status === 'Cancelled') {
            return orderDetails.cancelled_date
        } else if ((status === 'Delivered') || (status === 'Shipped')) {
            return orderDetails.deliveryDate
        }
    }

    return (
        <>
            <View style={[styles.statusWrapper, { backgroundColor: getColorBasedOnStatus(orderDetails.orderStatus) }]}>
                <SvgImageViewer LocalIcon={orderDetails.orderStatus === 'Delivered' ? DeliverySuccessIcon : OrderStatus} height={35} width={35} />
                {
                    orderDetails.orderStatus !== 'Pending' ? (
                        <View style={styles.colPaddingLeft}>
                            <Text style={styles.orderStatusText}>{orderDetails.orderStatus}</Text>
                            <Text style={styles.text1}>{getTextBasedOnStatus(orderDetails.orderStatus)}</Text>
                        </View>
                    ) : (
                        <View style={{paddingLeft: 10}}>
                            <Text style={styles.orderStatusText}> Status: {orderDetails.orderStatus}</Text>
                        </View>
                    )
                }
            </View>

            <View style={styles.rowFlex}>
                <View style={styles.colCenterFlex}>
                    {
                        orderDetails?.orderId &&
                        <Text style={styles.text1}>Order ID: {orderDetails.orderId}</Text>
                    }
                    {
                        orderDetails?.orderDate &&
                        <Text style={styles.text1}>Order Date: {orderDetails.orderDate}</Text>
                    }
                </View>
                { orderDetails.delivery_id &&
                <View style={styles.colCenterFlex}>
                    <Text style={styles.text1}>Delivery ID: {orderDetails.delivery_id}</Text>
                    <Text style={styles.text1}>Vehicle No:: {orderDetails.vehicle_no}</Text>
                </View>
                }
            </View>
        </>
    )
}


const styles = StyleSheet.create({

    statusWrapper: {
        flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', padding: 12, borderRadius: 12
    },
    orderStatusText: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 12,
        lineHeight: 18,
        color: Colors.primaryText,
        fontStyle: 'normal',
    },
    text1: {
        fontFamily: FontFamily.Manrope,
        fontSize: 12,
        lineHeight: 16,
        color: Colors.text3,
        fontStyle: 'normal',
        paddingBottom: 4
    },
    colPaddingLeft: { 
        flexDirection: 'column', 
        paddingLeft:10 
    },
    rowFlex: { 
        flexDirection:'row', 
        paddingTop: 12, 
        paddingBottom: 32
    },
    colCenterFlex: {
        flex: 0.5, 
        flexDirection:'column', 
        justifyContent:'center'
    }
})

export default OrderStatusCard 




