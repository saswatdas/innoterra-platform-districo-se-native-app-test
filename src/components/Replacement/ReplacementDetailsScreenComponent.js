import React, { useState, useRef } from 'react'
import { StyleSheet, Text, View, SafeAreaView, FlatList, Image } from 'react-native'
import StatusBar from '../sub_components/Statusbar';
import Header from '../../containers/Header'
import { Colors, FontFamily, FontSize, Padding } from "../../config/constants";
import OrderStatusCard from '../card_components/OrderStatusCard';
import { commonStyles } from '../../config/styles';
import DummyImage from '../../assets/images/ic_collection_img_3x_f.png'
import { ScrollView } from 'react-native-gesture-handler';
import Button from '../sub_components/Button'
import Modal from 'react-native-modals'
import LoadingIndicator from '../sub_components/LoadingIndicator';


const ReplacementDetailsScreenComponent = (props) => {

    const { orderDetails, showModel, modalOption, cancelRequest, documentList, loading } = props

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
            <Header isNotDefault={true} header={orderDetails.requestType + " Request"} subHeader={orderDetails.storeName} />
            <View style={[styles.contentContainer]}>
                {
                    loading ? <LoadingIndicator /> :
                        <>
                            <Text style={commonStyles.Heading}>Request Details</Text>
                            <View style={{ marginTop: 20 }}>
                                <OrderStatusCard orderDetails={orderDetails} />
                            </View>
                            <ScrollView showsVerticalScrollIndicator={false}>
                                <Text style={[styles.subTitle, { marginBottom: 20 }]}>{orderDetails.requestType} Request</Text>
                                <View style={styles.rowFlexStyle}>
                                    <View style={[styles.centerFlex, { paddingVertical: 5 }]}>
                                        <Text style={[styles.tableHeader, { paddingLeft: 12 }]}>SKU Name</Text>
                                    </View>
                                    {
                                        orderDetails.requestType === 'Replacement' &&
                                        <View style={styles.tranformFlexStyle}>
                                            <View style={{ marginTop: 8 }}>
                                                <Text style={styles.columnHeader}>Delivery</Text>
                                            </View>
                                            <View style={{ marginVertical: 16 }}>
                                                <Text style={styles.columnHeader}>Replacement</Text>
                                            </View>
                                            <View>
                                                <Text style={styles.columnHeader}>Approved</Text>
                                            </View>
                                        </View>
                                    }
                                </View>
                                {
                                    orderDetails.requestType === 'Replacement' &&
                                    <View style={styles.tablebody}>
                                        <View style={{ flex: 0.75 }}></View>
                                        <Text style={[styles.weightText, { flex: 0.25 }]}>All in kg</Text>
                                    </View>
                                }

                                {/* {
                        requestDetails.map((item, index) => {
                            return ( */}
                                <View style={styles.rowLayoutStyle}>
                                    <View style={{ flex: 0.7 }}>
                                        <Text style={styles.productNameStyle}>{orderDetails.productName}</Text>
                                        <Text style={styles.productDescStyle}>Variant: {orderDetails.variant}</Text>
                                        {
                                            orderDetails.orderedQuantity ? <Text style={styles.productDescStyle}>Quantity: {orderDetails.orderedQuantity}</Text> : null
                                        }

                                    </View>
                                    {
                                        orderDetails.requestType === 'Replacement' &&
                                        <>
                                            <View style={styles.detailViewStyle}>
                                                <Text style={styles.quantityStyle}>{orderDetails.delivery}</Text>
                                            </View>
                                            <View style={styles.detailViewStyle}>
                                                <Text style={styles.quantityStyle}>{orderDetails.replacement}</Text>
                                            </View>
                                            <View style={styles.detailViewStyle}>
                                                <Text style={styles.quantityStyle}>{orderDetails.approved}</Text>
                                            </View>
                                        </>

                                    }
                                </View>
                                {/* )
                        })
                    } */}
                                {/* <View style={{paddingBottom: 20, borderBottomWidth: 0.3, borderColor: '#596C78'}}>
                        <Text style={[commonStyles.formSubHeader,{ marginTop: 20, marginBottom: 12}]}>Pictures Uploaded:</Text>
                        <FlatList
                        data={documentList}
                        horizontal={true}
                        showsHorizontalScrollIndicator={false}
                        renderItem={({ item, index }) => <Picture item={item} index={index} />}
                        keyExtractor={(item, index) => index.toString()}/>
                    </View> */}
                                {/* <View>
                        <Text style={[commonStyles.formSubHeader, {paddingVertical: 8}]}>Cancel Request</Text>
                        <Text style={commonStyles.listTotalLengthTextStyle}>Looking to cancel this {orderDetails.requestType.toLowerCase()} request?</Text>
                        <Text style={commonStyles.listTotalLengthTextStyle}>Please note this action cannot be recovered.</Text>
                        <View style={{flexDirection: 'row', paddingVertical: 10, alignSelf:'flex-end'}}>
                            <Button
                            onPress={()=>modalOption()}
                            buttonText={'Cancel Request'}
                            buttonStyle={commonStyles.activeButtonLayout}
                            textStyle={commonStyles.buttonActiveText}/>
                        </View>
                    </View>
                    <Modal
                    visible={showModel}
                    rounded={true}
                    modalStyle={{ width: 300, backgroundColor: Colors.white100, borderColor: Colors.formBorderColor, borderWidth: 1, borderRadius: 13, padding: 10 }}
                    containerStyle={{}}
                    hasOverlay={true}
                    modalTitle={<Text style={[styles.ModalText, { textAlign: 'center', paddingTop: 8, fontWeight:'bold' }]}>*Cancel {orderDetails.requestType} Request*</Text>}>
                        <View style={{borderColor: Colors.formBorderColor }}>
                            <View style={{padding: 16}}>
                                <Text style={styles.ModalText}>Are you sure you want to cancel this {orderDetails.requestType.toLowerCase()} request?</Text>
                                <Text style={[styles.ModalText, {paddingTop: 12}]}>Please note, this action cannot be recovered. You need to raise a new {orderDetails.requestType.toLowerCase()} request.</Text>
                            </View>
                            <View style={{flexDirection:'row'}}>
                                <Button
                                    onPress={()=>cancelRequest()}
                                    buttonText={'Yes'}
                                    buttonStyle={[commonStyles.activeButtonLayout, {flex: 0.5}]}
                                    textStyle={[commonStyles.buttonActiveText, styles.modalbuttonTextStyle]}
                                />
                                <Button
                                    onPress={()=>modalOption()}
                                    buttonText={'No'}
                                    buttonStyle={[commonStyles.inActiveButtonLayout, {flex: 0.5}]}
                                    textStyle={[commonStyles.buttonInactiveText, styles.modalbuttonTextStyle]}
                                />
                            </View>
                        </View>
                    </Modal> */}
                            </ScrollView>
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
        paddingRight: 16
    },
    subTitle: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: FontSize.headline3_2_size,
        lineHeight: 22.4,
        color: Colors.text2,
        fontStyle: 'normal'
    },
    tableHeader: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: FontSize.headline5_size,
        color: Colors.text2,
        lineHeight: 18
    },
    columnHeader: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: FontSize.body7_size,
        color: Colors.text2,
        lineHeight: 15
    },
    weightText: {
        fontFamily: FontFamily.Manrope,
        fontSize: FontSize.body7_size,
        color: Colors.text3,
        lineHeight: 14
    },
    quantityStyle: {
        fontFamily: FontFamily.ManropeBold,
        fontSize: FontSize.body7_size,
        color: Colors.text2,
        lineHeight: 15
    },
    productNameStyle: {
        fontFamily: FontFamily.ManropeBold,
        fontSize: FontSize.headline5_size,
        color: Colors.text2,
        lineHeight: 18
    },
    productDescStyle: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: FontSize.body5_size,
        color: Colors.text3,
        lineHeight: 16.8
    },
    rowFlexStyle: { flexDirection: 'row', backgroundColor: Colors.primaryHappyBlue6 },
    centerFlex: { flex: 0.7, justifyContent: 'center' },
    tranformFlexStyle: { flex: 0.3, transform: [{ rotate: '270deg' }], margin: 10, borderTopWidth: 0.3, borderColor: '#596C78' },
    tablebody: { flexDirection: 'row', padding: 5, borderBottomWidth: 0.3, borderColor: '#596C78' },
    rowLayoutStyle: { flexDirection: 'row', paddingVertical: 8, paddingLeft: 8, borderBottomWidth: 0.3, borderColor: '#596C78' },
    detailViewStyle: { flex: 0.1, alignItems: 'center', justifyContent: 'center' },
    ModalText: {
        fontSize: 14,
        color: Colors.primaryText,
        fontFamily: FontFamily.ManropeSemiBold,
        lineHeight: 20,
        textAlign: 'center'
    },
    modalbuttonTextStyle: {
        fontSize: 14,
        fontFamily: FontFamily.ManropeBold,
    }

});

export default ReplacementDetailsScreenComponent