
import React, { useState } from 'react'
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'

import { Colors, FontFamily, FontSize } from "../../config/constants";
import InitialIcon from '../sub_components/InitialIcon'
import { getInitialLetterOfName, getStatusBgColor, getStatusColor } from '../../utils/general'
import { priceView } from '../../utils/general'

const OrderListCard = ({ item, selectedCustomer, onPressCard, disabled = false }) => {
    return (

        <View style={[styles.colLayout]}>
            <TouchableOpacity onPress={() => onPressCard(item)} disabled={disabled} >
                <View style={styles.rowLayout}>
                    <InitialIcon initials={getInitialLetterOfName(item.customerName ? item.customerName : item.storeName)} />
                    <View style={styles.colPaddingLeft}>
                        <View style={styles.rowFlex}>
                            <Text style={styles.text1}>{item.customerName ? item.customerName : item.storeName}</Text>
                            {
                                (item.orderId || item.transactionId) ?
                                    <Text style={styles.text2}>{item.orderId ? 'Order ID: ' + item.orderId : 'Transaction ID: ' + item.transactionId}</Text>
                                    : null
                            }
                            {
                                (item.orderDate || item.paymentDate) ?
                                    <Text style={styles.text2}>{item.orderDate ? 'Order Date: ' + item.orderDate : item.paymentDate}</Text>
                                    : null
                            }
                            {
                                item.paidAmount ?
                                    <Text style={styles.text2}>{'Paid Amount: \u20B9' + priceView(item.paidAmount)}</Text>
                                    : null
                            }
                            {
                                item.refundAmount ?
                                    <Text style={styles.text2}>{'Refund Amount: \u20B9' + priceView(item.refundAmount)}</Text>
                                    : null
                            }
                        </View>
                        <View style={styles.rowFlexEnd}>
                            <View style={{ flexDirection: 'row' }}>
                                <Text style={styles.text1}>{"\u20B9" + " "}</Text>
                                {
                                    (item.amount || item.orderTotalAmount) ?
                                        <Text style={styles.text1}>{item.amount ? priceView(item.amount) : priceView(item.orderTotalAmount)}</Text>
                                        : null
                                }
                            </View>
                            {
                                item.orderStatus ? (
                                    <Text style={[styles.orderStatusText, { backgroundColor: getStatusBgColor[item.orderStatus], color: getStatusColor[item.orderStatus] }]}>{item.orderStatus}</Text>
                                ) : null
                            }
                            {
                                item.paymentStatus ? (
                                    <Text style={[styles.orderStatusText, { backgroundColor: getStatusBgColor[item.paymentStatus], color: getStatusColor[item.paymentStatus] }]}>{item.paymentStatus}</Text>
                                ) : null
                            }
                            {
                                item.refundStatus ? (
                                    <Text style={[styles.orderStatusText, { backgroundColor: getStatusBgColor[item.refundStatus], color: getStatusColor[item.refundStatus] }]}>{item.refundStatus}</Text>
                                ) : null
                            }
                        </View>
                    </View>
                </View>
            </TouchableOpacity>
        </View>


    )
}


const styles = StyleSheet.create({
    text1: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 15,
        lineHeight: 20,
        color: Colors.textPrimary,
        fontStyle: 'normal',
        paddingBottom: 4
    },
    text2: {
        fontFamily: FontFamily.Manrope,
        fontSize: FontSize.body6_size,
        lineHeight: 16.5,
        color: Colors.primaryText
    },
    orderStatusText: {
        fontFamily: FontFamily.componentsButtonLarge,
        fontSize: 10,
        lineHeight: 12,
        color: Colors.primaryText,
        fontStyle: 'normal',
        padding: 5,
        borderRadius: 5
    },
    colLayout: {
        flex: 1,
        flexDirection: 'column',
        backgroundColor: Colors.cardBase,
        marginTop: 2,
        borderRadius: 20,
        padding: 20,
        paddingBottom: 15
    },
    rowLayout: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignContent: 'center'
    },
    colPaddingLeft: {
        flex: 1,
        flexDirection: 'row',
        paddingLeft: 15
    },
    rowFlex: {
        flex: 1.5,
        flexDirection: 'column',
        justifyContent: 'space-between',
        //backgroundColor:'yellow'
    },
    rowFlexEnd: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        //backgroundColor:'red'
    },
    showMoreStyle: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        paddingTop: 15
    },
    paymentType: {
        fontFamily: FontFamily.componentsButtonLarge,
        fontSize: 12,
        lineHeight: 14,
        color: Colors.primaryText,
        padding: 5
    }
})

export default OrderListCard











