
import React from "react"
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from "react-native"
import { useDispatch, useSelector } from 'react-redux'

import PlusMinusComponent from '../InnoterraFormComponents/PlusMinusComponent'


import { addToEditCart, removeFromEditCart, deleteItemFromCart, decreaseEditCart } from '../../store/slices/orderSlice'
import { addProducts, decrementProduct, removeFromCartProduct } from '../../store/slices/productSlice'



import { Colors, FontFamily } from '../../config/constants'
import { genericStyles, commonStyles } from '../../config/styles'


import SvgImageViewer from "../sub_components/SvgImageViewer"
import LeftIconButton from "../sub_components/LeftIconButton"

import Delete from '../../assets/svg/delete.svg'
import Line from '../../assets/svg/line.svg'
import Plus from '../../assets/svg/plus.svg'
import Alert from '../../assets/svg/notification_alert.svg'
import DropDownIcon from '../../assets/svg/dropdown.svg'


const OrderSummaryCard = (props) => {

    const dispatch = useDispatch()

    const {
        order_summary,
        readOnly = false
    } = props

    return (
        <>
            {
                order_summary && order_summary.length ? (
                    order_summary.map((item) => {
                        const key = item.variantId ? item.productId + item.sellerName + item.variantId : item.productId + item.sellerName
                        return (
                            <View key={key}>
                                <View style={[styles.editCartColumnLayout]}>
                                    <View style={[genericStyles.flexOne, genericStyles.rowBetween]}>
                                        <View style={[genericStyles.flexOne, genericStyles.columnStart]}>
                                            {
                                                item.brandName ? <Text style={[styles.productTitle]}>{item.brandName}</Text> : null
                                            }             
                                            <Text style={[styles.variant]}>{item.productName}</Text>
                                            <Text style={[styles.discreption]}>Sold By: {item.sellerName}</Text>
                                        </View>

                                        <View style={[{ flex: 1, flexDirection: 'column', justifyContent: "flex-start", alignItems: 'flex-end' }]}>
                                            <Text style={[styles.priceText]}>{"\u20B9" + " " + item.productPrice}</Text>
                                            {
                                                item.productDiscount && item.productOldPrice ? (
                                                    <View style={genericStyles.rowBetween}>
                                                        <Text style={[styles.discount, { color: 'red' }]}>-{item.productDiscount}%</Text>
                                                        <Text style={[styles.discount, { textDecorationLine: 'line-through' }]}>{"\u20B9" + " " + item.productOldPrice}</Text>
                                                    </View>
                                                ) : null
                                            }

                                        </View>                                   
                                      
                                    </View>

                                    <View style={[genericStyles.flexOne, genericStyles.rowBetween]}>
                                        {
                                            item.se_discount && item.se_discount > 0 ? (
                                                <View style={[genericStyles.flexOne, genericStyles.rowBetween, {  paddingVertical: 5, justifyContent: "space-between", alignContent:"center"  }]}>
                                                    <Text style={[styles.se_discount]}>SE Discount:</Text>
                                                    <Text style={[styles.se_discount, { backgroundColor: Colors.primaryHappyBlue6 }]}>{item.se_discount}</Text>
                                                </View>
                                            ) : null
                                        }
                                    </View>

                                    <View style={[genericStyles.flexOne, genericStyles.rowBetween]}>
                                        {
                                            item.variantId ? (
                                                <LeftIconButton
                                                    buttonText={item.variantName}
                                                    buttonStyle={styles.cartButton}
                                                    textStyle={styles.cartButtonText}
                                                    disabled={true}
                                                />
                                            ) : null
                                        }
                                        <View style={genericStyles.rowCenterBetween}>
                                                {
                                                    readOnly ? (

                                                        <Text style={styles.qtyText}> Qty: {item.quantity}</Text>

                                                    ) : (
                                                        <PlusMinusComponent
                                                            readOnly={readOnly}
                                                            count={item.quantity}
                                                            disableAdd={item.quantity >= item.stocksAvailable ? true : false}
                                                            onPlusClick={() => {
                                                                dispatch(addToEditCart(item))
                                                            }}
                                                            onClickMinus={() => {
                                                                if (item.quantity > 1) {
                                                                    dispatch(decreaseEditCart(item))
                                                                } else {
                                                                    dispatch(removeFromEditCart(item))
                                                                }
                                                            }}
                                                        />
                                                    )
                                                }
                                                {
                                                    !readOnly ? (
                                                        <TouchableOpacity disabled={readOnly} style={{ paddingLeft: 5 }} onPress={() => {
                                                            dispatch(removeFromEditCart(item))
                                                        }}>
                                                            <SvgImageViewer LocalIcon={Delete} height={25} width={25} />
                                                        </TouchableOpacity>
                                                    ) : null
                                                }
                                        </View>
                                    </View>

                                </View>
                                {
                                    item.quantity >= item.stocksAvailable ? (
                                        <View style={styles.stockCountLayout}>
                                            <SvgImageViewer LocalIcon={Alert} height={20} width={20} />
                                            <Text style={[styles.stockText]}>{item.stocksAvailable} pack in stock. You can only order upto {item.stocksAvailable}</Text>
                                        </View>
                                    ) : null
                                }
                            </View>
                        )
                    })
                ) : (
                    null
                )
            }
        </>
    )
}


const styles = StyleSheet.create({
    variant: {
        fontFamily: FontFamily.ManropeBold,
        fontSize: 14,
        lineHeight: 16,
        color: Colors.primaryText,
        paddingTop: 5
    },
    productTitle: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 12,
        lineHeight: 12,
        color: Colors.primaryText,
        paddingTop: 5
    },
    discreption: {
        fontFamily: FontFamily.Manrope,
        fontSize: 12,
        lineHeight: 16,
        color: Colors.text3,
        paddingTop: 5,
        paddingBottom: 10
    },
    se_discount: {
        fontFamily: FontFamily.Manrope,
        fontSize: 12,
        color: Colors.alartColor,
        borderRadius: 5,
        padding: 5
    },

    stockText: {
        fontFamily: FontFamily.Manrope,
        fontSize: 12,
        lineHeight: 14,
        color: Colors.alartColor,
        fontStyle: 'normal',
        borderRadius: 5,
        paddingTop: 10,
        paddingBottom: 5
    },
    stockCountLayout: {
        justifyContent: 'center',
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.happyBeige4,
        height: 26
    },
    editCartColumnLayout: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'space-between',
        marginTop: 15,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: Colors.primaryHappyBlue6,
        padding: 10
    },
    columnLayout: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'space-between',
        paddingRight: 10
    },
    countLayout: {
        paddingTop: 10,
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    colSpaceFlexStyle: {
        flex: 3,
        flexDirection: 'column',
        justifyContent: 'space-between'
    },
    rowSpaceFlexStyle: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    colFlexStartStyle: {
        flexDirection: 'column',
        justifyContent: 'flex-start'
    },
    colFlexEndStyle: {
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'flex-end'
    },
    rowSpaceFlexCenterAlignStyle: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 20
    },
    colFlexStyle: {
        flexDirection: 'column',
        justifyContent: 'space-between'
    },
    discount: {
        fontFamily: FontFamily.Manrope,
        fontSize: 12,
        lineHeight: 15,
        color: Colors.primaryText,
        // paddingBottom: 5,
        paddingLeft: 10
    },
    priceText: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 16,
        lineHeight: 18,
        color: Colors.primaryText,
        paddingBottom: 5,
        // paddingTop: 5
    },
    qtyText: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 12,
        lineHeight: 14,
        color: Colors.primaryText,
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'right'
    },
    cartButton: { width:"50%", backgroundColor: Colors.primaryHappyBlue6, borderRadius: 10 },
    cartButtonText: { color: Colors.primaryText, fontFamily: FontFamily.ManropeSemiBold, fontSize: 12 },

})

export default OrderSummaryCard




