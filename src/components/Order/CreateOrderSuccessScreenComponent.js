import React, { useState } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { useDispatch } from "react-redux"

import { Colors, FontFamily, Padding, Margin } from "../../config/constants"
import { genericStyles, commonStyles } from "../../config/styles"
import Button from '../sub_components/Button'

import SvgImageViewer from '../sub_components/SvgImageViewer'
import Successmark from '../../assets/svg/success_mark.svg'

import { addSelectedCustomerForOrder } from "../../store/slices/customerSilce"
import { resetProductCategoryRoute } from "../../store/slices/productCategorySlice"
import { clearCart } from "../../store/slices/addToCartSlice"



const CreateOrderSuccessScreenComponent = (props) => {

    const dispatch = useDispatch()

    const {
        navigation,
        isEdit,
        customer,
        navigateToHome,
        alreadyPlaced
    } = props

    return (
        <View style={[styles.contentContainer, { borderRadius: 24, marginBottom: 20 }]}>
            <SvgImageViewer LocalIcon={Successmark} height={80} width={80} />
            <Text style={[commonStyles.Heading, genericStyles.Padding_b_20]}>Order {isEdit ? 'updated' :  alreadyPlaced ? 'already placed' : 'placed'}</Text>
            {
                isEdit ? (
                    <Text style={styles.subDetails}>Your order for {customer.storeName} has been updated successfully against the Order ID: {customer.orderId}</Text>
                ) : (
                    <View>
                        {
                            alreadyPlaced ? (
                                <Text style={styles.subDetails}>An order has already been placed for {customer.storeName} with the Order ID: {customer.orderId}. Please edit the existing order or contact the admin.</Text>
                            )  : (
                                <>
                                    <Text style={styles.subDetails}>Your order for {customer.storeName} has been placed successfully against the Order ID: {customer.orderId}</Text>
                                    <Button buttonText='Initiate New Order'
                                        onPress={() => {
                                            dispatch(addSelectedCustomerForOrder(customer))
                                            dispatch(resetProductCategoryRoute())
                                            dispatch(clearCart())
                                            navigation.navigate('NewCreateOrder')
                                        }}
                                    />
                                </>
                            ) 
                        }
                    </View>
                )
            }
            <Button
                buttonText='Take Me Home'
                onPress={navigateToHome} // () => { navigation.navigate('HomeContainer', { screen: 'Home' }) }}
                buttonStyle={{ backgroundColor: Colors.white100 }}
                textStyle={{ fontSize: 12, color: Colors.primaryFarmlinkGreen, fontFamily: FontFamily.ManropeBold, textAlign: 'center', paddingTop: 20 }}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    containercontainer: {
        flex: 1,
        backgroundColor: Colors.primaryText
    },
    contentContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.white100,
        borderBottomRightRadius: 24,
        borderBottomLeftRadius: 24,
        paddingTop: 32,
        paddingBottom: 24,
        paddingLeft: 16,
        paddingRight: 16,

    },
    subDetails: {
        paddingBottom:5
    }
});


export default CreateOrderSuccessScreenComponent