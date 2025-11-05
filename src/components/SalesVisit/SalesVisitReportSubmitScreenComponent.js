import React, { useState, useRef } from 'react'
import { StyleSheet, Text, View, SafeAreaView, ScrollView } from 'react-native'
import StatusBar from '../sub_components/Statusbar';
import { genericStyles, commonStyles } from "../../config/styles"
import { Colors, FontFamily, FontSize, Margin } from "../../config/constants";
import SvgImageViewer from '../../components/sub_components/SvgImageViewer'
import Button from '../sub_components/Button';
import Successmark from '../../assets/svg/success_mark.svg'
import LocationIcon from '../../assets/svg/location_blue.svg'
import CallIcon from '../../assets/svg/call.svg'
import GeoTagInfoCard from '../card_components/GeoTagInfoCard';

const SalesVisitReportSubmitScreenComponent = (props) => {

    const { initiateNewReport, navigateToHome } = props

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar />
            <View style={styles.contentContainer}>
                <SvgImageViewer LocalIcon={Successmark} height={80} width={80} />
                <Text style={[commonStyles.Heading, genericStyles.Padding_b_20]}>Visit Marked</Text>
                <Text style={styles.textStyle2}>You have submited your Vist Report successfully!</Text>
                <Button
                    buttonText='Initiate New Report'
                    onPress={initiateNewReport} />

                <Button
                    buttonText='Take Me Home'
                    onPress={navigateToHome}
                    buttonStyle={styles.buttonLayoutStyle}
                    textStyle={styles.buttonTextStyle} />
            </View>
        </SafeAreaView>
    )

}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white100,
    },
    contentContainer: {
        flex: 1,
        justifyContent:'center',
        alignItems:'center',
        backgroundColor: Colors.white100,
        paddingTop: 24,
        paddingHorizontal: 16,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24
    },
    title: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: FontSize.headline3_2_size,
        color: Colors.text2,
        lineHeight: 22
    },
    subTitle: {
        fontFamily: FontFamily.ManropeSemiBold,
        color: Colors.primaryText,
        fontSize: FontSize.headline5_size,
        lineHeight: 18,
        paddingTop: 32
    },
    statusWrapper: {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
        padding: 12,
        borderRadius: 12,
        backgroundColor: Colors.beige_200,
        marginVertical: 10
    },
    text1: {
        fontFamily: FontFamily.Manrope,
        fontSize: FontSize.body5_size,
        color: Colors.text3,
        lineHeight: 16.8
    },
    valueStyle: {
        color: Colors.primaryText,
        fontSize: FontSize.headline5_size,
        lineHeight: 16.8
    },
    viewLayoutStyle: { justifyContent: 'center', alignItems: 'center' },
    textStyle2: { fontSize: FontSize.body3_size, fontFamily: FontFamily.Manrope, textAlign: 'center', paddingBottom: 20 },
    buttonLayoutStyle: { backgroundColor: Colors.white100, marginVertical: 20 },
    buttonTextStyle: { fontSize: 12, color: Colors.primaryFarmlinkGreen, fontFamily: FontFamily.ManropeBold, textAlign: 'center' },
    rowFlexStart: { flexDirection: 'row', alignItems: 'flex-start' },
    rowCenterAlign: { flexDirection: 'row', marginTop: 16, alignItems: 'center' }
});

export default SalesVisitReportSubmitScreenComponent
