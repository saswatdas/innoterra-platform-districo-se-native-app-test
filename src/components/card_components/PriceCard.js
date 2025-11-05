import React from "react"
import { View, Text, StyleSheet } from "react-native"
import { Colors, FontFamily } from '../../config/constants'
import SvgImageViewer from "../sub_components/SvgImageViewer"
import Cart from '../../assets/svg/myCart.svg'

const PriceCard = (props) => {

    const { totalAmount, onOfItems } = props

    return (
        <>
            <View style={styles.rowFlex}>
                <View style={[styles.statusWrapper, { backgroundColor: Colors.turmeric3 }]}>
                    <SvgImageViewer LocalIcon={Cart} height={20} width={20} />
                </View>
                <View style={styles.colFlex}>
                    {
                        totalAmount ? <Text style={styles.totalAmountText}>{"\u20B9" + " " + totalAmount.toLocaleString()}</Text> : null
                    }
                    <Text style={styles.discreption}>No. of items: {onOfItems}</Text>
                </View>
            </View>
        </>
    )
}

const styles = StyleSheet.create({
    statusWrapper: {
        flexDirection: 'row', 
        justifyContent: 'flex-start', 
        alignItems: 'center', 
        padding: 12, 
        borderRadius: 12
    },
    totalAmountText: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 14,
        lineHeight: 18,
        color: Colors.primaryText
    },
    discreption: {
        fontFamily: FontFamily.Manrope,
        fontSize: 12,
        lineHeight: 18,
        color: Colors.primaryText,
    },
    text1: {
        fontFamily: FontFamily.Manrope,
        fontSize: 12,
        lineHeight: 16,
        color: Colors.text3,
        fontStyle: 'normal',
        paddingBottom: 4
    },
    rowFlex: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        paddingBottom: 32 
    },
    colFlex: { 
        flexDirection: 'column', 
        paddingLeft: 10 
    }
})

export default PriceCard




