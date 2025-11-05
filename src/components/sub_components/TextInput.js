import { NavigationContainer } from '@react-navigation/native'
import React, { useState, useEffect, useRef } from 'react'
import { StyleSheet, Text, View, Image, ImageBackground, TouchableOpacity, TextInput } from 'react-native'
import { Colors, FontFamily, Padding } from '../../config/constants'


const regex = {
  integer: /^[0-9]*$/,
  string: /^[a-zA-Z ]*$/,
  float: /^(\d*(\.\d{0,2})?)?$/
}


const CustomTextInput = (props) => {
  const {
    label,
    placeholder,
    skipPlaceHolderPrefix,
    bordered = true,
    disabled = false,
    theme,
    placeholderTextColor,
    databaseValue,
    value,
    valueType = 'mixed',
    mode = 'outlined',
    error,
    onValueChange = () => { },
    ...restProps
  } = props


  const textInputRef = useRef()

  const formatValue = value => {
    if (valueType === 'mixed' || !value.trim()) return value
    return regex[valueType].test(value) ? value : false
  }

  // if (value) {
  //   value = value.toString()
  // }

  const initialLabel = value ? label : skipPlaceHolderPrefix ? label : `Enter ${label}`
  const [stateLabel, setStateLabel] = useState(initialLabel)

  useEffect(() => {
    let initialLabel = ''
    if (!value && !textInputRef.current.isFocused()) {
      initialLabel = skipPlaceHolderPrefix ? label : `Enter ${label}`
    } else {
      initialLabel = label
    }
    setStateLabel(initialLabel)
  }, [value])


  const handleChange = (value) => {
    // const formattedValue = formatValue(value)
    // if (formattedValue !== false) {
    //   onValueChange && onValueChange(formattedValue)
    // }
    onValueChange(value)
  }


  return (
    // <View style={styles.customInputWrapper}>
    //   <Text style={styles.textStyle1}>Your Phone Number</Text>
    // <TextInput 
    // style={styles.inputStyle}
    // label={stateLabel}
    // placeholder={placeholder}
    // disabled={disabled}
    // onChangeText={handleChange}
    // value={value || ''}
    // //onBlur={handleBlur}
    // mode='outlined'
    // //error={!!error}
    // onFocus={() => { setStateLabel(label) }}
    // ref={textInputRef}
    // enablesReturnKeyAutomatically
    //  {...restProps} />
    // {!!error && <Text style={{ color: Colors.error }}>{error}</Text>}

    // </View>

    <View style={styles.customInputWrapper}>
      {


        <View style={styles.textInputWrapper}>
          {
            textInputRef.current.isFocused() ? (
              <Text style={styles.textStyle1}>Your Phone Number</Text>
            ) : null
          }
          <TextInput
            maxLength={10}
            style={styles.inputStyle}
            ref={textInputRef}
          />
        </View>

      }

    </View>
  )
}

export default CustomTextInput

const styles = StyleSheet.create({
  error: {
    // color: colors.error,
    fontSize: 18
  },
  customInputWrapper: {
    display: 'flex',
    flexDirection: 'column',
    height: 48,
    borderRadius: 8,
    justifyContent: 'flex-start',
    borderWidth: 1,
    alignSelf: 'stretch',
    borderColor: Colors.gray_1400,
    paddingLeft: 10
  },
  textInputWrapper: { flex: 1, flexDirection: 'column', justifyContent: 'flex-start', paddingTop: 10 },
  textStyle: {
    fontSize: 14,
    color: Colors.customInput,
    fontFamily: FontFamily.Manrope,
    fontStyle: 'normal',
    lineHeight: 14
  },
  textStyle1: {
    fontSize: 12,
    color: Colors.gray_1400,
    fontFamily: FontFamily.Manrope,
    fontStyle: 'normal',
    lineHeight: 14, 
  },
  inputStyle: {
    fontSize: 14,
    fontStyle: 'normal',
    lineHeight: 20,
    fontFamily: FontFamily.ManropeSemiBold,
    color: Colors.gray_1400
  },
  container: {
    borderBottomWidth: 2
  },
  warningMessage: {
    color: 'red'
  },
  warningMessageContainer: {
    padding: 10
  }
})