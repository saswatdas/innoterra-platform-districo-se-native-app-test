import React from 'react'
import { StyleSheet, Text, View, SafeAreaView } from 'react-native'

import { genericStyles, commonStyles } from "../../config/styles"
import { Colors, FontFamily, FontSize } from "../../config/constants";
import SvgImageViewer from '../../components/sub_components/SvgImageViewer'
import Button from '../sub_components/Button';
import Successmark from '../../assets/svg/success_mark.svg'

const AddCustomerSuccessfulScreenComponent = (props) => {

    const {
        storeName,
        isAddCustomer,
        personalKyc,
        bussinessKyc,
        initiateNewRequest,
        navigateToHome
    } = props

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.viewLayoutStyle}>
                <SvgImageViewer LocalIcon={Successmark} height={80} width={80} />
                <Text style={[commonStyles.Heading, genericStyles.Padding_b_20, genericStyles.Padding_t_20]}>Request Sent</Text>
                {
                    isAddCustomer &&
                    <Text style={styles.textStyle2}>You have successfully submitted the onboarding request for a new customer<Text style={[styles.textStyle2, {fontWeight:'bold'}]}> {storeName}</Text></Text>
                }
                {
                    personalKyc &&
                    <Text style={styles.textStyle2}>You Have successfully submitted the personal KYC request for the<Text style={[styles.textStyle2, {fontWeight:'bold'}]}> {storeName}</Text></Text>
                }
                {
                    bussinessKyc &&
                    <Text style={styles.textStyle2}>You Have successfully submitted the bussiness KYC request for the<Text style={[styles.textStyle2, {fontWeight:'bold'}]}> {storeName}</Text></Text>
                }
                {
                    isAddCustomer &&
                    <Button
                        buttonText='Add New customer'
                        onPress={initiateNewRequest} />
                }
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

export default AddCustomerSuccessfulScreenComponent
