import React, { useCallback } from 'react'
import { StyleSheet, Text, View, Image, TouchableOpacity, SafeAreaView } from 'react-native'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import { useNavigation, useFocusEffect, useIsFocused } from "@react-navigation/native"
import { useDispatch, useSelector } from 'react-redux'
import StatusBar from '../../components/sub_components/Statusbar'
import { Colors, FontFamily } from "../../config/constants";
import Button from '../../components/sub_components/Button'
import CustomTextInput from '../../components/InnoterraFormComponents/CustomTextInput'

import SvgImageViewer from '../../components/sub_components/SvgImageViewer'
import Back from '../../assets/svg/backGreen.svg'
import { setOnBoardingCompete } from '../../store/slices/userDetailsSlice'


const MobileNumber = (props) => {
    const navigation = useNavigation()
    const dispatch = useDispatch()
    const isFocused = useIsFocused()

    useFocusEffect(
        useCallback(() => {
            dispatch(setOnBoardingCompete(true))
        }, [isFocused])
    )

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar />
            <View style={styles.header}>
                <Image source={require('../../assets/images/farmlinkLogo.png')} />
            </View>
            <View style={styles.footer}>
                <View style={styles.textWrapper}>
                    <View style={{ paddingRight: 20 }}>
                        <TouchableOpacity>
                            <SvgImageViewer LocalIcon={Back} height={28} width={28} />
                        </TouchableOpacity>
                    </View>
                    <Text style={styles.text}>Welcome to the healthy chain of fresh produces!</Text>
                </View>

                <View style={styles.inputTextButtonWrapper}>
                    <TouchableOpacity onPress={() => navigation.navigate('MobileNumber2')} >
                    <CustomTextInput
                        isInput={false}
                        showTeleCode={true}
                        onPressInput={() => navigation.navigate('MobileNumber2')}
                        description='We will send you an OTP on this number'
                    />
                    </TouchableOpacity>

                </View>
                <Button
                    buttonText='Generate OTP'
                    buttonStyle={{ opacity: 0.6 }}
                    disabled={true}
                />

            </View>
        </SafeAreaView>
    )

}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.primaryText
    },
    header: {
        flex: 2,
        alignItems: 'center',
        justifyContent: 'center',
        paddingBottom: 60
    },
    footer: {
        flex: 2, backgroundColor: 'white', borderTopRightRadius: 24, borderTopLeftRadius: 24, paddingBottom: 24, paddingTop: 24, paddingLeft: 16, paddingRight: 16
    },
    image: {
        position: 'absolute',
        top: 35,
        left: 25,
        height: 320,
        width: 320
    },
    text: {
        fontFamily: FontFamily.Manrope,
        fontSize: 20,
        lineHeight: 28,
        color: Colors.primaryText,
        fontStyle: 'normal'
    },
    inputTextButtonWrapper: { flex: 1, flexDirection: 'column', paddingTop: 32 },
    textWrapper: {
        display: 'flex', flexDirection: 'row', height: 56, width: 287, paddingRight: 10
    }
})


export default MobileNumber
