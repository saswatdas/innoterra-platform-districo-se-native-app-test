import React, { useState } from 'react'
import { StyleSheet, Text, View, Image, SafeAreaView, FlatList } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'
import { useDispatch, useSelector } from 'react-redux'

import { Colors, FontFamily } from "../../config/constants"
import { genericStyles, commonStyles } from "../../config/styles"

import Header from '../../containers/Header'
import Button from '../sub_components/Button'
import PlusMinusComponent from '../InnoterraFormComponents/PlusMinusComponent'

import { addToCart, removeFromCart, decreaseCart } from '../../store/slices/addToCartSlice'
import SamaaruReactNativeForm from '../InnoterraFormComponents/InnoterraReactNativeForm'

import CartCard from '../card_components/CartCard'
import FrequentlyBroughtItemsCard from '../card_components/FrequentlyBroughtItemsCard'
import BillingCard from '../card_components/BillingCard'
import DeliveryDetailCard from '../card_components/DeliveryDetailCard'
import PriceCard from '../card_components/PriceCard'

import SvgImageViewer from '../sub_components/SvgImageViewer'
import Cart from '../../assets/svg/greenCartIcon.svg'
import Clock from '../../assets/svg/clock.svg'
import DeliveryIcon from '../../assets/svg/icon_delivery.svg'
import StatusBar from '../sub_components/Statusbar'

const MyCartScreenComponent = (props) => {

    const dispatch = useDispatch()


    const {
        cart,
        navigation,
        selectedCustomer,
        lastMinuteItem,
        setLastMinuteItem,
        onConfrimOrder,
        loading,
        uiConfiguration,
        formControls,
        setFormControls,
        readOnly = false,
        isOrderEdit,
        onUpdateOrder
    } = props


    //console.log('selectedCustomer', selectedCustomer)

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar />
            <Header isNotDefault subHeader={selectedCustomer.orderId ? selectedCustomer.storeName + ': ' + selectedCustomer.orderId : selectedCustomer.storeName} isOrderEdit={isOrderEdit} />
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={[styles.contentContainer, { borderRadius: 24, marginBottom: 20 }]}>
                    <Text style={[commonStyles.Heading, genericStyles.Padding_b_20]}>My Cart</Text>
                    <PriceCard
                        totalAmount={cart.cartTotalAmount}
                        onOfItems={cart.cartTotalQuantity}
                    />
                    <CartCard
                        order_summary={cart.cartItems}
                    />
                    {
                        lastMinuteItem.length ? (
                            <View style={{ paddingTop: 25 }}>
                                <Text style={styles.addOnTitle}>Last Minute Add-ons</Text>
                                <View styles={{ padding: 10 }}>
                                    <FlatList
                                        data={lastMinuteItem}
                                        horizontal
                                        showsHorizontalScrollIndicator={false}
                                        renderItem={({ item, index }) => <FrequentlyBroughtItemsCard item={item} index={index} />}
                                        keyExtractor={(item, index) => item.variantId ? item.productId + item.sellerName + item.variantId : item.productId + item.sellerName}
                                    />
                                </View>
                            </View>
                        ) : null

                    }
                </View>
                <View style={[styles.contentContainer]}>
                    <BillingCard
                        itemCount={cart.cartTotalQuantity}
                        totalAmount={cart.cartTotalAmount}
                        netpayable={cart.cartTotalAmount}
                    />
                    {
                        selectedCustomer.deliveryDate ? (
                            <View style={{ paddingTop: 15 }}>
                                <View>
                                    <Text style={commonStyles.subHeadingBoldBlack}>Delivery Date</Text>
                                    <View style={[genericStyles.rowStart, genericStyles.alignItemsFlexStart, genericStyles.Padding_bt_20]}>
                                        <SvgImageViewer LocalIcon={DeliveryIcon} height={20} width={20} />
                                        <Text style={styles.sectionListText}>{selectedCustomer.deliveryDate}</Text>
                                    </View>
                                </View>
                                <Text style={commonStyles.subHeadingBoldBlack}>Preferred Delivery Slot</Text>
                                <View style={[genericStyles.rowStart, genericStyles.alignItemsFlexStart, genericStyles.Padding_bt_20]}>
                                    <SvgImageViewer LocalIcon={Clock} height={20} width={20} />
                                    <Text style={styles.sectionListText}>{selectedCustomer.deliverySlot}</Text>
                                </View>
                            </View>
                        ) : (
                            <View>
                                <SamaaruReactNativeForm
                                    uiConfiguration={uiConfiguration}
                                    setFormControls={setFormControls}
                                    formControls={formControls}
                                    readOnly={readOnly} />
                                {/* {
                                    deliveryTimeSlot ? (
                                        <View>
                                            <Text style={commonStyles.subHeadingBoldBlack}>Preferred Delivery Slot</Text>
                                            <View style={[genericStyles.rowStart, genericStyles.alignItemsFlexStart, genericStyles.Padding_bt_20]}>
                                                <SvgImageViewer LocalIcon={Clock} height={20} width={20} />
                                                <Text style={styles.sectionListText}>{deliveryTimeSlot}</Text>
                                            </View>
                                        </View>
                                    ) : null
                                } */}
                            </View>
                        )
                    }
                    <Button buttonText={isOrderEdit ? 'Update Order' : 'Confirm Order'} onPress={isOrderEdit ? onUpdateOrder : onConfrimOrder} loading={loading} disabled={loading} />
                </View>
            </ScrollView>
        </SafeAreaView >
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
    sectionListText: {
        fontFamily: FontFamily.Manrope,
        fontSize: 12,
        lineHeight: 17,
        color: Colors.text3,
        fontStyle: 'normal',
        paddingLeft: 5,
        //paddingBottom: 20
    },
    addOnTitle: {
        fontFamily: FontFamily.ManropeBold,
        fontSize: 16,
        lineHeight: 17,
        color: Colors.primaryText,
        fontStyle: 'normal',
        paddingBottom: 10
    }
});


export default MyCartScreenComponent