import React from 'react'
import { StyleSheet, Text, View, SafeAreaView } from 'react-native'
import { Colors, FontFamily, FontSize } from "../../config/constants";
import Button from '../sub_components/Button'
import SvgImageViewer from '../sub_components/SvgImageViewer'
import SuccessIcon from '../../assets/svg/success_mark.svg'
import { priceView } from '../../utils/general'
import StatusBar from '../sub_components/Statusbar'
const PaymentSubmittedScreenComponent = (props) => {

    const { navigateToHome, paymentAmount, customerName, outstandingAmount } = props

    const getCurrentOutstanding = () => {
        const currentOutstanding = parseFloat(outstandingAmount) - parseFloat(paymentAmount)
        return ("\u20B9" + " " + parseFloat(currentOutstanding).toFixed(2))
    }

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar />
            <View style={styles.topContentContainer}>
                <View style={[styles.topBoxLayout]}>
                    <SvgImageViewer LocalIcon={SuccessIcon} height={64} width={64} />
                    <Text style={styles.header}>Payment submitted</Text>
                    <Text style={styles.subHeader}>{"You have submitted payment against " + customerName}</Text>
                    <Button
                        onPress={() => navigateToHome()}
                        buttonText={'Take me home'}
                        buttonStyle={styles.buttonLayoutStyle}
                        textStyle={styles.buttonTextStyle}
                    />
                </View>
            </View>
            <View style={[styles.bottonContentContainer, { marginTop: 25 }]}>
                <Text style={styles.textStyle1}>Payment Details</Text>
                <View style={{ flexDirection: 'column' }}>
                    <View style={styles.rowStyle}>
                        <Text style={styles.textStyle2}>Total outstanding</Text>
                        <Text style={styles.textStyle2}>{"\u20B9" + " " + priceView(outstandingAmount)}</Text>
                    </View>
                    <View style={[styles.rowStyle, { paddingVertical: 20, borderBottomWidth: 0.5 }]}>
                        <Text style={styles.textStyle2}>Payment submitted</Text>
                        <Text style={styles.textStyle2}>{"\u20B9" + " " + priceView(paymentAmount)}</Text>
                    </View>
                    <View style={[styles.rowStyle, { paddingVertical: 20, borderBottomWidth: 0.5 }]}>
                        <Text style={styles.textStyle3}>Current Outstanding</Text>
                        <Text style={styles.textStyle3}>{getCurrentOutstanding()}</Text>
                    </View>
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
        backgroundColor: Colors.white100,
        borderBottomRightRadius: 24,
        borderBottomLeftRadius: 24,
        paddingTop: 24,
        paddingLeft: 16,
        paddingRight: 16
    },
    topBoxLayout: {
        paddingTop: 116,
        paddingBottom: 32,
        paddingHorizontal: 16
    },
    header: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: FontSize.headline3_size,
        lineHeight: 28,
        color: Colors.primaryText,
        paddingTop: 28,
        textAlign: 'center'
    },
    subHeader: {
        fontFamily: FontFamily.Manrope,
        fontSize: FontSize.body3_size,
        lineHeight: 19.6,
        color: Colors.text3,
        paddingTop: 12,
        textAlign: 'center',
        paddingHorizontal: 55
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
        color: Colors.text2,
        marginBottom: 20
    },
    rowStyle: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    textStyle2: {
        fontFamily: FontFamily.Manrope,
        fontSize: FontSize.body3_size,
        lineHeight: 19.6,
        color: Colors.text3,
    },
    textStyle3: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: FontSize.Headline4_size,
        lineHeight: 19.6,
        color: Colors.text2,
    },
    buttonLayoutStyle: {
        marginHorizontal: 30,
        height: 48,
        marginTop: 20
    },
    buttonTextStyle: {
        color: 'white',
        fontSize: 12,
        paddingLeft: 8
    }
});


export default PaymentSubmittedScreenComponent