import React, { useEffect, useState } from "react"
import { SafeAreaView, StyleSheet, Text, View, TouchableOpacity } from "react-native"

import { Colors, FontFamily, Margin, FontSize, Padding } from "../config/constants"
import SvgImageViewer from './sub_components/SvgImageViewer';
import NoInternetIcon from '../assets/svg/noInternetIcon.svg'
import WifiIcon from '../assets/svg/noInternetBgIcon.svg'

const OfflineComponent = (props) => {

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.viewLayout}>
                <View style={{paddingTop: 40 }}>
                    <SvgImageViewer LocalIcon={WifiIcon} height={192} width={192} />
                </View>
                <View style={styles.colFlexStyle}>
                    <Text style={styles.text1}>No Internet</Text>
                    <Text style={styles.text2}>We are having difficulty connecting,</Text>
                    <Text style={styles.text3}>Try Again</Text>
                </View>
            </View>
        </SafeAreaView>
    )
}

export default OfflineComponent

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column',
        justifyContent:'center',
        padding: 16,
        backgroundColor: '#E5E5E5'
    },
    text1: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: FontSize.Headline4_size,
        color: Colors.primaryText,
        lineHeight: 19.6,
    },
    text2: {
        fontFamily: FontFamily.Manrope,
        fontSize: FontSize.body3_size,
        color: Colors.text3,
        lineHeight: 19.6,
        marginTop: 12,
        textAlign: 'center'
    },
    text3: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: FontSize.size_xs,
        color: Colors.primaryFarmlinkGreen,
        lineHeight: 16.8,
        marginTop: 25.2
    },
    viewLayout: {
        backgroundColor: 'white', 
        paddingHorizontal: 68
    },
    colFlexStyle: {
        paddingTop: 32, 
        paddingBottom: 53, 
        alignItems:'center'
    }
});
