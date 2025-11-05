
import React from "react"
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from "react-native"
import { useDispatch, useSelector } from 'react-redux'

import PlusMinusComponent from '../InnoterraFormComponents/PlusMinusComponent'


import { addToCart, removeFromCart, deleteItemFromCart, decreaseCart } from '../../store/slices/addToCartSlice'
import { addProducts, decrementProduct, removeFromCartProduct } from '../../store/slices/productSlice'
import { addFrequentProducts, decrementFreqentProduct,removeFromFreqentProduct } from '../../store/slices/commonOrderSlice'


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
        order_summary
    } = props




    return (
        <>
            {
                order_summary && order_summary.length ? (
                    order_summary.map((item) => {
                        const key = item.variantId ? item.productId + item.sellerName + item.variantId : item.productId + item.sellerName

                        return (
                            <View key={key}>
                                <View style={[styles.cartColumnLayout]}>
                                    <View style={[genericStyles.flexOne, genericStyles.rowBetween]}>
                                        <View style={[genericStyles.flexOne, genericStyles.columnStart]}>
                                            {
                                                item.brandName ? <Text style={[styles.cartProductTitle]}>{item.brandName}</Text> : null
                                            }
                                            <Text style={[styles.cartProductVariant]}>{item.productName}</Text>
                                            <Text style={[styles.cartProductDescription]}>Sold By: {item.sellerName}</Text>
                                        </View>
                                        <View style={[{ flex: 1, flexDirection: 'column', justifyContent: 'space-between', alignItems: 'flex-end' }]}>
                                            <Text style={[styles.cartProductPriceText]}>{"\u20B9" + " " + item.productPrice}</Text>
                                            {
                                                item.productDiscount && item.productOldPrice ? (
                                                    <View style={genericStyles.rowBetween}>
                                                        <Text style={[styles.cartProductDiscount, { color: 'red' }]}>-{item.productDiscount}%</Text>
                                                        <Text style={[styles.cartProductDiscount, { textDecorationLine: 'line-through' }]}>{"\u20B9" + " " + item.productOldPrice}</Text>
                                                    </View>
                                                ) : null
                                            }
                                            <Text style={[styles.cartProductStockText]}>{item.stocksAvailable} in Stock</Text>
                                        </View>
                                    </View>
                                    <View style={[genericStyles.flexOne, genericStyles.rowBetween, {paddingVertical:10}] }>      
                                        <View style={{flexDirection:"row",width:"50%"}}>
                                            {
                                                item.se_discount && item.se_discount > 0 ? (
                                                    <>
                                                    <Text style={[styles.cartProductSEDiscount]}>SE Discount:</Text>
                                                    <Text style={[styles.cartProductSEDiscount, { backgroundColor: Colors.primaryHappyBlue6 }]}>{item.se_discount}</Text> 
                                                    </>
                                                ) : null
                                            }
                                        </View>
                                    </View>
                                    <View style={genericStyles.flexOne, genericStyles.rowBetween}>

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
                                                <PlusMinusComponent
                                                    count={item.quantity}
                                                    disableAdd={item.quantity >= item.stocksAvailable ? true : false}
                                                    onPlusClick={() => {
                                                        dispatch(addProducts(item))
                                                        dispatch(addToCart(item))
                                                        dispatch(addFrequentProducts(item))
                                                    }}
                                                    onClickMinus={() => {
                                                        dispatch(decrementProduct(item))
                                                        if (item.quantity > 1) {
                                                            dispatch(decreaseCart(item))
                                                            dispatch(decrementFreqentProduct(item))
                                                        } else {
                                                            dispatch(removeFromCart(item))
                                                            dispatch(removeFromFreqentProduct(item))
                                                        }
                                                    }}
                                                />
                                                <TouchableOpacity style={{ paddingLeft: 5 }} onPress={() => {
                                                    dispatch(removeFromCart(item))
                                                    dispatch(removeFromCartProduct(item))
                                                    dispatch(removeFromFreqentProduct(item))
                                                }}>
                                                    <SvgImageViewer LocalIcon={Delete} height={22} width={22} />
                                                </TouchableOpacity>
                                            </View>

                                    </View>
                                </View>
                                {
                                    item.quantity >= item.stocksAvailable ? (
                                        <View style={styles.cartProductStockCountLayout}>
                                            <SvgImageViewer LocalIcon={Alert} height={20} width={20} />
                                            <Text style={[styles.cartProductStockText]}>{item.stocksAvailable} pack in stock. You can only order upto {item.stocksAvailable}</Text>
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
    cartProductVariant: {
        fontFamily: FontFamily.ManropeBold,
        fontSize: 14,
        lineHeight: 16,
        color: Colors.primaryText,
        paddingTop: 5
    },
    cartProductTitle: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 12,
        lineHeight: 12,
        color: Colors.primaryText,
        paddingTop: 5
    },
    cartProductDescription: {
        fontFamily: FontFamily.Manrope,
        fontSize: 12,
        lineHeight: 16,
        color: Colors.text3,
        paddingTop: 5,
        //paddingBottom: 10
    },
    cartProductSEDiscount: {
        fontFamily: FontFamily.Manrope,
        fontSize: 12,
        color: Colors.alartColor,
        borderRadius: 5,
        padding: 5
    },

    cartProductStockText: {
        fontFamily: FontFamily.Manrope,
        fontSize: 12,
        lineHeight: 14,
        color: Colors.alartColor,
        fontStyle: 'normal',
        borderRadius: 5,
        paddingLeft:5
    },
    cartProductStockCountLayout: {
        justifyContent: 'center',
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.happyBeige4,
        height: 26
    },
    cartColumnLayout: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'space-between',
        paddingRight: 10,
        borderWidth: 1,
        marginTop: 15,
        borderRadius: 10,
        borderColor: Colors.primaryHappyBlue6,
        padding: 10
    },
    cartProductDiscount: {
        fontFamily: FontFamily.Manrope,
        fontSize: 12,
        lineHeight: 15,
        color: Colors.primaryText,
        paddingLeft: 10
    },
    cartProductPriceText: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 16,
        lineHeight: 18,
        color: Colors.primaryText,
        paddingBottom: 5
    },

    cartButton: { width:"50%", backgroundColor: Colors.primaryHappyBlue6, borderRadius: 10 },
    cartButtonText: { color: Colors.primaryFarmlinkGreen, fontFamily: FontFamily.ManropeSemiBold, fontSize: 12 },

})

export default OrderSummaryCard




