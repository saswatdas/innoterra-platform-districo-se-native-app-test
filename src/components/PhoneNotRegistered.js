import React, { useState, useRef } from 'react'
import { StyleSheet, Text, View, SafeAreaView } from 'react-native'

import StatusBar from './sub_components/Statusbar';
import { Colors, FontFamily, FontSize, Margin, Padding } from "../config/constants";

import Button from './sub_components/Button'
import SvgImageViewer from './sub_components/SvgImageViewer'

import NotificationAlert from '../assets/svg/notification_alert.svg'
import web from '../assets/svg/icon_web.svg'
import Email from '../assets/svg/email_id.svg'
import Call from '../assets/svg/call.svg'



const LoginErrorScreen = (props) => {

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar />

            <View style={styles.topContentContainer}>
                    <SvgImageViewer LocalIcon={NotificationAlert} height={80} width={80} />
                    <Text style={styles.header}>Oops! We're sorry!</Text>
                    <Text style={styles.subHeader}>It looks like the contact number 99999 99999 is not registered as a DistriCo member.</Text>
                    <Text style={styles.subHeader}>Please check the number or connect with your Sales Manager.</Text>


                    <Button
                        onPress={() => {}}
                        buttonText={'Initiate with new number'}
                        buttonStyle={styles.buttonLayoutStyle}
                        textStyle={styles.buttonTextStyle}
                    />
                
            </View>
            <View style={[styles.bottonContentContainer, { marginTop: 16 }]}>
                <Text style={styles.textStyle1}>Need Assistance?</Text>
                <Text style={styles.textStyle2}>Feel free to connect with DistriCo Centre</Text>


                <View style={[styles.rowStyle, { paddingTop: 20 }]}>
                    <SvgImageViewer LocalIcon={web} height={20} width={20} />
                    <Text style={styles.textStyle3}>www.farmlink.co</Text>
                </View>

                <View style={styles.rowStyle}>
                    <SvgImageViewer LocalIcon={Email} height={20} width={20} />
                    <Text style={styles.textStyle3}>info@farmlink.coo</Text>
                </View>

                <View style={styles.rowStyle}>
                    <SvgImageViewer LocalIcon={Call} height={20} width={20} />
                    <Text style={styles.textStyle3}>9109690969</Text>
                </View>
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.primaryText
    },
    topContentContainer: {
        flex: 2,
        backgroundColor: Colors.white100,
        borderBottomRightRadius: 24,
        borderBottomLeftRadius: 24,
        paddingTop: 120,
        paddingLeft: 16,
        paddingRight: 16,
        paddingBottom:32
    },
    header: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: FontSize.headline3_size,
        lineHeight: 28,
        color: Colors.primaryText,
        paddingTop: 32,
        textAlign: 'center'
    },
    subHeader: {
        fontFamily: FontFamily.Manrope,
        fontSize: FontSize.body3_size,
        lineHeight: 19.6,
        color: Colors.text3,
        paddingTop: 12,
        textAlign: 'center',
        paddingHorizontal: 20
    },
    bottonContentContainer: {
        flex: 1,
        backgroundColor: Colors.white100,
        borderTopRightRadius: 24,
        borderTopLeftRadius: 24,
        paddingTop: 32,
        paddingLeft: 16,
        paddingRight: 16
    },
    textStyle1: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: FontSize.headline3_2_size,
        lineHeight: 22.4,
        color: Colors.text2
    },
    rowStyle: {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'flex-start'
    },
    textStyle2: {
        fontFamily: FontFamily.Manrope,
        fontSize: FontSize.body3_size,
        lineHeight: 19.6,
        color: Colors.text3,
        paddingBottom: 20
    },
    textStyle3: {
        fontFamily: FontFamily.Manrope,
        fontSize: 12,
        lineHeight: 20,
        color: Colors.text3,
        paddingLeft: 10,
        paddingBottom: 20
    },
    buttonLayoutStyle: { 
        marginHorizontal: 30, 
        height: 48, 
        marginTop: 32 
    },
    buttonTextStyle: { 
        color: 'white', 
        fontSize: 12, 
        paddingLeft: 8 
    }
});


export default LoginErrorScreen