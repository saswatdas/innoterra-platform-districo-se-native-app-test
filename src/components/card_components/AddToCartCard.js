
import React from "react"
import { View, Text, StyleSheet, FlatList } from "react-native"

import { useNavigation } from "@react-navigation/native"
import { useDispatch } from "react-redux"
import { addProductToCart, removeFromCart, deleteItemFromCart } from '../../store/slices/addToCartSlice';



import { Colors, FontFamily } from '../../config/constants'
import { genericStyles, commonStyles } from '../../config/styles'
import Button from "../sub_components/Button"
import LeftIconButton from "../sub_components/LeftIconButton"


import SvgImageViewer from "../sub_components/SvgImageViewer"

import Cart from '../../assets/svg/greenCartIcon.svg'
import Alert from '../../assets/svg/notification_alert.svg'
import DropDownIcon from '../../assets/svg/dropdownGreen.svg'

import SimpleStepper from './SimpleStepper'
import { selectProduct } from '../../store/slices/productSlice'


const OrderSummaryCard = ({ item, setShowHalfModal, loading }) => {
    const dispatch = useDispatch()
    return (
        <View>
            <View style={styles.addToCartCardLayout}>
                <View style={[genericStyles.flexOne, genericStyles.rowBetween]}>
                    <View style={[{ flex: 1 }, genericStyles.columnStart]}>
                        {
                            item.brandName ? <Text style={[styles.addToCartCardProductTitle]}>{item.brandName}</Text> : null
                        }
                        <Text style={[styles.addToCartCardQuantityTitle]}>{item.productName}</Text>
                        <Text style={[styles.addToCartCardDescription]}>Sold by: {item.sellerName}</Text>
                    </View>

                    <View style={{ flex: 1, flexDirection: 'column', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                        {
                            <View style={{ flex: 1, flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-end' }}>
                                <Text style={[styles.addToCartCardPriceText]}>{"\u20B9" + " " + item.defaultVariant.productPrice}</Text>
                                {
                                    item.defaultVariant.productDiscount > 0 && item.defaultVariant.productOldPrice > 0 ? (
                                        <View style={genericStyles.rowBetween}>
                                            <Text style={[styles.addToCartCardDiscount, { color: 'red' }]}>-{item.defaultVariant.productDiscount}%</Text>
                                            <Text style={[styles.addToCartCardDiscount, { textDecorationLine: 'line-through' }]}>{"\u20B9" + " " + item.defaultVariant.productOldPrice}</Text>
                                        </View>
                                    ) : null
                                }
                            </View>
                        }
                        <Text style={[styles.addToCartCardStockText]}>{item.defaultVariant.stocksAvailable} in stock</Text>   
                    </View>
                </View>
                <View style={[genericStyles.flexOne, genericStyles.rowBetween, {alignItems:"center"}]}>
                    {
                            item.variants && item.variants.length !== 0 ? (
                                <LeftIconButton
                                    onPress={() => {
                                        setShowHalfModal(true)
                                        dispatch(selectProduct(item))
                                    }}
                                    buttonText={item.variants[0].variantName}
                                    buttonStyle={styles.addToCartButton}
                                    textStyle={styles.addToCartButtonText}
                                    LocalIcon={DropDownIcon}
                                    height={12}
                                    width={12}
                                    disabled={item.variants && item.variants.length === 0 ? true : false}
                                />
                            ) : null
                    }
                    {
                        item.variants && item.variants.length > 0 ? (
                            <SimpleStepper item={item} quantity={item.defaultVariant.quantity} hasVariants={true} />
                        ) : (
                            <SimpleStepper item={item} quantity={item.quantity} />
                        )
                    }
                </View>
            </View>
            {
                item.stocksAvailable === item.quantity ? (
                    <View style={styles.addToCartCardStockCountLayout}>
                        <SvgImageViewer LocalIcon={Alert} height={20} width={20} />
                        <Text style={[styles.addToCartCardStockText]}>{item.stocksAvailable} pack in stock. You can only order upto {item.stocksAvailable}</Text>
                    </View>
                ) : null
            }
        </View>
    )
}


const styles = StyleSheet.create({
    addToCartCardProductTitle: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 12,
        lineHeight: 14,
        color: Colors.primaryText
    },
    addToCartCardQuantityTitle: {
        fontFamily: FontFamily.ManropeBold,
        fontSize: 14,
        lineHeight: 16,
        color: Colors.primaryText,
        fontStyle: 'normal',
        paddingTop: 5
    },
    addToCartCardDescription: {
        fontFamily: FontFamily.Manrope,
        fontSize: 12,
        lineHeight: 12,
        color: Colors.text3,
        fontStyle: 'normal',
        paddingTop: 5,
        paddingBottom: 5
    },
    addToCartCardDiscount: {
        fontFamily: FontFamily.Manrope,
        fontSize: 12,
        lineHeight: 15,
        color: Colors.primaryText,
        paddingLeft: 10
    },
    addToCartCardPriceText: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 14,
        lineHeight: 16,
        color: Colors.primaryText,
        paddingBottom: 5
    },
    addToCartButton: { width:"55%",backgroundColor: Colors.primaryHappyBlue6, borderRadius: 10 },
    addToCartButtonText: { color: Colors.primaryFarmlinkGreen, fontFamily: FontFamily.ManropeSemiBold, fontSize: 10 },
    addToCartCardLayout: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: Colors.cardBase,
        marginTop: 15,
        padding: 15,
        borderRadius: 15
    },
    addToCartCardStockCountLayout: {
        justifyContent: 'center',
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.happyBeige4,
        height: 26
    },
    addToCartCardStockText: {
        fontFamily: FontFamily.Manrope,
        fontSize: 12,
        lineHeight: 16,
        color: Colors.alartColor,
        borderRadius: 5,
        paddingLeft: 10,
        paddingBottom: 5
    },
})

export default OrderSummaryCard
