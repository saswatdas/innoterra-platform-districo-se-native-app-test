import React, { useState, useRef } from 'react'
import { StyleSheet, Text, View, SafeAreaView, Image, TextInput, ScrollView } from 'react-native'

import Header from '../../containers/Header'
import { Colors, FontFamily, FontSize, Margin } from "../../config/constants";
import OrderStatusCard from '../card_components/OrderStatusCard'
import SKUReplacementList from '../card_components/SKUReplacementList'
import Button from '../sub_components/Button'
import SvgImageViewer from '../sub_components/SvgImageViewer'
import CameraIcon from '../../assets/svg/camera.svg'
import Camera from '../sub_components/Camera'
import ListDocuments from '../Document';
import SamaaruReactNativeForm from '../InnoterraFormComponents/InnoterraReactNativeForm'
import { commonStyles } from '../../config/styles';
import LoadingIndicator from '../sub_components/LoadingIndicator';
import StatusBar from '../sub_components/Statusbar';
// import { ScrollView } from 'react-native-gesture-handler';

const createReplacementrequestScreenComponent = (props) => {

    const { orderDetails, typeOfRequest = 'Return', productDetails, error, AddToRequest, shareDocumentDetails, uiConfiguration, setFormControls, formControls, readOnly, quantity, setQuantity, docError, buttonLoading, loading } = props

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar />
            <Header isNotDefault={true} header={typeOfRequest + " Request"} subHeader={orderDetails.storeName} />
            <ScrollView style={styles.contentContainer} showsVerticalScrollIndicator={false}>
                {
                    loading ? <LoadingIndicator /> :
                        <View>
                            <Text style={[commonStyles.Heading, { marginBottom: 18 }]}>Order Details</Text>
                            <OrderStatusCard orderDetails={orderDetails} />
                            <Text style={styles.textLable1}>You have choosed</Text>
                            <View style={styles.viewStyle}>
                                <View style={styles.rowFlexStyle}>
                                    <View style={styles.columnFlexStyle}>
                                        <Text style={styles.productName}>{productDetails.brandName}</Text>
                                        <Text style={styles.productName}>{productDetails.productName}</Text>
                                        <Text style={styles.productDesc}>Sold by: {productDetails.sellerName}</Text>
                                        <Text style={styles.productDesc}>Variant: {productDetails.variantName}</Text>
                                        <Text style={styles.productDesc}>Order Quantity: {productDetails.quantity}</Text>
                                        {/* <View style={{flexDirection:'row'}}>
                                <Text style={styles.productDesc}>Balance Quantity:</Text>
                                <Text style={styles.productQuantityDesc}>{productDetails.balanceQuantity}</Text>
                            </View> */}
                                    </View>
                                </View>
                            </View>
                            {
                                typeOfRequest === 'Replacement' &&
                                <View style={styles.replacementQunatityView}>
                                    <Text style={[styles.lableHeader, { flex: 1 }]}>Add replacement quantity</Text>
                                    <View style={styles.customInputWrapper}>
                                        <TextInput
                                            style={styles.inputStyle}
                                            keyboardType="numeric"
                                            onChangeText={text => setQuantity(text)}
                                            value={quantity}
                                        />
                                    </View>
                                    <Text style={styles.lableHeader}>Kg</Text>
                                </View>
                            }
                            {typeOfRequest === 'Replacement' && error &&
                                <Text style={styles.errorTextStyle}>You have entered invalid quantity.</Text>
                            }
                            <Text style={[commonStyles.formSubHeader, { paddingBottom: 8, paddingTop: 12 }]}>{typeOfRequest} Reason:</Text>
                            <SamaaruReactNativeForm
                                uiConfiguration={uiConfiguration}
                                setFormControls={setFormControls}
                                formControls={formControls}
                                readOnly={readOnly} />
                            <Text style={commonStyles.formSubHeader}>Add Picture</Text>
                            <ListDocuments 
                                cameraType={'capture'} 
                                showDropDown={false}
                                resizeImage
                                targetSizeMB={6}
                                shareDocumentDetails={shareDocumentDetails} 
                                docError={docError} 
                            />
                            <View style={{ marginBottom: 30 }}>
                                <Button
                                    onPress={AddToRequest}
                                    buttonText={'Submit ' + typeOfRequest + ' Request'}
                                    buttonStyle={styles.buttonBoxStyle}
                                    textStyle={styles.buttonTextStyle}
                                    loading={buttonLoading}
                                />
                            </View>
                        </View>
                }

            </ScrollView>
        </SafeAreaView>
    )

}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.primaryText
    },
    contentContainer: {
        backgroundColor: Colors.white100,
        paddingTop: 24,
        paddingHorizontal: 16,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24
    },
    textLable1: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: FontSize.Headline4_size,
        color: Colors.primaryText,
        lineHeight: 19.6
    },
    image: {
        borderRadius: 12,
        height: 84,
        width: 84
    },
    productName: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: FontSize.headline5_size,
        color: Colors.text2,
        lineHeight: 18
    },
    productDesc: {
        fontFamily: FontFamily.Manrope,
        fontSize: FontSize.body5_size,
        color: Colors.text3,
        lineHeight: 16.8
    },
    productQuantityDesc: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: FontSize.body5_size,
        color: Colors.text3,
        lineHeight: 16.8
    },
    inputStyle: {
        fontSize: 15,
        fontStyle: 'normal',
        lineHeight: 20,
        fontFamily: FontFamily.Manrope, 
        color: Colors.customInput,
        color: Colors.gray_1400,
        padding: 0
    },
    lableHeader: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: FontSize.headline5_size,
        color: Colors.primaryText,
        lineHeight: 18
    },
    customInputWrapper: {
        display: 'flex',
        flexDirection: 'column',
        height: 40,
        width: 62,
        borderRadius: 8,
        justifyContent: 'flex-start',
        borderWidth: 0.3,
        alignSelf: 'stretch',
        borderColor: Colors.gray_1400,
        backgroundColor: Colors.white2,
        paddingLeft: 15,
        paddingVertical: 10,
        marginHorizontal: 8
    },
    buttonBoxStyle: {
        marginHorizontal: 60,
        height: 48,
        borderRadius: 30,
        marginVertical: 20
    },
    replacementQunatityView: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 12,
        paddingHorizontal: 12,
        paddingVertical: 8,
        backgroundColor: Colors.secondaryHappyBeige
    },
    viewStyle: { marginVertical: 12, backgroundColor: Colors.happyBeige4 },
    rowFlexStyle: { flexDirection: 'row', paddingHorizontal: 12, paddingVertical: 12, borderRadius: 12 },
    columnFlexStyle: { marginLeft: 12, flexDirection: 'column', justifyContent: 'center' },
    errorTextStyle: { fontFamily: FontFamily.Manrope, fontSize: FontSize.body5_size, color: Colors.errorRed, lineHeight: 16.8, paddingTop: 10 },
    buttonBoxStyle: { color: Colors.white2, fontSize: 12 }

});

export default createReplacementrequestScreenComponent
