import React, { useState, useCallback } from 'react'
import { StyleSheet, Text, View, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native'
import { Colors, FontFamily } from "../../config/constants"
import Button from '../../components/sub_components/Button'
import LoadingIndicator from "../sub_components/LoadingIndicator"
import SamaaruReactNativeForm from "../InnoterraFormComponents/InnoterraReactNativeForm"
import SvgImageViewer from '../../components/sub_components/SvgImageViewer'
import Back from '../../assets/svg/back.svg'
import StatusBar from '../sub_components/Statusbar'

const ButtonText = 'Generate OTP'

const MobileNumber = (props) => {

    const {
        uiConfiguration,
        formControls,
        setFormControls,
        readOnly = false,
        onMobileSumbit,
        buttonLoading
    } = props


    return (
        <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <StatusBar />
            <View style={styles.header}>
                <View style={{ flexDirection: 'row', backgroundColor: 'white', width: 287, paddingRight: 20 }}>
                    <TouchableOpacity>
                        <SvgImageViewer LocalIcon={Back} height={28} width={28} />
                    </TouchableOpacity>
                    <Text style={styles.title}>Welcome to the healthy chain of fresh produces!</Text>
                </View>
                <View style={{ flex: 1, flexDirection: 'column', justifyContent: 'space-between', paddingTop: 32 }}>
                    <SamaaruReactNativeForm
                        uiConfiguration={uiConfiguration}
                        setFormControls={setFormControls}
                        formControls={formControls}
                        readOnly={readOnly}
                    />
                    <Button onPress={onMobileSumbit} buttonText={ButtonText} loading={buttonLoading} disabled={buttonLoading}  />
                </View>

            </View>
        </KeyboardAvoidingView>
    )
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white100,
        paddingTop: 40
    },
    header: { flex: 1, paddingLeft: 16, paddingTop: 20, paddingRight: 16, paddingBottom: 32 },
    title: {
        fontFamily: FontFamily.Manrope,
        fontSize: 20,
        lineHeight: 28,
        color: Colors.primaryText,
        paddingLeft: 10
    }
});


export default MobileNumber