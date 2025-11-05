import React, { useState, useEffect, useRef } from 'react'
import { View, StyleSheet, Text } from 'react-native'
import { TextInput, withTheme, useTheme } from 'react-native-paper'
import { FontFamily } from '../../config/constants'

const regex = {
  integer: /^[0-9]*$/,
  string: /^[a-zA-Z ]*$/,
  float: /^(\d*(\.\d{0,2})?)?$/
}
const RNSTextInput = ({
  type,
  wrapperStyle,
  inputStyle,
  error,
  errorStyle,
  label,
  labelStyle,
  bordered = true,
  disabled = true,
  theme,
  placeholderTextColor,
  databaseValue,
  value,
  valueType = 'mixed',
  mode = 'outlined',
  skipPlaceHolderPrefix,
  onValueChange = () => { },
  placeholder = '',
  onSubmitEditing = () => { },
  showIcon = false,
  showRightIcon = false,
  showLeftIcon = false,
  iconOrAffixLeftCallback = () => { },
  iconOrAffixRightCallback = () => { },
  iconData = {
    name: 'right',
    color: '#000',
    size: 18
  },
  outlineStyle,
  ...restProps
}) => {
  const textInputRef = useRef()

  console.log('theme', theme)

  const formatValue = value => {
    if (valueType === 'mixed' || !value.trim()) return value
    return regex[valueType].test(value) ? value : false
  }

  // const displayValue = value => {
  //   if (valueType === 'mixed' || !value.trim()) return value
  //   if (valueType === 'float') {
  //     if (value && value.includes('.')) {
  //       return parseFloat(value).toFixed(2)
  //     }
  //   }
  //   return value
  // }

  if (value) {
    // if (valueType === 'float') {
    //   value = !isNaN(parseFloat(value)) ? parseFloat(value).toFixed(2) : value.toString()
    // } else if (valueType === 'integer') {
    //   value = !isNaN(parseInt(value)) ? Number(parseInt(value)).toString() : value.toString()
    // } else {
    //   value = value.toString()
    // }
    value = value.toString()
    // if (!!valueType) {
    //     value = displayValue(value);
    // }
  }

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
    const formattedValue = formatValue(value)
    if (formattedValue !== false) {
      onValueChange && onValueChange(formattedValue)
    }
  }

  const handleBlur = () => {
    if (!value) {
      setStateLabel(skipPlaceHolderPrefix ? label : `Enter ${label}`)
    }
    if (databaseValue) {
      if (databaseValue !== value) {
        onSubmitEditing(value)
      }
    } else {
      onSubmitEditing(value)
    }
  }

  const finalWrapperStyle = StyleSheet.flatten([styles.inputContainer, wrapperStyle])
  const colors = useTheme().colors

  placeholder = !error ? label : ''


  const finalInputStyle = StyleSheet.flatten([
    dynamicStyles.input(theme, disabled, error),
    inputStyle,
    !!error && dynamicStyles.errorWrapper(theme)
  ])


  const finalOutlineStyle = StyleSheet.flatten([dynamicStyles.outlineStyle(theme, disabled), outlineStyle])
  const finalContentStyle = StyleSheet.flatten([dynamicStyles.contentStyle, labelStyle])

  return (

    <View style={finalWrapperStyle}>
      <View style={{ position: 'relative' }}>
        <TextInput
          style={finalInputStyle}
          outlineStyle={finalOutlineStyle}
          textColor={theme.colors.primary}
          contentStyle={finalContentStyle}
          outlineColor={theme.colors.primary}
          underlineColor={theme.colors.primary}
          activeUnderlineColor={theme.colors.primary}
          activeOutlineColor={theme.colors.primary}
          label={stateLabel}
          placeholder={placeholder}
          disabled={disabled}
          onChangeText={handleChange}
          value={value || ''}
          onBlur={handleBlur}
          mode='outlined'
          error={!!error}
          onFocus={() => { setStateLabel(label) }}
          ref={textInputRef}
          enablesReturnKeyAutomatically
          //theme={theme}
          {...restProps}
          left={showLeftIcon ? iconOrAffixLeftCallback() : null}
          right={showRightIcon ? iconOrAffixRightCallback() : null}
        />
      </View>
      {!!error && <Text style={{ color: colors.error }}>{error}</Text>}
    </View>
  )
}

const styles = StyleSheet.create({
  error: {
    fontSize: 16
  },
  inputContainer: {
    marginBottom: 10
  }
})


const dynamicStyles = {
  errorWrapper: (theme) => {
    return {
      borderColor: theme.colors.error
    }
  },
  input: (theme, disabled, error) => {
    return {
      ...theme.fonts.textInput,
      color: disabled ? theme.colors.disabled : theme.colors.primary,
    }
  },
  outlineStyle: (theme, disabled) => {
    return {
      borderColor: disabled ? theme.colors.disabled : theme.colors.primary,
      borderRadius: 8,
      borderWidth: disabled ? 2 : 1,
      color: disabled ? theme.colors.disabled : theme.colors.primary, 
    }
  },
  contentStyle: (theme, disabled) => {
    return {
      color: disabled ? theme.colors.disabled : theme.colors.primary
    }
  }
}

export default withTheme(RNSTextInput)