import React, { useState, useRef } from 'react'
import { StyleSheet, Text, View, SafeAreaView, ScrollView, FlatList, Image } from 'react-native'
import StatusBar from '../sub_components/Statusbar';
import { genericStyles, commonStyles } from "../../config/styles"
import { Colors, FontFamily, FontSize, Margin } from "../../config/constants";
import SvgImageViewer from '../../components/sub_components/SvgImageViewer'
import Button from '../sub_components/Button';
import Successmark from '../../assets/svg/success_mark.svg'
import PendingIcon from '../../assets/svg/greenCartIcon.svg'
import DummyImage from '../../assets/images/ic_collection_img_3x_f.png'

import SKUReplacementList from '../card_components/SKUReplacementList'

const RequestReplacementSuccessFullScreenComponent = (props) => {

    const { orderDetails, productDetails, documentList, typeOfRequest = 'Return', initiateNewRequest, navigateToHome } = props

    const Picture = ({ item, index }) => {
        return (
            <View style={styles.pictureStyle} key={index}>
                <Image source={DummyImage} style={styles.image} />
            </View>
        )
    }

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar />
            <ScrollView style={{ flex: 1 }}>
                <View style={[styles.contentContainer, { paddingBottom: 30 }]}>
                    <View style={{ justifyContent: 'center', alignItems: 'center', paddingTop: 116 }}>
                        <SvgImageViewer LocalIcon={Successmark} height={80} width={80} />
                        <Text style={[commonStyles.Heading, genericStyles.Padding_b_20]}>Request sent</Text>
                        <Text style={styles.subHeaderStyle}>You have successfully submitted a {typeOfRequest.toLowerCase()} request for {orderDetails.storeName} against the Order ID: {orderDetails.orderId}</Text>
                        <Button
                            buttonText='Initiate New Request'
                            onPress={initiateNewRequest}
                            buttonStyle={{ marginHorizontal: 40 }} />
                        <Button
                            buttonText='Take Me Home'
                            onPress={navigateToHome}
                            buttonStyle={styles.buttonLayoutStyle}
                            textStyle={styles.buttonTextStyle} />
                    </View>
                </View>
                <View style={[{ flex: 1, ...styles.contentContainer }, { marginTop: 16, flexDirection: 'column', borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingBottom: 80 }]}>
                    <Text style={styles.title}>Request list</Text>

                    <View style={styles.rowHeaderLayout}>
                        <Text style={[styles.listHeader, { flex: 0.7, alignSelf: 'center' }]}>SKU Name</Text>
                        {/* {
                        typeOfRequest === 'Replacement' &&
                        <Text style={[styles.listHeader, {flex: 0.3}]}>Replacement Quantity (in Kg)</Text>
                    } */}
                    </View>
                    <View style={styles.rowLayout}>
                        <View style={{ flex: 0.85 }}>
                            <View style={{ flexDirection: 'column' }}>
                                <Text style={styles.listHeader}>{productDetails.productName}</Text>
                                <Text style={styles.listDesc}>{productDetails.variantName}</Text>
                            </View>
                        </View>
                        <View style={{ flex: 0.15 }}>
                            {
                                typeOfRequest === 'Replacement' &&
                                <Text style={[styles.listHeader, { alignSelf: 'flex-end' }]}>{requestData.quantity}</Text>
                            }
                        </View>
                    </View>
                    <View style={{ marginBottom: 150 }} />
                    {/* <Text style={[commonStyles.formSubHeader,{ marginTop: 20, marginBottom: 12}]}>Picture Uploaded:</Text> */}
                    {/* <FlatList
                    data={documentList}
                    horizontal={true}
                    showsHorizontalScrollIndicator={false}
                    renderItem={({ item, index }) => <Picture item={item} index={index} />}
                    keyExtractor={(item, index) => index.toString()}/> */}

                    {/* <SKUReplacementList requestList={requestList} orderID={orderDetails.orderId} allowDeletion={false} pictureLayout={true} /> */}
                </View>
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
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24
    },
    title: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: FontSize.headline3_2_size,
        color: Colors.text2,
        lineHeight: 22,
        paddingBottom: 16
    },
    statusWrapper: {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
        padding: 12,
        borderRadius: 12,
        backgroundColor: Colors.beige_200,
        marginVertical: 10
    },
    text1: {
        fontFamily: FontFamily.Manrope,
        fontSize: FontSize.body5_size,
        color: Colors.text3,
        lineHeight: 16.8
    },
    subHeaderStyle: { fontSize: 12, fontFamily: FontFamily.Manrope, textAlign: 'center', paddingBottom: 20 },
    buttonLayoutStyle: { backgroundColor: Colors.white100, marginVertical: 20, marginHorizontal: 40 },
    buttonTextStyle: { fontSize: 12, color: Colors.primaryFarmlinkGreen, fontFamily: FontFamily.ManropeBold, textAlign: 'center' },
    listHeader: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: FontSize.headline5_size,
        color: Colors.text2,
        lineHeight: 18,
    },
    listDesc: {
        fontFamily: FontFamily.Manrope,
        fontSize: FontSize.headline5_size,
        color: Colors.text2,
        lineHeight: 18,
    },
    rowHeaderLayout: {
        flexDirection: 'row',
        paddingVertical: 6,
        paddingHorizontal: 10,
        marginTop: 12,
        backgroundColor: Colors.primaryHappyBlue6
    },
    rowLayout: {
        flexDirection: 'row',
        paddingVertical: 8,
        paddingHorizontal: 10,
        borderColor: '596C78',
        borderBottomWidth: 0.5
    },
});

export default RequestReplacementSuccessFullScreenComponent
