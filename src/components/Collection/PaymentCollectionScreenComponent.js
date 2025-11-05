import React, { useState, useRef } from 'react'
import { StyleSheet, Text, View, SafeAreaView, ScrollView } from 'react-native'
import StatusBar from '../sub_components/Statusbar'
import Header from '../../containers/Header'
import { Colors, FontFamily, FontSize, Margin, Padding } from "../../config/constants"
import Button from '../sub_components/Button'
import SvgImageViewer from '../sub_components/SvgImageViewer'

import ordersIcon from '../../assets/svg/ordersIcon.svg'
import SamaaruReactNativeForm from '../InnoterraFormComponents/InnoterraReactNativeForm'
import { commonStyles } from '../../config/styles'
import ListDocuments from '../Document'
import LoadingIndicator from '../sub_components/LoadingIndicator'



const PaymentCollectionScreenComponent = (props) => {

    const {
        onSubmitPayment,
        customerName,
        outStandingOrderDetails,
        uiConfiguration,
        setFormControls,
        formControls,
        readOnly,
        loading,
        shareDocumentDetails,
        docError,
        buttonLoading
    } = props

    return (
        <View style={styles.container}>
            <StatusBar />
            <Header isNotDefault={true} subHeader={customerName} />
            {
                loading ? (
                    <View style={[styles.contentContainer]}>
                        <LoadingIndicator />
                    </View>
                ) : (
                    <ScrollView style={[styles.contentContainer]} showsVerticalScrollIndicator={false}>
                        <View style={styles.headText}>
                            <Text style={commonStyles.Heading}>Record Payment Collection</Text>
                        </View>
                        <View style={styles.filterBox}>
                            <View style={styles.iconBox}>
                                <SvgImageViewer LocalIcon={ordersIcon} height={45} width={45} />
                            </View>
                            <View style={styles.textBoxLayout1}>
                                <View style={styles.textBoxLayout2}>
                                    <Text style={commonStyles.listTotalLengthTextStyle}>Total outstanding</Text>
                                    <Text style={commonStyles.listTotalAmountTextStyle}>{"₹ " + (outStandingOrderDetails && outStandingOrderDetails.totalOutstanding.toFixed(2) || 0)}</Text>
                                </View>
                            </View>
                        </View>
                        <View style={styles.orderTableLayout}>
                            <Text style={commonStyles.subHeadingBoldBlack}>Outstanding Order Details:</Text>
                            <View style={styles.tableRowStyle}>
                                <Text style={commonStyles.subHeading}>Order ID</Text>
                                <Text style={commonStyles.subHeading}>Order Date</Text>
                                <Text style={commonStyles.subHeading}>Due Amount</Text>
                            </View>
                            {
                                outStandingOrderDetails && outStandingOrderDetails.outstandingOrders && outStandingOrderDetails.outstandingOrders.map((item, index) => {
                                    return (
                                        <View key={index} style={[styles.tableRowStyle, { paddingVertical: 3 }]}>
                                            <Text>{item.orderId}</Text>
                                            <Text>{item.orderDate}</Text>
                                            <Text>{item.outstandingAmount}</Text>
                                        </View>
                                    )
                                })
                            }
                        </View>
                        <SamaaruReactNativeForm
                            uiConfiguration={uiConfiguration}
                            setFormControls={setFormControls}
                            formControls={formControls}
                            readOnly={readOnly}
                        />
                        {
                            formControls && formControls.paymentMode.value === 'UPI' &&
                            <>
                                <Text style={[commonStyles.formSubHeader, { paddingBottom: 10 }]}>Transaction Details:</Text>
                                <ListDocuments
                                    showDropDown={false}
                                    allowMultiple={false}
                                    shareDocumentDetails={shareDocumentDetails}
                                    docError={docError}
                                />
                            </>

                        }
                        <Button
                            onPress={onSubmitPayment}
                            buttonText={'Submit Payment'}
                            buttonStyle={styles.buttonLayoutStyle}
                            textStyle={styles.buttonTextStyle}
                            loading={buttonLoading}
                        />
                    </ScrollView>
                )
            }
        </View>
    )
}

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
        paddingLeft: 16,
        paddingRight: 16
    },
    headText: {
        paddingTop: 15,
        paddingBottom: 12
    },
    filterBox: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    iconBox: {
        backgroundColor: Colors.turmeric3,
        padding:8,
        borderRadius: 16
    },
    textBoxLayout1: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    textBoxLayout2: {
        flexDirection: 'column',
        marginLeft: Margin.m_sm
    },
    lable1: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: FontSize.headline5_size,
        color: Colors.primaryText,
        lineHeight: 18,
        paddingBottom: 10
    },
    inputStyle: {
        fontSize: 15,
        fontStyle: 'normal',
        lineHeight: 20,
        fontFamily: FontFamily.Manrope, 
        color: Colors.customInput,
        color: Colors.gray_1400
    },
    buttonLayoutStyle: {
        marginLeft: 66,
        marginRight: 66,
        height: 48,
        marginTop: 20,
        marginBottom: 30
    },
    buttonTextStyle: {
        color: 'white',
        fontSize: 12,
        paddingLeft: 8
    },
    tableRowStyle: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    orderTableLayout: {
        marginTop: 20,
        borderTopWidth: 0.5,
        borderBottomWidth: 0.5,
        paddingVertical: 5
    }
});


export default PaymentCollectionScreenComponent