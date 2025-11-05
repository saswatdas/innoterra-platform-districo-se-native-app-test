import React from 'react'
import { StyleSheet, Text, View, SafeAreaView } from 'react-native'

import { genericStyles, commonStyles } from "../../config/styles"
import { Colors, FontFamily, FontSize } from "../../config/constants";
import SvgImageViewer from '../sub_components/SvgImageViewer'
import Button from '../sub_components/Button';
import Successmark from '../../assets/svg/success_mark.svg'

const CancelOrderScreenComponent = (props) => {

    const { orderDetails, initiateNewRequest, navigateToHome } = props

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.viewLayoutStyle}>
                <SvgImageViewer LocalIcon={Successmark} height={80} width={80} />
                <Text style={[commonStyles.Heading, genericStyles.Padding_b_20, genericStyles.Padding_t_20]}>Order Cancelled</Text>
                <Text style={styles.textStyle2}>Your order for {orderDetails.customerName} against Order ID {orderDetails.orderId} has been cancelled</Text>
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
        justifyContent: 'center',
        backgroundColor: Colors.white100
    },
    viewLayoutStyle: {
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 35
    },
    textStyle2: {
        fontSize: FontSize.body3_size,
        fontFamily: FontFamily.Manrope,
        textAlign: 'center',
        paddingBottom: 20
    },
    buttonLayoutStyle: {
        backgroundColor: Colors.white100,
        marginVertical: 20
    },
    buttonTextStyle: {
        fontSize: 12,
        color: Colors.primaryFarmlinkGreen,
        fontFamily: FontFamily.ManropeBold,
        textAlign: 'center'
    }
});

export default CancelOrderScreenComponent
