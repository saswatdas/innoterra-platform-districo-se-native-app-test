import React, { useState } from 'react'
import { StyleSheet, Text, View, SafeAreaView } from 'react-native'
import { Colors, FontFamily, FontSize } from "../../config/constants"
import { genericStyles, commonStyles } from "../../config/styles"
import Header from '../../containers/Header'
import SamaaruReactNativeForm from '../InnoterraFormComponents/InnoterraReactNativeForm'
import Button from '../sub_components/Button'
import OrderStatusCard from '../card_components/OrderStatusCard'
import LoadingIndicator from '../sub_components/LoadingIndicator'
import StatusBar from '../sub_components/Statusbar'

const RequestMarkdownScreenComponent = (props) => {

    const {
        orderDetails,
        uiConfiguration,
        setFormControls,
        formControls,
        onSubmit,
        readOnly,
        loading,
        buttonLoading
    } = props


    return (
        <SafeAreaView style={styles.container}>
            <StatusBar />
            <Header isNotDefault subHeader={"Order ID: "+orderDetails?.orderId} />
            <View style={[styles.contentContainer]}>
                {
                    loading ? <LoadingIndicator/>:
                    <>
                        <Text style={[commonStyles.Heading, {paddingBottom: 10}]}>Order Details</Text>
                        {
                            orderDetails &&
                            <OrderStatusCard orderDetails={orderDetails} />
                        }
                        <Text style={{fontFamily: FontFamily.ManropeSemiBold, fontSize: 14, color: Colors.primaryText, paddingBottom: 25}}>Choose SKU from the list to provide discount:</Text>
                        <SamaaruReactNativeForm
                        uiConfiguration={uiConfiguration}
                        setFormControls={setFormControls}
                        formControls={formControls}
                        readOnly={readOnly}
                        />
                        {
                            formControls.sku.value != '' &&
                            <Button
                            onPress={onSubmit}
                            buttonText={'Add Markdown'}
                            buttonStyle={commonStyles.activeButtonLayout}
                            textStyle={commonStyles.buttonActiveText}
                            loading={buttonLoading}/>
                        }
                    </>
                }
            </View>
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
        backgroundColor: Colors.white100,
        borderTopRightRadius: 24,
        borderTopLeftRadius: 24,
        paddingTop: 24,
        paddingLeft: 16,
        paddingRight: 16,
        paddingBottom: 10
    },
    orderDetailText: {
        fontFamily: FontFamily.Manrope,
        fontSize: FontSize.body5_size,
        lineHeight: 16.8,
        color: Colors.text3,
        fontStyle: "normal"
    },
    rowFlexStyle: {
        flexDirection: 'row', 
        justifyContent:'space-between', 
        paddingTop: 12
    }
})


export default RequestMarkdownScreenComponent