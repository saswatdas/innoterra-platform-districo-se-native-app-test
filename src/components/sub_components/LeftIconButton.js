import React from 'react'
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'

import SvgImageViewer from './SvgImageViewer'
import { Colors, FontFamily } from '../../config/constants'



const Button = (props) => {

    const {
        onPress,
        buttonText,
        buttonStyle,
        textStyle,
        disabled = false,
        LocalIcon,
        width = 20,
        height = 20,
        flexStart
    } = props

    const button = StyleSheet.flatten([styles.button, flexStart ? { ...buttonStyle, justifyContent: 'flex-start' } : buttonStyle])
    const text = StyleSheet.flatten([styles.customButtonText, LocalIcon ? { ...textStyle } : textStyle])

    return (

        <TouchableOpacity style={button} onPress={onPress} disabled={disabled}>
            {
                buttonText ? <Text style={text}>{buttonText}</Text> : null
            }
            {
                LocalIcon ? (
                        <View style={{paddingVertical:5}}>
                            <SvgImageViewer
                                LocalIcon={LocalIcon}
                                height={height}
                                width={width} 
                            />
                        </View>

                ) : null
            }
        </TouchableOpacity>


    )
}

export default Button

const styles = StyleSheet.create({
    button: {
        display: 'flex',
        alignItems: 'center',
        borderRadius: 20,
        justifyContent: 'center',
        backgroundColor: Colors.primaryFarmlinkGreen,
        flexDirection: 'row',
        padding:5,
        alignContent:'center'
    },
    customButtonText: {
        fontSize: 14,
        textAlign: 'center',
        position: 'relative',
        fontFamily: FontFamily.ManropeBold,
        color: Colors.white100,
        padding:5,
        width:"95%"
    }
})