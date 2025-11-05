import React, { useState, memo } from 'react'

import { StyleSheet, Text, View, Pressable, Image } from 'react-native'
import { Colors, FontFamily, Padding, Margin, FontSize } from '../../config/constants'
import { AnimatedCircularProgress } from 'react-native-circular-progress'
import { commonStyles } from "../../config/styles"

import SvgImageViewer from "../../components/sub_components/SvgImageViewer"
import leadCountIcon from "../../assets/svg/leadCount.svg"

const PercentageBar = (props) => {

    const { title, data } = props

    return (
        <View style={styles.content}>
            <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingBottom: 10, alignItems: 'center' }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <SvgImageViewer LocalIcon={leadCountIcon} height={25} width={25} />
                        <Text style={styles.title}>Total Leads</Text>
                    </View>
                    <Text style={styles.title}>{data?.totalLeads}</Text>
                </View>

                <View style={{ flexDirection: 'row', paddingBottom: 5 }}>
                    <View style={[styles.flexwrapper, { borderTopLeftRadius: 8, borderBottomLeftRadius: 8, backgroundColor: Colors.carrot2 }]}>
                        <Text style={styles.orderTotalAmount}>{data?.open}</Text>
                    </View>
                    <View style={[styles.flexwrapper, { backgroundColor: Colors.paleLeafGreen }]}>
                        <Text style={styles.orderTotalAmount}>{data?.onboarded}</Text>
                    </View>
                    <View style={[styles.flexwrapper, { borderBottomRightRadius: 8, borderTopRightRadius: 8, backgroundColor: Colors.turmeric2 }]}>
                        <Text style={styles.orderTotalAmount}>{data?.notInterested + data?.invalid}</Text>
                    </View>
                </View>

                <View style={{ flexDirection: 'row', paddingVertical: 15 }}>

                    <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
                        <View style={[styles.circle, { backgroundColor: Colors.carrot2 }]} />


                        <Text style={styles.orderTotalAmount}>Open</Text>
                    </View>

                    <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingLeft: 10 }}>
                        <View style={[styles.circle, { backgroundColor: Colors.paleLeafGreen }]} />
                        <Text style={styles.orderTotalAmount}>Onboarded</Text>
                    </View>


                    <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingLeft: 10 }}>

                        <View style={[styles.circle, { backgroundColor: Colors.turmeric2 }]} />

                        <Text style={styles.orderTotalAmount}>Dropped</Text>
                    </View>
                </View>
            </View>
        </View>

    )
}

const styles = StyleSheet.create({
    content: {
        flex: 1,
        backgroundColor: Colors.white100,
        borderRadius: 10,
        padding: 10,
        margin: 10
    },
    title: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 12,
        lineHeight: 16,
        color: Colors.primaryText,
        paddingLeft:10
    },
    orderTotalAmount: {
        fontFamily: FontFamily.Manrope,
        fontSize: 12,
        color: Colors.primaryText,
        paddingLeft: 5
    },
    orderTotalAmountTarget: {
        fontFamily: FontFamily.Manrope,
        fontSize: 14,
        color: Colors.primaryText
    },
    flexwrapper: {
        flex: 1, flexDirection: 'column', backgroundColor: 'yellow', justifyContent: 'center', alignItems: 'center', padding: 3
    },
    circle: {
        height: 15,
        width: 15,
        borderRadius: 15 / 2,
        backgroundColor: Colors.primaryHappyBlue6,
        padding: 2
    }
})

export default memo(PercentageBar)