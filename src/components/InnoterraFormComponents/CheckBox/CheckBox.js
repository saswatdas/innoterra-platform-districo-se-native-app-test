import React, { useState, useEffect, useCallback } from 'react'
import { View, StyleSheet, Text, TextInput, TouchableOpacity } from 'react-native'
import { withTheme } from 'react-native-paper'
import { theme } from '../../../utils/general'

const NewCheckBox = (props) => {
  const {
    error,
    errorStyle,
    label,
    value,
    disabled,
    onValueChange,
    theme,
    labelStyle,
    checkBoxStyle,
    checkedTextStyle
  } = props

  console.log('databaseValue 1',disabled)

  const [checked, setChecked] = useState(false)

  const finalCheckBoxStyle = StyleSheet.flatten([dynamicStyles.checkBoxStyle(theme, disabled), checkBoxStyle])
  const finalCheckedTextLabelStyle = StyleSheet.flatten([dynamicStyles.checkedTextStyle(theme, disabled), checkedTextStyle])
  const finalLabelStyle = StyleSheet.flatten([dynamicStyles.labelStyle(checked, theme, disabled), labelStyle])
  const finalErrorStyle = StyleSheet.flatten([{ fontSize: 18, color: 'red' }, errorStyle])


  const handlePress = () => {
    setChecked(prev => !prev)
    onValueChange(!checked)
  }


  return (
    <View style={{ marginBottom: 20 }}>
      <View style={{ flexDirection: 'row', paddingRight: 28, justifyContent: 'flex-start', alignItems: 'center' }}>
        <TouchableOpacity
          style={finalCheckBoxStyle}
          onPress={() => disabled ? '' : handlePress()}
        >
          <View>
            <Text style={finalCheckedTextLabelStyle}>{value ? '✔' : ''}</Text>
          </View>
        </TouchableOpacity>

        <Text style={finalLabelStyle}>{label}</Text>
      </View>
      {!!error && <Text style={finalErrorStyle}>{error}</Text>}
    </View>
  )
}


const dynamicStyles = {
  errorWrapper: (theme) => {
    return {
      borderColor: theme.colors.error
    }
  },
  labelStyle: (checked, theme) => {
    return {
      fontSize: theme.fonts.fontSizeS,
      color: checked ? theme.colors.text : theme.colors.placeholder,
      padding: 8
    }
  },
  checkBoxStyle: (theme) => {
    return {
      width: 20,
      height: 20,
      borderWidth: 1,
      borderColor: theme.colors.border,
      borderRadius: 5
    }
  },
  checkedTextStyle: (theme) => {
    return {
      fontSize: theme.fonts.fontSizeS,
      color: theme.colors.text,
      textAlign: 'center'
    }
  }
}

export default withTheme(NewCheckBox)

