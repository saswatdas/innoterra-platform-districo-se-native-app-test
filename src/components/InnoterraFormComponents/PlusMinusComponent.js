import React, { useState, useRef, useEffect } from 'react'
import { StyleSheet, Text, View, Image, TouchableOpacity, TextInput } from 'react-native'
import { useNavigation } from "@react-navigation/native"
import { withTheme } from 'react-native-paper'

import Button from '../sub_components/Button'
import { Colors, FontFamily } from '../../config/constants'

import SvgImageViewer from "../sub_components/SvgImageViewer"
import Line from '../../assets/svg/line.svg'
import Plus from '../../assets/svg/plus.svg'



const PlusMinusComponent = (props) => {
    const {
        count,
        onPlusClick,
        onClickMinus,
        readOnly = false,
        disableAdd = false,
        textStyle,
        buttonStyle,
    } = props

    const button = StyleSheet.flatten([styles.buttonStyle, readOnly ? { ...buttonStyle, opacity: 0.5 } : buttonStyle])
    const text = StyleSheet.flatten([styles.textStyle, textStyle])


    return (
        <View style={{ flexDirection: 'row' }}>
            <Button
                onPress={onClickMinus}
                buttonStyle={button}
                LocalIcon={Line}
                disabled={readOnly || (count === 0 ? true : false)}
                width={15}
                height={15}
            />
            <View style={{ paddingLeft: 10, paddingRight: 10 }}>
                <Text style={text}>{count}</Text>
            </View>
            <Button
                onPress={onPlusClick}
                buttonStyle={button}
                LocalIcon={Plus}
                disabled={readOnly || disableAdd}
                width={15}
                height={15}
            />
        </View>

    )
}

const styles = StyleSheet.create({
    textStyle: {
        fontSize: 14,
        color: Colors.primaryFarmlinkGreen,        
        borderRadius: 10,
        borderColor: Colors.primaryFarmlinkGreen,
        borderWidth: 0.5,
        width: 35,
        height: 35,
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        padding:8
    },
    buttonStyle: {
        width: 35,
        height: 35,
        backgroundColor: Colors.primaryHappyBlue6,
        alignItems: 'center',
        borderRadius: 10,
    }

})

export default withTheme(PlusMinusComponent)