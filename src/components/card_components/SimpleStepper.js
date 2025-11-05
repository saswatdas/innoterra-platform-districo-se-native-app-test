
import React from "react"
import { View, Text, StyleSheet, FlatList } from "react-native"
import { useDispatch, useSelector } from 'react-redux'
import { useNavigation } from "@react-navigation/native"

import Button from "../sub_components/Button"

import { addToCart, removeFromCart, deleteItemFromCart, decreaseCart } from '../../store/slices/addToCartSlice'
import { addProducts, decrementProduct } from '../../store/slices/productSlice'
import { addFrequentProducts, decrementFreqentProduct } from '../../store/slices/commonOrderSlice'



import { Colors, FontFamily } from '../../config/constants'
import { genericStyles, commonStyles } from '../../config/styles'
import PlusMinusComponent from '../InnoterraFormComponents/PlusMinusComponent'


import SvgImageViewer from "../sub_components/SvgImageViewer"

import Cart from '../../assets/svg/greenCartIcon.svg'
import Alert from '../../assets/svg/notification_alert.svg'



const cleanProductDetailBeforeAddToCart = (item) => {
    let newItem = { ...item }
    if (newItem.variantId) {
        if (newItem.variants && newItem.variants.length > 0) {
            delete newItem.variants
            delete newItem.defaultVariant
        }
    } else {
        if (newItem.variants && newItem.variants.length > 0) {
            newItem = { ...newItem, ...newItem.defaultVariant }
            delete newItem.variants
            delete newItem.defaultVariant
        }
    }
    return newItem
}

const SimpleStepper = (props) => {
    const dispatch = useDispatch()
    const {
        item,
        quantity,
        hasVariants = false,
        isFrequentlyBrought = false,
        buttonStyle,
        textStyle
    } = props
    //console.log(".......item.stocksAvailable", item.stocksAvailable)
    //console.log(".......quantity", quantity)
    return (
        <View>
            {
                (quantity && quantity > 0) ? (
                    <PlusMinusComponent
                        buttonStyle={buttonStyle}
                        textStyle={textStyle}
                        count={quantity}
                        disableAdd={hasVariants ? (quantity >= item.defaultVariant.stocksAvailable ? true : false) : (quantity >= item.stocksAvailable ? true : false)}
                        onPlusClick={() => {
                            const newItem = cleanProductDetailBeforeAddToCart(item)
                            if (isFrequentlyBrought) {
                                dispatch(addFrequentProducts(item))
                            } else {
                                dispatch(addProducts(item))
                            }
                            dispatch(addToCart(newItem))
                        }}
                        onClickMinus={() => {
                            const newItem = cleanProductDetailBeforeAddToCart(item)
                            if (isFrequentlyBrought) {
                                dispatch(decrementFreqentProduct(item))
                            } else {
                                dispatch(decrementProduct(item))
                            }
                            if (quantity > 1) {
                                dispatch(decreaseCart(newItem))
                            } else {
                                dispatch(removeFromCart(newItem))
                            }
                        }}
                    />
                ) : (
                    <Button
                        onPress={() => {
                            const newItem = cleanProductDetailBeforeAddToCart(item)
                            if (isFrequentlyBrought) {
                                dispatch(addFrequentProducts(item))
                            } else {
                                dispatch(addProducts(item))
                            }
                            dispatch(addToCart(newItem))

                        }}
                        buttonText='Add to Cart'
                        buttonStyle={styles.cartButton}
                        textStyle={styles.cartButtonText}
                        LocalIcon={Cart}
                        height={15}
                        width={15}
                        activeOpacity={0.8}
                        disabled={hasVariants ? item.defaultVariant.stocksAvailable === 0 ? true : false : item.stocksAvailable === 0 ? true : false}
                    />
                )
            }
        </View>
    )
}


const styles = StyleSheet.create({
    cartButton: { width: 100, height: 36, backgroundColor: Colors.primaryHappyBlue6, borderRadius: 10 },
    cartButtonText: { color: Colors.primaryFarmlinkGreen, fontFamily: FontFamily.ManropeSemiBold, fontSize: 10 }
})

export default SimpleStepper
