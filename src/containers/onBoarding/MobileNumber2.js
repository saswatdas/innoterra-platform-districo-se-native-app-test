import React, { useState, useCallback } from 'react'
import { StyleSheet, Text, View, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native'
import { useNavigation, useFocusEffect, useIsFocused } from "@react-navigation/native"
import Ionicons from 'react-native-vector-icons/MaterialIcons'

import { Margin, Border, Colors, FontFamily, FontSize, Padding } from "../../config/constants"
import Button from '../../components/sub_components/Button'
import CustomTextInput from '../../components/InnoterraFormComponents/CustomTextInput'
import { handleFinalOnSubmit, ERROR_MESSAGES, COMMON_REGEXES, getUpdatedValuesOnly, validateFormControl2 } from "../../components/InnoterraFormComponents/InnoterraReactNativeFormHelper"

import MobileNumberScreenComponent from '../../components/onBoarding/MobileNumberScreenComponent'

import { useLazySendOtpQuery } from "../../api/login"
import { toastAndroid } from "../../utils/general"
import { mandatoryHeadersOption } from '../../utils/mandatoryHeaders'
import { errorHandler } from '../../utils/errorHandling'

const ButtonText = 'Generate OTP'

const MobileNumber = (props) => {

    const navigation = useNavigation()
    const isFocused = useIsFocused()

    const [sendOtpForLogin] = useLazySendOtpQuery()

    const [buttonLoading, setButtonLoading] = useState(false)



    const uiArrangements = ['phoneNumber']

    const uiConfiguration = { // onsubmit functions should come ver here to be handled withing config
        uiControls: {
            phoneNumber: {
                label: "Your Phone Number",
                name: "phoneNumber",
                showTeleCode: true,
                type: "text-input",
                keyboardType: "phone-pad",
                isRequired: true,
                isValidationRequired: true,
                autoFocus: true,
                errorMessage: ERROR_MESSAGES.VALID_MOBILE_NUMBER_MANDATORY,
                validationRules: {
                    regex_test: [
                        COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX,
                        COMMON_REGEXES.MOBILE_NUMBER_REGEX,
                    ],
                },
            }
        },
        uiArrangements: uiArrangements,
        onSubmit: async (fieldLabel, value, higherLevelFieldLabel = null) => {
            handleFinalOnSubmit(fieldLabel, value, formControls, uiConfiguration, setFormControls, submitFormData, higherLevelFieldLabel)
        }
    }

    const rawFormControls = {
        phoneNumber: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false
        }
    }



    const [formControls, setFormControls] = useState({ ...rawFormControls })

    useFocusEffect(
        useCallback(() => {
            setFormControls({ ...rawFormControls })
        }, [isFocused])
    )

    const submitFormData = async (formData) => {
        return { return_code: 1 }
    }

    const onMobileSumbit = async () => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            headerOptions.skipauthcheck = true
            const isValid = validateFormControl2(uiConfiguration, formControls, setFormControls)
            console.log("isValid", isValid)
            if (isValid === false) {
                return
            }
            setButtonLoading(true)
            const formData = getUpdatedValuesOnly(formControls, uiConfiguration)
            formData.headerOptions = headerOptions
            const response = await sendOtpForLogin(formData).unwrap()
            console.log('response', response)
            if (response.status === 'Success') {
                if (response.message) {
                    toastAndroid(response.message)
                    navigation.navigate('OtpInputScreen', { mobileNo: formData.phoneNumber })
                } else {
                    errorHandler(response)
                }
            }
            if (response.status === 'Failed') {
                errorHandler(response)
            }
            setButtonLoading(false)
        } catch (error) {
            setButtonLoading(false)
            errorHandler(error)
            console.log('error', JSON.stringify(error))
        }
    }
    return (
        <>
            <MobileNumberScreenComponent
                uiConfiguration={uiConfiguration}
                formControls={formControls}
                setFormControls={setFormControls}
                onMobileSumbit={onMobileSumbit}
                buttonLoading={buttonLoading}
            />
        </>
    )
}


export default MobileNumber