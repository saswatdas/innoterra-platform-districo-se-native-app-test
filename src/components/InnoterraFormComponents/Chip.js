import React, { useState, useEffect } from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native"
import { withTheme } from 'react-native-paper'

const Chip = (props) => {
    const {
        label,
        value,
        options,
        onValueChange,
        multiple = false,
        disabled,
        theme,
        chipStyle,
        labelStyle,
        titleTextStyle,
        onSubmitEditing = () => { }
    } = props

    const onValueSelect = (val) => {
        const oldValues = value && [...value] || []
        oldValues.push(val.value)
        onValueChange(oldValues)
        onSubmitEditing(oldValues)
    }

    const handleRemove = (val) => {
        const oldValues = [...value]
        oldValues.splice(oldValues.indexOf(val.value), 1)
        onValueChange(oldValues)
        onSubmitEditing(oldValues)

    }
    console.log('value', value)


    const finalChipStyle = StyleSheet.flatten([dynamicStyles.chipStyle(theme, disabled), chipStyle])
    const finalLabelStyle = StyleSheet.flatten([dynamicStyles.labelStyle(theme, disabled), labelStyle])
    const finalTitleStyle = StyleSheet.flatten([dynamicStyles.titleTextStyle(theme, disabled), titleTextStyle])



    return (
        <View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingBottom: 10, alignItems: 'center' }}>
                <Text style={finalTitleStyle}>{label}</Text>
                <Text style={finalLabelStyle}>{value && value.length ? value.length + ' selected' : ''}</Text>
            </View>
            <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
                {
                    options.map((item, index) => {

                        const [showMore, setShowMore] = useState(null)

                        const Onclick = () => {
                            setShowMore((prev) => !prev)
                        }

                        useEffect(() => {
                            if (showMore) {
                                onValueSelect(item)
                            } else {
                                handleRemove(item)
                            }
                        }, [showMore])

                        return (
                            <TouchableOpacity style={[finalChipStyle, { backgroundColor: showMore ? theme.colors.selected : theme.colors.white }]} key={index} onPress={() => Onclick()}>
                                <Text style={[finalLabelStyle, { color:  showMore ? theme.colors.white : theme.colors.text3  }]}>{item.label}</Text>
                            </TouchableOpacity>
                        )
                    })
                }
            </View>
        </View>

    )
}

const dynamicStyles = {
    errorWrapper: (theme) => {
        return {
            borderColor: theme.colors.error
        }
    },
    chipStyle: (theme) => {
        return {
            paddingVertical: 8,
            paddingHorizontal: 8,
            borderRadius: 8,
            borderColor: theme.colors.border,
            borderWidth: 1,
            marginRight: 8,
            marginBottom: 8
        }
    },
    labelStyle: (theme) => {
        return {
            fontFamily: theme.fonts.fontFamilyNormal,
            fontSize: theme.fonts.fontSizeS,
            color: theme.fonts.text3,
            lineHeight: 16.8
        }
    },
    titleTextStyle: (theme) => {
        return {
            fontFamily: theme.fonts.fontFamilyBold,
            fontSize: theme.fonts.fontSizeS,
            color: theme.fonts.text,
            lineHeight: 18,
            paddingVertical: 8
        }

    }
}

export default withTheme(Chip) 
