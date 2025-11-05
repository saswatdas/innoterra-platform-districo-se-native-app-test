import React from 'react'
import { StyleSheet, Text, View, SafeAreaView, ScrollView, FlatList, Image } from 'react-native'

import { genericStyles, commonStyles } from "../../config/styles"
import { Colors, FontFamily, FontSize } from "../../config/constants";
import SvgImageViewer from '../sub_components/SvgImageViewer'
import Button from '../sub_components/Button';
import Successmark from '../../assets/svg/success_mark.svg'
import PendingIcon from '../../assets/svg/greenCartIcon.svg'
import DummyImage from '../../assets/images/ic_collection_img_3x_f.png'
import SamaaruReactNativeForm from '../InnoterraFormComponents/InnoterraReactNativeForm';
import StatusBar from '../sub_components/Statusbar'

const MarkdownSuccessfulScreenComponent = (props) => {

    const {orderDetails, skuDetails, remark, documentList, initiateNewRequest, navigateToHome, uiConfiguration, setFormControls, formControls, readOnly} = props

    const Picture = ({item, index}) => {
        return (
            <View style={styles.pictureStyle} key={index}>
                <Image source={DummyImage} style={styles.image}/>
            </View>
        )
    }

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar />
            <ScrollView>
            <View style={styles.contentContainer}>
                <View style={{ justifyContent: 'center', alignItems: 'center', paddingTop: 116}}>
                    <SvgImageViewer LocalIcon={Successmark} height={80} width={80} />
                    <Text style={[commonStyles.Heading, genericStyles.Padding_b_20]}>Markdown Added</Text>
                    <Text style={styles.subHeaderStyle}>You have successfully added markdown for {orderDetails.storeName} against Order ID: {orderDetails.orderId}</Text>
                    <Button 
                        buttonText='Add New Markdown' 
                        onPress={initiateNewRequest}
                        buttonStyle={{marginHorizontal: 40}}/>
                    <Button
                        buttonText='Take Me Home'
                        onPress={navigateToHome}
                        buttonStyle={styles.buttonLayoutStyle}
                        textStyle={styles.buttonTextStyle}/>
                </View>
            </View>
            <View style={[styles.contentContainer, { marginTop: 16, flexDirection:'column', borderTopLeftRadius: 24, borderTopRightRadius: 24}]}>
                <Text style={styles.title}>Markdown Request</Text>
                <View style={styles.rowHeaderLayout}>
                    <Text style={[styles.listHeader]}>SKU Name</Text>
                    <Text style={[styles.listHeader]}>Markdown Value</Text>
                </View>
                <View style={styles.rowLayout}>
                    <View style={{flex: 0.85}}>
                        <View style={{flexDirection:'column'}}>
                            <Text style={styles.listHeader}>{skuDetails.productName}</Text>
                            <Text style={styles.listDesc}>{skuDetails.variantName}</Text>
                        </View>
                    </View>
                    <View style={{flex: 0.15}}>
                        <Text style={[styles.listHeader, {alignSelf: 'flex-end'}]}>{"\u20B9 "+skuDetails.productTotalPrice}</Text>
                    </View>
                </View>
                <Text style={[commonStyles.formSubHeader, {paddingVertical: 12}]}>Remark</Text>
                <SamaaruReactNativeForm
                uiConfiguration={uiConfiguration}
                setFormControls={setFormControls}
                formControls={formControls}
                readOnly={readOnly}/>
                {/* <Text style={[commonStyles.formSubHeader,{ marginTop: 20, marginBottom: 12}]}>Picture Uploaded</Text>
                <FlatList
                    data={documentList}
                    horizontal={true}
                    showsHorizontalScrollIndicator={false}
                    renderItem={({ item, index }) => <Picture item={item} index={index} />}
                    keyExtractor={(item, index) => index.toString()}/> */}
            </View>

                {/* <SKUReplacementList requestList={requestList} orderID={orderDetails.orderId} allowDeletion={false} pictureLayout={true}/> */}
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
    buttonTextStyle: { fontSize: 12, color: Colors.primaryFarmlinkGreen, fontFamily: FontFamily.ManropeBold, textAlign: 'center'},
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
        paddingVertical: 10, 
        paddingHorizontal: 10, 
        marginTop: 12, 
        justifyContent:'space-between',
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

export default MarkdownSuccessfulScreenComponent
