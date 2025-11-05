import React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { Colors, FontFamily } from "../../config/constants"
import { commonStyles } from "../../config/styles"
import Button from '../sub_components/Button'

import Modal from 'react-native-modals'
import Cart from '../../assets/svg/greenCartIcon.svg'
import Location from '../../assets/svg/location.svg'
import Clock from '../../assets/svg/clock.svg'
import DeliveryIcon from '../../assets/svg/icon_delivery.svg'
import DeliverySuccessIcon from '../../assets/svg/delivery.svg'
import Edit from '../../assets/svg/edit.svg'
import Alert from '../../assets/svg/alert_20.svg'
import SamaaruReactNativeForm from '../InnoterraFormComponents/InnoterraReactNativeForm'

const ReplaceOrEditOrderCard = (props) => {

    const navigation = useNavigation()

    const {
        status,
        isEdit,
        showModel,
        setShowModel,
        Confirm,
        Cancel,
        uiConfiguration,
        setFormControls,
        formControls,
        readOnly,
        buttonLoading
    } = props

    return (
        <View style={{ paddingTop: 20 }}>
            {
                status === 'Delivered' ? (
                    <View>
                        <Text style={commonStyles.subHeadingBoldBlack}>Not happy with order?</Text>
                        <Text style={styles.sectionListText}>You can initiate replacement request</Text>

                        <Button
                            onPress={() => { navigation.navigate('ReplaceOrder') }}
                            buttonText='Raise Replacement Request'
                            buttonStyle={styles.requestReplacementButton}
                            textStyle={styles.buttonTextStyle}
                            LocalIcon={Cart}
                        />

                        {/* <Text style={styles.replacementtext}>Replacement prequest valid if...</Text>
                        <Text style={styles.replacementtext1}>1. Delivered order is wrong</Text>
                        <Text style={styles.replacementtext1}>2. There is quality issue with delivered order</Text>
                        <Text style={styles.replacementtext1}>3. You can’t Retun delived order</Text> */}
                    </View>

                ) : null
            }

            {
                status === 'Pending' ? (
                    <View>
                        <Text style={styles.invoiceNoteText}>Note: Invoice will be generated post delivery</Text>
                        <Text style={commonStyles.subHeadingBoldBlack}>Looking to modity this order?</Text>
                        <Text style={styles.sectionListText}>You can initiate edit order before it get’s approved</Text>

                        <Button
                            onPress={() => { navigation.navigate('EditOrder') }}
                            buttonText='Edit Order'
                            buttonStyle={styles.editButtonStyle}
                            textStyle={styles.buttonTextStyle}
                            LocalIcon={Edit}
                        />
                    </View>

                ) : null
            }

            {
                isEdit ? (
                    <View>
                        <Text style={commonStyles.subHeadingBoldBlack}>Looking to cancel this Order?</Text>
                        <Text style={styles.sectionListText}>Cancelling order will trash complete order and you have to initiate from start</Text>

                        <Button
                            onPress={() => setShowModel(true)}
                            buttonText='Cancel Order'
                            buttonStyle={styles.cancelButtonStyle}
                            textStyle={styles.buttonTextStyle}
                            LocalIcon={Edit}
                        />

                        <Modal
                            visible={showModel}
                            rounded={true}
                            modalStyle={{ width: 300, backgroundColor: Colors.white100, borderColor: Colors.formBorderColor, borderWidth: 1, borderRadius: 13, padding: 10 }}
                            containerStyle={{}}
                            hasOverlay={true}
                            modalTitle={<Text style={[styles.ModalText, { textAlign: 'center', fontWeight: 'bold', paddingTop: 8 }]}>Cancel Order</Text>}>
                            <View style={{ borderColor: Colors.formBorderColor }}>
                                <View style={{ padding: 16 }}>
                                    <Text style={[styles.ModalText, { textAlign: 'center' }]}>Are you sure about cancelling this order?</Text>
                                    <Text style={[styles.ModalText, { textAlign: 'center' }]}>It will discard your order forever.</Text>
                                </View>
                                <SamaaruReactNativeForm
                                    uiConfiguration={uiConfiguration}
                                    setFormControls={setFormControls}
                                    formControls={formControls}
                                    readOnly={readOnly} />
                                <View style={{ flexDirection: 'row' }}>
                                    <Button
                                        onPress={() => Cancel()}
                                        buttonText={'Cancel'}
                                        buttonStyle={[commonStyles.inActiveButtonLayout, { flex: 0.5 }]}
                                        textStyle={[commonStyles.buttonInactiveText]}
                                    />
                                    <Button
                                        onPress={() => Confirm()}
                                        buttonText={'Confirm'}
                                        buttonStyle={[commonStyles.activeButtonLayout, { flex: 0.5 }]}
                                        textStyle={[commonStyles.buttonActiveText]}
                                        loading={buttonLoading}
                                        disabled={buttonLoading}
                                    />
                                </View>
                            </View>
                        </Modal>
                        {/* <Text style={styles.replacementtext}>Order cancellation conditions</Text>
                        <Text style={styles.replacementtext1}>1. Delivered order is wrong</Text>
                        <Text style={styles.replacementtext1}>2. There is quality issue with delivered order</Text>
                        <Text style={styles.replacementtext1}>3. You can’t Retun delived order</Text> */}
                    </View>
                ) : null
            }

        </ View>
    )

}


const styles = StyleSheet.create({
    sectionTitle: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 16,
        lineHeight: 26,
        color: Colors.textPrimary,
        fontStyle: 'normal',
    },
    invoiceNoteText: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 14,
        lineHeight: 17,
        color: Colors.text3,
        fontStyle: 'normal',
        paddingLeft: 5,
        paddingTop: 16,
        paddingBottom: 40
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
    replacementtext: {
        fontFamily: FontFamily.Manrope,
        fontSize: 12,
        lineHeight: 17,
        color: Colors.text4,
        fontStyle: 'normal',
        paddingLeft: 5,
        paddingTop: 20
    },
    replacementtext1: {
        fontFamily: FontFamily.Manrope,
        fontSize: 12,
        lineHeight: 17,
        color: Colors.text4,
        fontStyle: 'normal',
        paddingLeft: 5,
        paddingTop: 10
    },
    requestReplacementButton: {
        height: 40,
        width: 280,
        backgroundColor: Colors.primaryHappyBlue6
    },
    cancelButtonStyle: {
        height: 40,
        width: 180,
        backgroundColor: Colors.primaryHappyBlue6
    },
    editButtonStyle: {
        height: 40,
        width: 160,
        backgroundColor: Colors.primaryHappyBlue6
    },
    buttonTextStyle: {
        color: Colors.primaryFarmlinkGreen,
        fontFamily: FontFamily.ManropeBold
    },
    ModalText: {
        fontSize: 14,
        color: Colors.primaryText,
        fontFamily: FontFamily.ManropeSemiBold,
        lineHeight: 20
    },
    modalbuttonTextStyle: {
        fontSize: 14,
        fontFamily: FontFamily.ManropeBold,
    }
});


export default ReplaceOrEditOrderCard