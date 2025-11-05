import React, { useState, useRef, useEffect } from 'react'
import { StyleSheet, Text, View, Image, TouchableOpacity, TextInput } from 'react-native'
import { useNavigation } from "@react-navigation/native"

import { withTheme } from 'react-native-paper'
import { theme } from '../../utils/general'


const regex = {
    integer: /^[0-9]*$/,
    string: /^[a-zA-Z ]*$/,
    float: /^(\d*(\.\d{0,2})?)?$/
}


const CustomMobileNumberInput = ({
    value,
    databaseValue,
    keyboardType,
    disabled,
    valueType = 'mixed',
    label,
    theme,
    placeholder = '',
    onValueChange = () => { },
    onSubmitEditing = () => {},
    autoFocus = false,

    // sytling
    inputWrapper,
    inputStyle,
    labelStyle,
    optionalLabel,
    teleCodeTextStyle,


    isInput = true,
    onPressInput,
    isOptional = false,
    showTeleCode = false,
    error,
    skipPlaceHolderPrefix = false,
    multiline,
    description,
    ...restProps
}) => {

    const textInputRef = useRef()
    const initialLabel = value ? label : skipPlaceHolderPrefix ? label : `Enter ${label}`
    placeholder = label


    const [isFocused, setIsFocused] = useState(false)
    const [stateLabel, setStateLabel] = useState(initialLabel)

    useEffect(() => {
        let initialLabel = ''
        if (!value && !textInputRef.current?.isFocused()) {
            initialLabel = skipPlaceHolderPrefix ? label : `Enter ${label}`
        } else {
            initialLabel = label
        }
        setStateLabel(initialLabel)
    }, [value])


    useEffect(() => {
        if (isFocused) {
            setStateLabel(label)
        }

    }, [isFocused])

    const formatValue = value => {
        if (valueType === 'mixed' || !value.trim()) return value
        return regex[valueType].test(value) ? value : false
    }

    const handleChange = (value) => {
        const formattedValue = formatValue(value)
        if (formattedValue !== false) {
            onValueChange && onValueChange(formattedValue)
        }
    }

    const handleBlur = () => {
        if (isFocused) {
            setIsFocused(false)
        }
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


    const finalInputWrapper = StyleSheet.flatten([dynamicStyles.inputWrapper(theme, disabled, error, multiline), inputWrapper, !!error && dynamicStyles.errorWrapper(theme)])
    const finalInputStyle = StyleSheet.flatten([dynamicStyles.inputStyle(theme, disabled, value), inputStyle])
    const finalLabel = StyleSheet.flatten([dynamicStyles.label(theme, disabled, error), labelStyle])
    const finalOptionalLabel = StyleSheet.flatten([dynamicStyles.optinalLabel(theme, disabled), optionalLabel])
    const finalTextColor = StyleSheet.flatten([dynamicStyles.teleCodeTextStyle(theme, disabled), teleCodeTextStyle])



    return (
        <View style={styles.container}>
            <View style={finalInputWrapper}>
                {
                    showTeleCode ? (
                        <View style={{
                            display: 'flex',
                            flexDirection: 'row',
                            alignItems: 'center',
                        }}>
                            <View style={{ paddingLeft: 20, paddingTop: 12, paddingBottom: 12, paddingRight: 12 }}>
                                <Image style={{ height: 20 }} source={require('../../assets/images/ind_flag.png')} />
                            </View>
                            <Text style={finalTextColor}>+91</Text>
                            <View style={{ width: 32, height: 0, opacity: 0.2, borderWidth: 0.4, transform: [{ rotate: '90deg' }], backgroundColor: theme.colors.border }}></View>
                        </View>
                    ) : null
                }
                {
                    isInput ? (
                        <View style={styles.textInputWrapper}>
                            {
                                isFocused ? (
                                    <Text style={finalLabel}>{placeholder}</Text>
                                ) : (
                                    (!!value && value.length > 0) ? (
                                        <Text style={finalLabel}>{placeholder}</Text>
                                    ) : null
                                )
                            }
                            <TextInput
                                autoFocus={autoFocus}
                                keyboardType={keyboardType}
                                //maxLength={10}
                                style={finalInputStyle}
                                placeholder={stateLabel}
                                placeholderTextColor={value ? (disabled ? theme.colors.disabled : theme.colors.text) : (disabled ? theme.colors.disabled : theme.colors.placeholder)}
                                onChangeText={handleChange}
                                onFocus={() => setIsFocused(true)}
                                ref={textInputRef}
                                onBlur={handleBlur}
                                theme={theme}
                                editable={!disabled}
                                enablesReturnKeyAutomatically
                                multiline={multiline}
                                value={value}
                                {...restProps}
                            />
                        </View>
                    ) : (
                        <TouchableOpacity onPress={onPressInput}>
                            <Text style={finalInputStyle}>Your Phone Number</Text>
                        </TouchableOpacity>
                    )
                }
                {
                    isOptional ? (
                        <Text style={finalOptionalLabel}>Optional</Text>
                    ) : null
                }
            </View>
            {!!description && <Text style={finalOptionalLabel}>{description}</Text>}
            {!!error && <Text style={{ color: theme.colors.error }}>{error}</Text>}
        </View>

    )
}

export default withTheme(CustomMobileNumberInput)





const styles = StyleSheet.create({
    container: {
        paddingBottom: 20
    },
    textInputWrapper: { flex: 1, flexDirection: 'column', justifyContent: 'flex-start' }
})

const dynamicStyles = {
    errorWrapper: (theme) => {
        return {
            borderColor: theme.colors.error
        }
    },
    inputWrapper: (theme, disabled, error, multiline) => {
        return {
            display: 'flex',
            flexDirection: 'row',
            alignItems: multiline ? 'flex-start' : 'center',
            height: multiline ? 113 : 48,
            borderRadius: 12,
            justifyContent: 'flex-start',
            borderWidth: error ? 2 : 1,
            alignSelf: 'stretch',
            borderColor: disabled ? theme.colors.disabled : theme.colors.border,
        }
    },
    inputStyle: (theme, disabled, value) => {
        return {
            fontSize: theme.fonts.fontSizeM,
            lineHeight: 15,
            fontFamily: theme.fonts.fontFamilySemiBold,
            color: value ? (disabled ? theme.colors.disabled : theme.colors.text) : (disabled ? theme.colors.disabled : theme.colors.placeholder),
            padding: 10
        }
    },
    label: (theme, disabled, error, multiline) => {
        return {
            fontSize: theme.fonts.fontSizeS,
            marginBottom: 5,
            position: 'absolute',
            top: -10,
            left: 10,
            backgroundColor: 'white',
            zIndex: 9999,
            padding: 2,
            paddingHorizontal: 5,
            fontFamily: theme.fonts.fontFamilyNormal,
            color: disabled ? theme.colors.disabled : (error ? theme.colors.error : theme.colors.placeholder),
        }
    },
    optinalLabel: (theme, disabled) => {
        return {
            fontFamily: theme.fonts.fontFamilyNormal,
            color: disabled ? theme.colors.disabled : theme.colors.placeholder,
            fontSize: theme.fonts.fontSizeS,
            paddingRight: 10,
            lineHeight: 16.8
        }
    },
    teleCodeTextStyle: (theme, disabled) => {
        return {
            fontSize: theme.fonts.fontSizeM,
            fontFamily: theme.fonts.fontFamilySemiBold,
            fontStyle: 'normal',
            lineHeight: 15,
            color: disabled ? theme.colors.disabled : theme.colors.placeholder
        }
    }
}