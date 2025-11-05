import React from 'react'
import { StyleSheet, Text, View, Image, SafeAreaView, TextInput } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'

import { Colors, FontFamily, FontSize, Margin } from "../../config/constants"

import Header from '../../containers/Header'
import Button from '../sub_components/Button'
import StatusBar from '../sub_components/Statusbar'

import OrderStatusCard from '../card_components/OrderStatusCard'

import { commonStyles } from '../../config/styles'
import SamaaruReactNativeForm from '../InnoterraFormComponents/InnoterraReactNativeForm'
// import { orderDetails } from '../../config/constants'
import ListDocuments from '../Document'

const EditMarkdownScreenComponent = (props) => {

    const {
        orderDetails,
        skuDetails,
        onSubmit,
        uiConfiguration,
        setFormControls,
        formControls,
        readOnly,
        shareDocumentDetails,
        amount,
        setAmount,
        error,
        loading,
        docError
    } = props

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar />
            <Header isNotDefault subHeader={"Order ID: "+orderDetails.orderId} />
            <ScrollView showsVerticalScrollIndicator={false} style={[styles.contentContainer, { borderRadius: 24}]}>
                        <Text style={[commonStyles.Heading, { paddingBottom: 20 }]}>Order Details</Text>
                        <OrderStatusCard orderDetails={orderDetails} />
                        <Text style={commonStyles.formSubHeader}>You have chosen:</Text>
                        <Text style={{paddingVertical: 10}}>{skuDetails.label}</Text>
                        <View style={styles.viewStyle}>
                            <View style={styles.rowFlexStyle}>
                                <View style={styles.columnFlexStyle}>
                                    <Text style={styles.productName}>{skuDetails.productName}</Text>
                                    <Text style={styles.productDesc}>Variant: {skuDetails.variantName}</Text>
                                    <Text style={styles.productDesc}>Order Quantity: {skuDetails.quantity}</Text>
                                    {/* <View style={{flexDirection:'row'}}>
                                        <Text style={styles.productDesc}>Balance Quantity:</Text>
                                        <Text style={styles.productQuantityDesc}>{productDetails.balanceQuantity}</Text>
                                    </View> */}
                                </View>
                            </View>
                        </View>
                        <View style={styles.replacementQunatityView}>
                            <Text style={[styles.lableHeader,{flex:1}]}>Add Markdown Amount</Text>
                            <Text style={styles.lableHeader}>{"\u20B9"}</Text>
                            <View style={styles.customInputWrapper}>
                                <TextInput
                                    style={styles.inputStyle}
                                    keyboardType="numeric"
                                    onChangeText={text => setAmount(text)}
                                    value={amount}
                                />
                            </View>
                        </View>
                        {
                            error &&
                            <Text style={styles.errorTextStyle}>You have entered invalid quantity.</Text>
                        }
                        <SamaaruReactNativeForm
                        uiConfiguration={uiConfiguration}
                        setFormControls={setFormControls}
                        formControls={formControls}
                        readOnly={readOnly}/>
                        <Text style={commonStyles.formSubHeader}>Add Picture:</Text>
                        <ListDocuments 
                            showDropDown={false} 
                            cameraType={"picker"} 
                            shareDocumentDetails={shareDocumentDetails} 
                            docError={docError} 
                            resizeImage 
                            targetSizeMB={6} 
                            docErrorMsg={"Please select only one image/file"}
                        />
                        <Button
                        onPress={onSubmit}
                        buttonText={'Submit Markdown Request'}
                        buttonStyle={[commonStyles.activeButtonLayout, {marginVertical: 40}]}
                        textStyle={commonStyles.buttonActiveText}
                        loading={loading}/>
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
        flex: 1,
        flexGrow:1,
        backgroundColor: Colors.white100,
        borderTopRightRadius: 24,
        borderTopLeftRadius: 24,
        paddingTop: 32,
        paddingLeft: 16,
        paddingRight: 16,
        borderRadius:24
    },
    replacementQunatityView: {
        flexDirection:'row', 
        alignItems:'center', 
        borderRadius: 12, 
        paddingHorizontal: 12, 
        paddingVertical: 8, 
        backgroundColor: Colors.secondaryHappyBeige,
        marginTop: 6
    },
    lableHeader: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: FontSize.body2_size,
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
        paddingLeft:15,
        paddingVertical: 10,
        marginHorizontal: 8
    },
    inputStyle: {
        fontSize: 15,
        fontStyle: 'normal',
        lineHeight: 20,
        fontFamily: FontFamily.Manrope, 
        color: Colors.customInput,
        color: Colors.gray_1400,
        padding:0
    },
    viewStyle: {marginVertical: 12, backgroundColor: Colors.happyBeige4},
    rowFlexStyle: {flexDirection:'row', paddingHorizontal: 12, paddingVertical: 12, borderRadius: 12},
    columnFlexStyle: {marginLeft: 12, flexDirection:'column', justifyContent:'center'},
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
    image: { 
        borderRadius: 12,
        height: 84, 
        width: 84
    },
    errorTextStyle: {fontFamily: FontFamily.Manrope, fontSize: FontSize.body5_size, color: Colors.errorRed, lineHeight: 16.8, paddingTop: 10},
});


export default EditMarkdownScreenComponent