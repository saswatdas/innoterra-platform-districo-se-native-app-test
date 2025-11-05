import React, {memo} from "react"
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import { Padding, Colors, FontFamily, Margin } from "../../config/constants"
import VerticalLineSeparator from '../../components/sub_components/VerticalLineSeparator'
import SvgImageViewer from "../../components/sub_components/SvgImageViewer"

import cashIcon from "../../assets/svg/cash.svg"
import upiIcon from "../../assets/svg/upiIcon.svg"
import { priceView } from "../../utils/general"

const DashboardCollectionCard = (props) => {
    const { onPressCollection, collections = {} } = props
    const { cash, UPI } = collections
    return (
        <View style={styles.flexBoxForOrder}>
            <Text style={styles.title}>Collection</Text>
            <View style={{ flex: 1, flexDirection: 'row', justifyContent: 'space-between', paddingTop: 10 }}>
                <View style={{ flex: 1, flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center' }}>
                    <SvgImageViewer LocalIcon={cashIcon} height={30} width={30} />
                    <View>
                        <Text style={styles.collectionTitle}>Cash</Text>
                        <Text style={styles.collectionTotalAmount}>{"\u20B9" + " " + (priceView(cash || 0))}</Text>
                    </View>
                </View>
                <View style={{ flex: 1, flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center' }}>
                    <SvgImageViewer LocalIcon={upiIcon} height={30} width={30} />
                    <View>
                        <Text style={styles.collectionTitle}>UPI</Text>
                        <Text style={styles.collectionTotalAmount}>{"\u20B9" + " " + (priceView(UPI || 0))}</Text>
                    </View>
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    title: {
        fontFamily: FontFamily.ManropeBold,
        fontSize: 12,
        lineHeight: 17,
        color: Colors.primaryText
    },
    flexBoxForOrder: {
        disabled: 'flex',
        padding: 20,
        justifyContent: 'flex-start',
        paddingHorizontal: Padding.p_5xl,
        marginVertical: Margin.m_15xs,
        borderRadius: 16,
        backgroundColor: Colors.white100,
        elevation: 2,
        shadowOffset: '#F0F4EA'
        //paddingTop:10
    },
    collectionTitle: {
        paddingTop: 15,
        paddingLeft: 5,
        fontFamily: FontFamily.Manrope,
        fontSize: 14,
        lineHeight: 15,
        color: Colors.primaryText,
        paddingBottom: 8
    },
    collectionTotalAmount: {
        fontFamily: FontFamily.ManropeBold,
        fontSize: 14,
        lineHeight: 18,
        color: Colors.primaryText,
        paddingLeft: 5
    }
});

export default memo(DashboardCollectionCard)