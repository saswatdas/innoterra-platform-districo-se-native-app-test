

import React, { useState } from 'react'
import { StyleSheet, Text, View, TouchableOpacity, Linking } from 'react-native'
import { useNavigation } from "@react-navigation/native"

import { Colors, FontFamily, FontSize } from "../../config/constants"
import { genericStyles, commonStyles } from "../../config/styles"
import Button from '../sub_components/Button'
import { getInitialLetterOfName, getCustomerStatusBgColor, getCustomerStatusColor } from '../../utils/general'

import InitialIcon from '../sub_components/InitialIcon'

import SvgImageViewer from '../sub_components/SvgImageViewer'
import successMark from '../../assets/svg/green_mark.svg'


const CustomerScreenComponent = ({ item, onPressCard }) => {
    return (
            <View style={[styles.colLayout]}>
                <TouchableOpacity onPress={() => onPressCard(item)}>
                    <View style={styles.rowLayout}>
                        <InitialIcon initials={getInitialLetterOfName(item.storeName ? item.storeName : '')} status={item.segmentType} />
                        <View style={styles.colPaddingLeft}>
                            <View style={styles.rowFlex}>
                                <View style={styles.rowFlexStartStyle}>
                                    <Text style={styles.text1}>{item.customerName ? item.customerName : item.storeName}</Text>
                                    <SvgImageViewer LocalIcon={item.kycStatus === "Verified" ? successMark : null} height={18} width={18} />
                                </View>
                                <Text style={styles.text2}>{item.customerId}</Text>
                            </View>

                            <View style={styles.rowFlexEnd}>
                                <Text style={[styles.segmentTypeText, { backgroundColor: getCustomerStatusBgColor[item.customerStatus], color: getCustomerStatusColor[item.customerStatus] }]}>{item.segmentType}</Text>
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
    columnFlex: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'flex-start',
        //backgroundColor:'red'
    },
    rowFlex: {
        flex: 1.5,
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignContent:'center',
        //backgroundColor:'yellow'
    },
    rowFlexEnd: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'center',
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
    },
    rowFlexStartStyle: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center'
    },
})


export default CustomerScreenComponent