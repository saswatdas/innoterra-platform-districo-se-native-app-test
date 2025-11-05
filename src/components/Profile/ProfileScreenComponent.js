import React, { useState } from 'react'
import { StyleSheet, Text, View, Image, SafeAreaView, } from 'react-native'
import StatusBar from '../sub_components/Statusbar'

import { Colors, FontFamily, FontSize, Margin, Padding } from "../../config/constants"
import { commonStyles } from "../../config/styles"

import Header from '../../containers/Header'
import SearchBar from '../sub_components/SearchBar'
import GeoTagInfoCard from '../card_components/GeoTagInfoCard'

import SvgImageViewer from '../../components/sub_components/SvgImageViewer'
import EmailIcon from '../../assets/svg/email.svg'
import LocationIcon from '../../assets/svg/location.svg'
import CallIcon from '../../assets/svg/call.svg'
import CollectionIcon from '../../assets/svg/collection_normal.svg'
import YearlyCollectionCard from '../card_components/YearlyCollectionCard'
import { ScrollView } from 'react-native-gesture-handler'
import LoadingIndicator from '../sub_components/LoadingIndicator'
import InitialIcon from '../sub_components/InitialIcon'
import { getInitialLetterOfName } from '../../utils/general'



const ProfileScreenComponent = (props) => {

    const {
        userInfo,
        loading
    } = props

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar />
            <Header isNotDefault={true} />
            <View style={styles.contentContainer}>
                {
                    loading ? (
                        <LoadingIndicator />
                    ) : (
                        <ScrollView>
                            {
                                userInfo ? (
                                    <View style={{justifyContent:'center', alignItems:'center'}}>
                                        <InitialIcon initials={getInitialLetterOfName(userInfo.full_name)} bgColor={Colors.happyGreen4}  />
                                    </View>
                                ) : null
                            }
                            <Text style={styles.nameStyle}>{userInfo ? userInfo?.full_name + '(' + userInfo.employee_id + ')' : null}</Text>
                            <Text style={styles.roleStyle}>{userInfo?.designation}</Text>
                            {/* <View style={styles.rowBlockStyle}>
                            <View style={[styles.blockLayout, {marginRight: 8}]}>
                            <View style={styles.columnStyle}>
                                <SvgImageViewer LocalIcon={CollectionIcon} height={52} width={52} />
                                <Text style={styles.boldText}>YTD Revenue</Text>
                                <Text style={styles.revenueAmount}>₹ {userInfo?.userTotalRevenue}</Text>
                            </View>
                            </View>
                            <View style={[styles.blockLayout, {marginLeft: 8}]}>
                            <View style={styles.columnStyle}>
                                <SvgImageViewer LocalIcon={OrderIcon} height={52} width={52} />
                                <Text style={styles.boldText}>Total Orders</Text>
                                <Text style={styles.revenueAmount}>{userInfo?.userTotalOrders}</Text>
                            </View>
                            </View>
                        </View> */}
                            {/* <YearlyCollectionCard YearlyData={YearlyData} /> */}
                            <View style={styles.paddingStyle}>
                                <Text style={[styles.headerStyle, styles.rowBorder, { paddingBottom: 12 }]}>Personal Information</Text>
                                <View style={[styles.rowBorder, styles.rowStyle]}>
                                    <SvgImageViewer LocalIcon={CallIcon} height={20} width={20} />
                                    <View style={styles.leftViewStyle}>
                                        <Text style={[styles.headerStyle]}>Mobile No:</Text>
                                        <Text style={styles.dataStyle}>{userInfo?.mobile_no}</Text>
                                    </View>
                                </View>
                                <View style={[styles.rowBorder, styles.rowStyle]}>
                                    <SvgImageViewer LocalIcon={EmailIcon} height={20} width={20} />
                                    <View style={styles.leftViewStyle}>
                                        <Text style={[styles.headerStyle]}>Email ID:</Text>
                                        <Text style={styles.dataStyle}>{userInfo?.email_id}</Text>
                                    </View>
                                </View>
                                <View style={[styles.rowBorder, styles.rowStyle]}>
                                    <SvgImageViewer LocalIcon={LocationIcon} height={20} width={20} />
                                    <View style={styles.leftViewStyle}>
                                        <Text style={[styles.headerStyle]}>Address:</Text>
                                        <Text style={styles.dataStyle}>{userInfo?.address}</Text>
                                    </View>
                                </View>
                            </View>
                        </ScrollView>
                    )

                }
            </View>
        </SafeAreaView >
    )

}

export default ProfileScreenComponent

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.primaryText
    },
    contentContainer: {
        flex: 1,
        backgroundColor: Colors.white100,
        borderTopRightRadius: 24,
        borderTopLeftRadius: 24,
        paddingTop: 24,
        paddingBottom: 24
    },
    nameStyle: {
        marginTop: 18,
        fontFamily: FontFamily.ManropeBold,
        fontSize: FontSize.headline3_size,
        color: Colors.primaryText,
        lineHeight: 28,
        alignSelf: 'center'
    },
    roleStyle: {
        marginVertical: 4,
        fontFamily: FontFamily.Manrope,
        fontSize: FontSize.body5_size,
        color: Colors.text3,
        lineHeight: 16.8,
        alignSelf: 'center'
    },
    headerStyle: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: FontSize.Headline4_size,
        color: Colors.primaryText,
        lineHeight: 19.6,
    },
    rowBorder: {
        borderBottomWidth: 0.4,
        borderColor: '#596C78'
    },
    rowStyle: {
        flexDirection: 'row',
        paddingVertical: 12,
        alignItems: 'flex-start'
    },
    dataStyle: {
        fontFamily: FontFamily.Manrope,
        fontSize: FontSize.body5_size,
        color: Colors.text3,
        lineHeight: 16.8
    },
    leftViewStyle: {
        paddingLeft: 16
    },
    paddingStyle: {
        paddingHorizontal: 16,
        paddingTop: 24
    },
    boldText: {
        color: Colors.white2,
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: FontSize.headline5_size,
        lineHeight: 18,
        paddingTop: 8
    },
    revenueAmount: {
        color: Colors.white2,
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: FontSize.body2_size,
        lineHeight: 33.6
    },
    rowBlockStyle: {
        flexDirection: 'row',
        height: 118,
        paddingHorizontal: Padding.p_5xl,
        marginTop: Margin.m_2xl
    },
    blockLayout: {
        flex: 0.5,
        paddingTop: Padding.p_4xs,
        backgroundColor: Colors.secondaryHappyBerry,
        borderRadius: 20
    },
    columnStyle: {
        flexDirection: "column",
        alignItems: 'center'
    }
})

