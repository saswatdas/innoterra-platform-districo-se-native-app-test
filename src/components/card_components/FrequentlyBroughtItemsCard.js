import React, { useState } from 'react'
import { StyleSheet, Text, View, StatusBar, Image, SafeAreaView, FlatList } from 'react-native'
import { useDispatch } from 'react-redux'

import Button from '../sub_components/Button'

import { Colors, FontFamily } from "../../config/constants"
import { genericStyles } from "../../config/styles"
import { addToCart } from '../../store/slices/addToCartSlice'
import SimpleStepper from './SimpleStepper'


const FrequentlyBroughtItemCard = ({ item }) => {
    const dispatch = useDispatch()
    return (
        <View style={{ justifyContent: 'space-between', padding: 15, borderRadius: 10, margin: 10, backgroundColor: Colors.cardBase, width: 200 }}>
            <Text style={styles.addOnProductTitle}>{item.brandName}</Text>
            <Text style={styles.addOnProductQuantity}>{item.productName}</Text>
            <Text style={styles.discreption}>{'Sold By:' + item.sellerName}</Text>
            <Text style={styles.discreption}>{'Stock: ' + item.stocksAvailable}</Text>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 10 }}>
                <View style={styles.colFlexEndStyle}>
                    {
                        item.productDiscount && item.productDiscount > 0 ? (
                            <View style={[genericStyles.rowBetween]}>
                                <Text style={[styles.discount, { textDecorationLine: 'line-through' }]}>{"\u20B9" + " " + item.productOldPrice}</Text>
                            </View>
                        ) : null
                    }
                    {
                        <Text style={[styles.priceText]}>{"\u20B9" + " " + item.productPrice}</Text>
                    }
                </View>
                <SimpleStepper 
                    item={item} 
                    quantity={item.quantity} 
                    isFrequentlyBrought={true} 
                    textStyle={styles.textStyle}
                    buttonStyle={styles.buttonStyle}
                />

            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    discreption: {
        fontFamily: FontFamily.Manrope,
        fontSize: 12,
        lineHeight: 16,
        color: Colors.text3,
        paddingVertical: 3
    },
    addOnTitle: {
        fontFamily: FontFamily.ManropeBold,
        fontSize: 16,
        lineHeight: 17,
        color: Colors.primaryText,
        fontStyle: 'normal',
        paddingBottom: 10
    },
    addOnProductTitle: {
        fontFamily: FontFamily.ManropeBold,
        fontSize: 14,
        lineHeight: 17,
        color: Colors.primaryText,
        fontStyle: 'normal',
        paddingBottom: 5
    },
    addOnProductQuantity: {
        fontFamily: FontFamily.Manrope,
        fontSize: 14,
        lineHeight: 17,
        color: Colors.primaryText,
        fontStyle: 'normal',
        // paddingBottom: 5
    },
    discount: {
        fontFamily: FontFamily.Manrope,
        fontSize: 12,
        lineHeight: 15,
        color: Colors.primaryText,
        paddingBottom: 5,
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
    colFlexEndStyle: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'flex-start'
    },
    textStyle: {
        fontSize: 14,
        color: Colors.primaryFarmlinkGreen,
        textAlign: 'center',
        borderRadius: 10,
        borderColor: Colors.primaryFarmlinkGreen,
        borderWidth: 0.5,
        width: 30,
        height: 30,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 5,
    },
    buttonStyle: {
        width: 30,
        height: 30,
        backgroundColor: Colors.primaryHappyBlue6,
        alignItems: 'center',
        borderRadius: 10,
    }
})

export default FrequentlyBroughtItemCard