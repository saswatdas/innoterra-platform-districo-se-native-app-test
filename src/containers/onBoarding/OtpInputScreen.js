import React, { useRef, useState, useEffect, useCallback } from 'react'
import { StyleSheet, Text, View, KeyboardAvoidingView, Platform, TextInput, Dimensions } from 'react-native'
// import RNOtpVerify from 'react-native-otp-verify'
import { useNavigation, useFocusEffect, useIsFocused } from "@react-navigation/native"
import { Colors, FontFamily } from "../../config/constants"
import { Button } from 'react-native-paper'
// import KeepAwake from 'react-native-keep-awake'
import { useDispatch, useSelector } from 'react-redux'
import StatusBar from '../../components/sub_components/Statusbar'
import SubmitButton from '../../components/sub_components/Button'
import BackIconButton from '../../components/sub_components/BackIconButton'
import OTPInputView from '@twotalltotems/react-native-otp-input'
import Feather from 'react-native-vector-icons/Feather'

import { useLazySendOtpQuery, useLazyVerifyOtpQuery } from "../../api/login"
import { toastAndroid } from "../../utils/general"
import { addUserToStore } from '../../store/slices/userDetailsSlice'
import { mandatoryHeadersOption } from '../../utils/mandatoryHeaders'
import { errorHandler } from '../../utils/errorHandling'
import { navigateToHome } from '../../utils/service'
const ButtonText = 'Verify OTP'

const { width, height } = Dimensions.get('window')
let resendTimer = ''

const MobileNumber = (props) => {

    const navigation = useNavigation()
    //const isFocused = useIsFocused()
    const [sendOtpForLogin] = useLazySendOtpQuery()
    const [verifyOtpForLogin] = useLazyVerifyOtpQuery()
    const dispatch = useDispatch()



    const [otpAutoSubmit, setOtpAutoSubmit] = useState(false)
    const [otpValue, setOtpValue] = useState('')
    const [isInvalid, setIsInvalid] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [resendLoading, setResendLoading] = useState(false)
    const [errorMessage, setErrorMessage] = useState('')
    const [timer, setTimer] = useState(15)
    const otpInputRef = useRef()
    const mobileNo = props.route?.params?.mobileNo
    const otpLength = 4


    // useEffect(() => {
    //     KeepAwake.activate()
    //     return () => {
    //         KeepAwake.deactivate()
    //     }
    // }, [])

    useFocusEffect(
        useCallback(() => {
            setErrorMessage('')
            setResendLoading(false)
        }, [])
    )


    const resendCodeFunc = useCallback(async () => {
        resendTimer = setInterval(() => {
            if (timer > 0) {
                setTimer(timer - 1)
            }
        }, 1000)
    }, [timer])


    useEffect(() => {
        resendCodeFunc()
        return () => {
            clearInterval(resendTimer)
        }
    }, [resendCodeFunc])


    useEffect(() => {
        const otpRegex = /\d{4}$/
        const isOtpValid = otpRegex.test(otpValue)
        if (isOtpValid) {
            setIsInvalid(false)
        }

        if (isOtpValid && otpAutoSubmit) {
            submitOTP()
        }
    }, [otpValue])


    // useEffect(() => {
    //     RNOtpVerify.getOtp()
    //         .then(() => {
    //             RNOtpVerify.addListener(message => {
    //                 try {
    //                     if (message && message !== 'Timeout Error') {
    //                         const testOtp = /(\d{4})/g.exec(message)
    //                         const otp = testOtp && testOtp[1]
    //                         if (otp?.length === otpLength) {
    //                             setOtpAutoSubmit(true)
    //                             setOtpValue(otp)
    //                         }
    //                     } else {
    //                         console.info(
    //                             'OTPVerification: RNOtpVerify.getOtp - message=>',
    //                             message,
    //                         )
    //                     }
    //                 } catch (error) {
    //                     console.info('OTPVerification: RNOtpVerify.getOtp error=>', error)
    //                 }
    //             })
    //         })
    //         .catch(error => {
    //             console.error('getOtp', error)
    //         })

    //     return () => {
    //         RNOtpVerify.removeListener()
    //     }
    // }, [])

    // useEffect(() => {
    //     if (otpInputRef.current) {
    //         otpInputRef.current.focusField(0)
    //     }
    // }, [otpInputRef.current])

    // useEffect(() => {
    //     if (otpInputRef?.current && otpValue.length === otpLength) {
    //         otpInputRef.current.focusField(3)
    //     }
    // }, [otpInputRef, otpValue])



    const confirmCode = async () => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            headerOptions.skipauthcheck = true
            setIsLoading(true)
            console.log('otpValue ------------->', otpValue)
            const response = await verifyOtpForLogin({ phoneNumber: mobileNo, otp: Number(otpValue), headerOptions: headerOptions }).unwrap()
            console.log('response', response)

            if (response.status === 'Failed') {
                toastAndroid(response.errorMessage)
                setErrorMessage(response.errorMessage)
            }

            if (response.status === 'Success') {

                if (response.role === 'Sales Team') {
                    dispatch(addUserToStore({ ...response }))
                    navigateToHome()
                } else if (response.role === 'Sales Manager') {
                    dispatch(addUserToStore({ ...response }))
                    navigation.navigate('SalesExecutiveASMScreen')
                } else {
                    toastAndroid("Please contact admin to assign sales role")
                }
            }

            setOtpAutoSubmit(false)
            setIsLoading(false)
            setIsInvalid(false)

        } catch (error) {
            console.log('response', JSON.stringify(error))
            setIsLoading(false)
            setOtpAutoSubmit(false)
            setIsInvalid(true)
            setOtpValue('')
            errorHandler(error)
        }
    }



    const submitOTP = async () => {
        setIsInvalid(false)
        const otpRegex = /\d{4}$/
        if (!otpRegex.test(otpValue)) {
            setIsInvalid(true)
            setErrorMessage('Invalid OTP')
            return
        }
        confirmCode()
    }

    const onResendPress = async () => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            headerOptions.skipauthcheck = true
            setResendLoading(true)
            const payload = {
                phoneNumber: mobileNo,
                headerOptions
            }
            const response = await sendOtpForLogin(payload).unwrap()
            console.log('response', response)
            if (response.status === 'Success') {
                if (response.message) {
                    toastAndroid(response.message)
                    setTimer(15)
                    resendCodeFunc()
                    setResendLoading(false)
                } else {
                    toastAndroid(response.errorMessage)
                }
            }
            if (response.status === 'Failed') {
                console.log('response', response, response.errorMessage)
                toastAndroid(response.errorMessage)
            }
        } catch (error) {
            setResendLoading(false)
            setIsInvalid(true)
            errorHandler(error)
        }
    }

    const onPressBackButton = () => {
        navigation.goBack()
    }

    return (
        <KeyboardAvoidingView style={[styles.container]} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <StatusBar />
            <View style={styles.header}>

                <View style={{ flexDirection: 'row', backgroundColor: 'white', width: 287, paddingRight: 20 }}>
                    <BackIconButton onPress={onPressBackButton} />
                    <Text style={styles.title}>Welcome to the healthy chain of fresh produces!</Text>
                </View>

                <View style={styles.contentContainer}>
                    <View>
                        <View style={[styles.otpContainer, isInvalid && styles.inputErrorStyle]}>
                            <OTPInputView
                                editable={!(isLoading)}
                                autoFocusOnLoad={true}
                                ref={otpInputRef}
                                selectionColor={Colors.primaryFarmlinkGreen}
                                style={styles.inputStyle}
                                pinCount={otpLength}
                                codeInputFieldStyle={styles.underlineStyleBase}
                                codeInputHighlightStyle={styles.underlineStyleHighLighted}
                                onCodeChanged={code => {
                                    setOtpValue(code)
                                }}
                                code={otpValue}
                            />
                        </View>
                        {
                            isInvalid ? (
                                <View style={styles.errorContainer}>
                                    <Feather
                                        name="alert-triangle"
                                        color={Colors.errorRed}
                                        size={16}
                                        style={styles.alertIcon}
                                    />
                                    <Text style={styles.alertMessage}>{errorMessage}</Text>
                                </View>
                            ) : null
                        }
                        <View style={styles.resendContainer}>
                            {
                                timer > 0 ? (
                                    <Text style={styles.resendInText}>
                                        {'Resend otp in {time} seconds'.replace(
                                            '{time}',
                                            timer > 9 ? timer : `0${timer}`,
                                        )}
                                    </Text>
                                ) : (
                                    <Button
                                        disabled={resendLoading}
                                        loading={resendLoading}
                                        onPress={async () => onResendPress()}
                                        style={styles.resendButton}
                                        contentStyle={styles.resendButtonStyle}
                                        labelStyle={styles.resendButtonLabel}>
                                        Resend OTP
                                    </Button>
                                )
                            }
                        </View>
                    </View>
                    {
                        !isInvalid && otpValue.length === otpLength ? (
                            <SubmitButton onPress={() => submitOTP()} buttonText={ButtonText} loading={isLoading} disabled={isLoading} />
                        ) : (
                            <SubmitButton
                                buttonText='Generate OTP'
                                buttonStyle={[{ opacity: 0.6 }]}
                                disabled={true}
                            />
                        )
                    }
                </View>
            </View>
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
    container: {
        paddingTop: 40,
        position: 'absolute',
        width,
        height: '100%',
        backgroundColor: Colors.white100,
    },
    header: { flex: 1, paddingLeft: 16, paddingTop: 20, paddingRight: 16, paddingBottom: 32 },
    otpContainer: {
        width: '100%',
        backgroundColor: Colors.white100,
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 32
    },
    contentContainer: {
        height: '100%',
        paddingVertical: height * 0.04,
        justifyContent: 'space-between',
        zIndex: 2,
    },
    topSpace: {
        marginBottom: height * 0.03,
        marginTop: height * 0.08,
    },
    title: {
        fontFamily: FontFamily.Manrope,
        fontSize: 20,
        lineHeight: 28,
        color: Colors.primaryText,
        fontStyle: 'normal',
        paddingLeft: 10
    },
    underlineStyleBase: {
        borderBottomWidth: 2,
        borderBottomColor: Colors.primaryFarmlinkGreen,
        fontSize: 24,
        color: Colors.primaryFarmlinkGreen,
        width: 36,
        padding: 0,
        borderRadius: 10,
        borderWidth: 0.5,
    },
    underlineStyleHighLighted: {
        borderRadius: 10,
        borderColor: Colors.primaryFarmlinkGreen,
        borderWidth: 0.5,
    },
    inputStyle: { height: 60, width: width * 0.65 },
    errorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    alertIcon: {
        marginRight: 8,
        marginTop: 10,
    },
    resendButtonStyle: {
        padding: 0,
        paddingHorizontal: 31,
        backgroundColor: Colors.white100,
    },
    resendButtonLabel: {
        color: Colors.primaryFarmlinkGreen,
        fontSize: 16,
        lineHeight: 26,
        letterSpacing: 0.46,
        fontFamily: FontFamily.Manrope,
    },
    alertMessage: {
        fontSize: 14,
        lineHeight: 12,
        letterSpacing: 0.15,
        color: Colors.errorRed,
        paddingTop: 12,
    },
    resendContainer: {
        marginTop: height * 0.05,
        alignItems: 'center',
    },
    resendInText: {
        fontSize: 16,
        fontWeight: '500',
        lineHeight: 26,
        letterSpacing: 0.46,
        textTransform: 'uppercase',
        fontFamily: FontFamily.Manrope,
    },
    h42: {
        height: 42,
    },
    inputErrorStyle: {
        color: Colors.errorRed,
        borderWidth: 1,
        borderColor: Colors.errorRed,
        shadowColor: Colors.errorRed,
        elevation: 5,
    },
    resendButton: {
        borderRadius: 50,
        alignItems: 'center',
        justifyContent: 'center',
    },
})


export default MobileNumber