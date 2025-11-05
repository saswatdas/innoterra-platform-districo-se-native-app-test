import React, { useState, memo } from 'react'

import { StyleSheet, Text, View, Pressable, Image } from 'react-native'
import { Colors, FontFamily, Padding, Margin, FontSize } from '../../config/constants'
import { AnimatedCircularProgress } from 'react-native-circular-progress'
import { commonStyles } from "../../config/styles"

import SvgImageViewer from "../../components/sub_components/SvgImageViewer"

import OutStandingIcon from "../../assets/svg/customerCount.svg"

const PercentageBar = (props) => {

    const { title, data } = props

    return (
        <View style={styles.content}>
            <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingBottom: 10, alignItems: 'center' }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <SvgImageViewer LocalIcon={OutStandingIcon} height={25} width={25} />
                        <Text style={styles.title}>Total Customers</Text>
                    </View>
                    <Text style={styles.title}>{data?.totalCustomerCount || 0}</Text>
                </View>
                <View style={{ flexDirection: 'row', paddingBottom: 5 }}>
                    <View style={[styles.flexwrapper, { borderTopLeftRadius: 8, borderBottomLeftRadius: 8, backgroundColor: Colors.carrot2 }]}>
                        <Text style={styles.orderTotalAmount}>{data?.newCustomer || 0}</Text>
                    </View>
                    <View style={[styles.flexwrapper, { backgroundColor: Colors.paleLeafGreen }]}>
                        <Text style={styles.orderTotalAmount}>{data?.active || 0}</Text>
                    </View>
                    <View style={[styles.flexwrapper, { backgroundColor: Colors.turmeric2 }]}>
                        <Text style={styles.orderTotalAmount}>{data?.inActive || 0}</Text>
                    </View>
                    <View style={[styles.flexwrapper, { borderBottomRightRadius: 8, borderTopRightRadius: 8, backgroundColor: "#ff8f8f" }]}>
                        <Text style={styles.orderTotalAmount}>{data?.deActivated || 0}</Text>
                    </View>

                </View>

                <View style={{ flexDirection: 'row', paddingVertical: 15 }}>

                    <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
                        <View style={[styles.circle, { backgroundColor: Colors.carrot2 }]} />


                        <Text style={styles.orderTotalAmount}>New</Text>
                    </View>

                    <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingLeft: 10 }}>
                        <View style={[styles.circle, { backgroundColor: Colors.paleLeafGreen }]} />
                        <Text style={styles.orderTotalAmount}>Active</Text>
                    </View>


                    <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingLeft: 10 }}>

                        <View style={[styles.circle, { backgroundColor: Colors.turmeric2 }]} />

                        <Text style={styles.orderTotalAmount}>Inactive</Text>
                    </View>

                    <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingLeft: 10 }}>

                        <View style={[styles.circle, { backgroundColor: "#ff8f8f" }]} />

                        <Text style={styles.orderTotalAmount}>Deactivated</Text>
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