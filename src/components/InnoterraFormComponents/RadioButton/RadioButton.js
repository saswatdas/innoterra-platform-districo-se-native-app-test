import * as React from 'react'
import { View, StyleSheet, Text } from 'react-native'
import RadioForm, { RadioButton, RadioButtonInput, RadioButtonLabel } from 'react-native-simple-radio-button'
import { Colors, FontFamily } from '../../../config/constants'
import { withTheme } from 'react-native-paper'

const _RadioButton = (props) => {
    const {
        error,
        errorStyle,
        label,
        status,
        disabled,
        onValueChange,
        options,
        value,
        theme,
        formHorizontal = true,
        labelHorizontal = true,
        animation = true,

        groupLabelStyle,
        labelStyle,

        borderWidth = 1,
        buttonSize = 10,
        buttonOuterSize = 20

    } = props
    const finalErrorStyle = StyleSheet.flatten([{ fontSize: 18, color: 'red' }, errorStyle])

    const finalGroupLabel = StyleSheet.flatten([dynamicStyles.groupLabel(theme, disabled), groupLabelStyle])
    const finalLabel = StyleSheet.flatten([dynamicStyles.label(theme, disabled, value), labelStyle])

    return (
        <View>
            <Text style={finalGroupLabel}>{label}</Text>
            <RadioForm
                formHorizontal={formHorizontal}
                animation={animation}
            >
                {
                    options.map((obj, i) => (
                        <RadioButton labelHorizontal={labelHorizontal} key={i} style={{ paddingRight: 15 }} >
                            <RadioButtonInput
                                obj={obj}
                                index={i}
                                isSelected={value === obj.value}
                                onPress={onValueChange}
                                borderWidth={borderWidth}
                                buttonInnerColor={disabled ? theme.colors.disabled : theme.colors.text}
                                buttonOuterColor={disabled ? theme.colors.disabled : theme.colors.border}
                                buttonSize={buttonSize}
                                buttonOuterSize={buttonOuterSize}
                            />
                            <RadioButtonLabel
                                obj={obj}
                                index={i}
                                labelHorizontal={true}
                                onPress={onValueChange}
                                labelStyle={finalLabel}
                            />
                        </RadioButton>
                    ))
                }
            </RadioForm>

            {!!error && <Text style={finalErrorStyle}>{error}</Text>}
        </View>
    )
}

const styles = StyleSheet.create({
})

const dynamicStyles = {
    errorWrapper: (theme) => {
        return {
            borderColor: theme.colors.error
        }
    },
    groupLabel: (theme, disabled) => {
        return {
            ...theme.fonts.textInput,
            height: 35,
            color: disabled ? theme.colors.disabled : theme.colors.text
        }
    },
    label: (theme, disabled, value) => {
        return {
            ...theme.fonts.textInput,
            marginBottom: 5,
            color: value ? (disabled ? theme.colors.disabled : theme.colors.text) : (disabled ? theme.colors.disabled : theme.colors.placeholder),
        }
    }
}

export default withTheme(_RadioButton) 
