import React, { useState, useEffect, memo } from 'react'

import { StyleSheet, Text, View, Pressable, Image } from 'react-native'
import { Colors, FontFamily, Padding, Margin, FontSize } from '../../config/constants'
import { AnimatedCircularProgress } from 'react-native-circular-progress';

import SvgImageViewer from "../../components/sub_components/SvgImageViewer"

import OutStandingIcon from "../../assets/svg/totalOutstanding.svg"
import revenueIcon from "../../assets/svg/totalRevenue.svg"
import OrderIcon from "../../assets/svg/ordersIcon.svg"
import VisitIcon from "../../assets/svg/visitIcon.svg"

import MyCircularProgress from './MyCircularProgress'
import CustomProgressBar from './CustomProgressBar'
import { commonStyles } from "../../config/styles"
import { priceView } from '../../utils/general'

const PercentageBar = (props) => {
    const {
        backgroundColor,
        completedColor,
        navigateToOutStanding,
        TotalRevenue,
        revenue,
        order,
        visit
    } = props


    return (
        <View style={styles.container}>
            <View style={[styles.estimationBox]}>
                <SvgImageViewer LocalIcon={OutStandingIcon} height={50} width={50} />
                <View style={styles.dataBox}>
                    <View style={styles.columnStyle}>
                        <Text style={commonStyles.headerSizeSmall}>Total Revenue</Text>
                        <Text style={styles.estimatedAmount}>{"\u20B9" + " " + (priceView(TotalRevenue || 0))}</Text>
                    </View>
                    <Image
                        style={styles.imageStyle}
                        source={require("../../assets/images/ic_collection_rocket.png")}
                    />
                </View>
            </View>

            <View style={{ padding: 10 }}>
                <View style={[styles.visitCard]}>
                    <View>
                        <View style={{ flexDirection: 'row' }}>
                            <SvgImageViewer LocalIcon={revenueIcon} height={40} width={40} />
                            <View>
                                <Text style={{ paddingLeft: 10, fontFamily: FontFamily.ManropeSemiBold, color: Colors.primaryText }}>Revenue</Text>
                                <View style={{ flexDirection: 'row', paddingTop: 5 }}>
                                    <Text style={styles.achievedText}> {"\u20B9" + " " + (priceView(revenue?.revenueAchieved || 0))}</Text>
                                    <Text style={{ fontFamily: FontFamily.ManropeSemiBold }}>/{"\u20B9" + " " + (priceView(revenue?.revenueTarget || 0))}</Text>
                                </View>
                            </View>
                        </View>
                    </View>
                    <View style={{ flexDirection: 'column' }}>
                        <MyCircularProgress
                            size={50} // Adjust the size as per your requirements
                            width={5} // Adjust the width of the progress bar
                            target={revenue?.revenueTarget || 0}
                            targetReached={revenue?.revenueAchieved || 0}
                            backgroundColor={backgroundColor}
                            progressColor={completedColor}
                            cardType={'revenue'}
                        />
                    </View>
                </View>
            </View>
            <View style={{ flex: 1, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 10 }}>
                <View style={styles.flexBoxForOrder}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 }}>
                        <SvgImageViewer LocalIcon={OrderIcon} height={30} width={30} />
                        <View style={{ flexDirection: 'column', flex: 1, paddingLeft: 8 }}>
                            <Text style={styles.orderTitle}>Orders</Text>
                            <View style={{ flexDirection: 'row' }}>
                                <Text style={styles.orderTotalAmount}>{order?.orderAchieved || 0}</Text>
                                <Text style={styles.orderTotalAmountTarget}>/{order?.orderTarget || 0}</Text>
                            </View>
                        </View>
                    </View>
                    <MyCircularProgress
                        size={100} // Adjust the size as per your requirements
                        width={6} // Adjust the width of the progress bar
                        target={order?.orderTarget || 0}
                        targetReached={order?.orderAchieved || 0}
                        backgroundColor={backgroundColor}
                        progressColor={completedColor}
                        cardType={'order'}
                    />
                </View>
                <View style={styles.flexBoxForOrder}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 }}>
                        <SvgImageViewer LocalIcon={VisitIcon} height={30} width={30} />
                        <View style={{ flexDirection: 'column', flex: 1, paddingLeft: 5 }}>
                            <Text style={styles.orderTitle}>Visits</Text>
                            <View style={{ flexDirection: 'row' }}>
                                <Text style={styles.achievedText}>{visit?.visitAchieved || 0}</Text>
                                <Text style={styles.orderTotalAmountTarget}>/{visit?.visitTarget || 0}</Text>
                            </View>
                        </View>
                    </View>

                    <MyCircularProgress
                        size={100} // Adjust the size as per your requirements
                        width={6} // Adjust the width of the progress bar
                        targetReached={visit?.visitAchieved || 0}
                        target={visit?.visitTarget || 0}
                        backgroundColor={backgroundColor}
                        progressColor={completedColor}
                        cardType={'visit'}
                    />
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.FarmlinkBase2,
        borderRadius: 10,
        padding: 5,
        paddingBottom: 15
    },
    title: {
        justifyContent: 'center',
        alignItems: 'center'
    },
    titleText: {
        fontFamily: FontFamily.ManropeBold,
        fontSize: 14,
        color: Colors.primaryText
    },

    flexBoxForOrder: {
        display: 'flex',
        padding: 10,
        alignItems: "center",
        paddingHorizontal: Padding.p_5xl,
        marginVertical: Margin.m_15xs,
        borderRadius: 16,
        width: '48%',
        backgroundColor: Colors.white100,
        elevation: 1,
        justifyContent: 'space-between'
    },
    orderTitle: {
        fontFamily: FontFamily.Manrope,
        fontSize: 13,
        lineHeight: 17,
        color: Colors.primaryText,
        paddingTop: 5,
        paddingLeft: 5
    },
    orderTotalAmount: {
        fontFamily: FontFamily.ManropeBold,
        fontSize: 14,
        color: Colors.primaryText,
        paddingLeft: 5
    },
    orderTotalAmountTarget: {
        fontFamily: FontFamily.Manrope,
        fontSize: 14,
        color: Colors.primaryText
    },
    estimationBox: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: Padding.p_5xl,
        marginVertical: Margin.m_15xs,
        borderRadius: 16,
    },
    estimatedAmount: {
        fontFamily: FontFamily.ManropeBold,
        fontSize: FontSize.body1_size,
        color: Colors.primaryText,
        lineHeight: 33.6
    },
    dataBox: {
        flex: 1,
        flexDirection: "row",
        justifyContent: "space-between",
        marginLeft: Margin.m_6xl,
        paddingTop: Padding.p_5xl,
        height: 88
    },
    columnStyle: {
        flexDirection: "column"
    },
    rowStyle: {
        flexDirection: "row",
        alignItems: "center"
    },
    imageStyle: {
        height: 50,
        width: 50
    },

    visitCard: {
        display: 'flex',
        padding: 10,
        flexDirection: 'row',
        alignItems: "center",
        paddingHorizontal: Padding.p_5xl,
        marginVertical: Margin.m_15xs,
        borderRadius: 16,
        width: '100%',
        height: 80,
        backgroundColor: Colors.white100,
        elevation: 1,
        justifyContent: 'space-between'
    },

    achievedText: {
        paddingLeft: 5,
        fontFamily: FontFamily.ManropeBold,
        color: Colors.primaryText
    },
    headerSizeSmall: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: FontSize.headline5_size,
        color: Colors.primaryText,
        lineHeight: 18,
        fontStyle: 'normal'
    },
})

export default memo(PercentageBar)