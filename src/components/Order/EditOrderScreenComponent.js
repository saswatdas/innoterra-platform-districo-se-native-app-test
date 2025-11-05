import React, { useState } from 'react'
import { StyleSheet, Text, View, Image, SafeAreaView, FlatList } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'
import { useNavigation } from "@react-navigation/native"

import { Colors, FontFamily, Padding, Margin } from "../../config/constants"
import { genericStyles, commonStyles } from "../../config/styles"

import Header from '../../containers/Header'
import Button from '../sub_components/Button'
import SvgImageViewer from '../sub_components/SvgImageViewer'
import EditCartCard from '../card_components/EditCartCard'
import BillingCard from '../card_components/BillingCard'
import DeliveryDetailCard from '../card_components/DeliveryDetailCard'
import PriceCard from '../card_components/PriceCard'
import ReplaceOrEditOrderCard from '../card_components/ReplaceOrEditOrderCard'

import ProfileRedDot from '../../assets/svg/profile_red_dot.svg'
import OrderStatus from '../../assets/svg/order_status.svg'
import Call from '../../assets/svg/call.svg'
import Cart from '../../assets/svg/greenCartIcon.svg'
import Location from '../../assets/svg/location.svg'
import Clock from '../../assets/svg/clock.svg'
import DeliveryIcon from '../../assets/svg/icon_delivery.svg'
import DeliverySuccessIcon from '../../assets/svg/delivery.svg'
import Edit from '../../assets/svg/edit.svg'
import LoadingIndicator from '../sub_components/LoadingIndicator'
import StatusBar from '../sub_components/Statusbar'


const MyCartScreenComponent = (props) => {

    const {
        showModel,
        setShowModel,
        Confirm,
        Cancel,
        uiConfiguration,
        setFormControls,
        formControls,
        readOnly,
        orderDetails,
        onUpdateOrder,
        updateLoading,
        loading,
        buttonLoading,
        selectedOrder,
        onPressAddNewProduct,
        orderDetailsStatus
    } = props
    const navigation = useNavigation()

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar />
            <Header isNotDefault subHeader={selectedOrder.storeName} />
            {
                loading || orderDetailsStatus ? (
                    <View style={styles.contentContainer}>
                        <LoadingIndicator />
                    </View>
                ) : (
                    <ScrollView showsVerticalScrollIndicator={false}>
                        <View style={[styles.contentContainer, { borderRadius: 24, marginBottom: 20 }]}>
                            <Text style={[commonStyles.Heading, genericStyles.Padding_b_20]}>Order</Text>

                            <PriceCard
                                totalAmount={orderDetails.totalAmount}
                                onOfItems={orderDetails.noOfItems}
                            />
                            <View style={styles.borderStyle} />
                            <View style={{ flexDirection: 'row', marginTop: 5, marginBottom: 10 }}>
                                <View style={{ justifyContent: 'flex-start', alignItems: 'flex-start' }}>
                                    <Text style={styles.discreption}>Order Date:</Text>
                                    <Text style={styles.discreption}>Expected Delivery Date:</Text>
                                </View>
                                <View style={{ flex: 1, justifyContent: 'flex-end', alignItems: 'flex-end' }}>
                                    <Text style={styles.discreption}>{orderDetails.orderDate}</Text>
                                    <Text style={styles.discreption}>{orderDetails.deliveryDate}</Text>
                                </View>
                            </View>
                            <View style={styles.borderStyle} />
                            <Text style={styles.orderSummaryText}>Order Summary</Text>
                            <EditCartCard
                                order_summary={orderDetails.products}
                            />

                            <View style={{ flex: 1, flexDirection: 'row-reverse', alignItems: 'flex-end', paddingTop: 10 }}>
                                <Button
                                    onPress={onPressAddNewProduct}
                                    buttonText={'Add SKU'}
                                    buttonStyle={styles.cartButton}
                                    textStyle={styles.cartButtonText}
                                    LocalIcon={Cart}
                                    height={15}
                                    width={15}
                                />
                            </View>

                        </View>
                        <View style={[styles.contentContainer, { marginBottom: 10 }]}>

                            <BillingCard
                                additionalCharges={orderDetails.additionalCharges}
                                itemCount={orderDetails.noOfItems}
                                totalItemAmount={orderDetails.subTotalAmount}
                                totalAmount={orderDetails.totalAmount}
                                netpayable={orderDetails.totalAmount}
                                taxes={orderDetails.taxAmount}
                                se_discount={orderDetails.totalDiscount}
                                isEdit />
                            <View style={{ paddingTop: 15 }}>
                                <DeliveryDetailCard orderDetails={orderDetails} noSlot={true} />
                            </View>


                            <Text style={commonStyles.subHeadingBoldBlack}>Preferred Delivery Slot</Text>
                            <View style={[genericStyles.rowStart, genericStyles.alignItemsFlexStart, genericStyles.Padding_bt_20]}>
                                <SvgImageViewer LocalIcon={Clock} height={20} width={20} />
                                <Text style={styles.sectionListText}>{orderDetails.deliverySlot}</Text>
                            </View>
                            <Button buttonText='Update Order' onPress={onUpdateOrder} loading={updateLoading} disabled={updateLoading} />

                        </View>

                        <View style={[styles.contentContainer]}>
                            <ReplaceOrEditOrderCard
                                isEdit={true}
                                showModel={showModel}
                                setShowModel={setShowModel}
                                Cancel={Cancel}
                                Confirm={Confirm}
                                uiConfiguration={uiConfiguration}
                                setFormControls={setFormControls}
                                formControls={formControls}
                                readOnly={readOnly}
                                buttonLoading={buttonLoading} />
                        </View>
                    </ScrollView>
                )
            }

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
        paddingTop: 32,
        paddingBottom: 24,
        paddingLeft: 16,
        paddingRight: 16,
    },
    orderSummaryText: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 16,
        lineHeight: 18,
        color: Colors.text2,
        fontStyle: 'normal',
        paddingBottom: 4,
        paddingTop: 15
    },
    discreption: {
        fontFamily: FontFamily.Manrope,
        fontSize: 12,
        lineHeight: 16,
        color: Colors.text3,
        fontStyle: 'normal',
        paddingTop: 5,
        paddingLeft: 8
    },
    sectionListText: {
        fontFamily: FontFamily.Manrope,
        fontSize: 12,
        lineHeight: 17,
        color: Colors.text3,
        fontStyle: 'normal',
        paddingLeft: 5,
        paddingBottom: 20
    },
    borderStyle: {
        borderTopWidth: 1,
        opacity: 0.4,
        color: Colors.formBorderColor
    },
    cartButton: { width: 116, height: 36, backgroundColor: Colors.primaryHappyBlue6, borderRadius: 10 },
    cartButtonText: { color: Colors.primaryText, fontFamily: FontFamily.ManropeSemiBold, fontSize: 12 },
});


export default MyCartScreenComponent