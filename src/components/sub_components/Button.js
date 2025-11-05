import React from 'react'
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'

import SvgImageViewer from './SvgImageViewer'
import { Colors, FontFamily } from '../../config/constants'
import LoadingIndicator from '../sub_components/LoadingIndicator'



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
    flexStart,
    loading = false
  } = props

  const button = StyleSheet.flatten([styles.button, flexStart ? { ...buttonStyle, justifyContent: 'flex-start', paddingLeft: 10 } : buttonStyle])
  const text = StyleSheet.flatten([styles.customButtonText, LocalIcon ? { ...textStyle, paddingLeft: 10 } : textStyle])

  return (

    <TouchableOpacity style={button} onPress={onPress} disabled={disabled}>
      {
        LocalIcon ? (
          <SvgImageViewer
            LocalIcon={LocalIcon}
            height={width}
            width={height} />
        ) : null
      }
      {
        loading ? <LoadingIndicator size='large' buttonLoading /> : buttonText ? <Text style={text}>{buttonText}</Text> : null
      }
    </TouchableOpacity>
  )
}

export default Button

const styles = StyleSheet.create({
  button: {
    display: 'flex',
    alignItems: 'center',
    alignSelf: 'stretch',
    height: 48,
    borderRadius: 20,
    justifyContent: 'center',
    backgroundColor: Colors.primaryFarmlinkGreen,
    flexDirection: 'row'
  },
  customButtonText: {
    fontSize: 14,
    //letterSpacing: 1,
    textAlign: 'center',
    position: 'relative',
    fontFamily: FontFamily.ManropeBold,
    color: Colors.white100
  }
})