import React, { useState, useCallback } from 'react'
import { StyleSheet, View, Text, Pressable, FlatList, Image } from 'react-native'
import { Colors, FontFamily, FontSize } from "../../config/constants"
import SvgImageViewer from './SvgImageViewer'

import { useFocusEffect, useIsFocused } from '@react-navigation/native'

const RadioButton = (props) => {
    const isFocused = useIsFocused()
    const {
        data,
        imageFlag,
        onSelect,
        LocalIcon,
        width = 12,
        height = 12,
        option,
        defaultValue = true,
        selectedOption
    } = props
    const [userOption, setUserOption] = useState(null)


    useFocusEffect(
        useCallback(() => {
            setUserOption(null)
            if (defaultValue) {
                setUserOption(option || data[0].value)
            }
        }, [isFocused])
    )

    const selectHandler = (value) => {
        if(value === userOption) {
            setUserOption(null)
        } else {
            setUserOption(value)
        }
        onSelect(value)

    }

    const GetNormalFilter = ({ item }) => {
        return (
            <View style={styles.container}>

                <Pressable
                    style={[styles.button, { backgroundColor: item.value === userOption ? Colors.primaryText : 'white' }]}
                    onPress={() => selectHandler(item.value)}
                >
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        {
                            item.LocalIcon ? (
                                <SvgImageViewer
                                    LocalIcon={item.LocalIcon}
                                    height={height}
                                    width={width} />
                            ) : (
                                null
                            )
                        }
                        <Text style={[styles.text, { color: item.value === userOption ? Colors.white100 : Colors.primaryText }]}> {item.label}</Text>
                    </View>

                </Pressable>

            </View>
        )
    }


    return (
        <View style={{ marginTop: 15 }}>
            <FlatList
                data={data}
                renderItem={({ item }) => <GetNormalFilter item={item} />}
                keyExtractor={(item, index) => item.value}
                horizontal
                showsHorizontalScrollIndicator={false} />
        </View>
    )
}


export default RadioButton

const styles = StyleSheet.create({
    container: {
        flex: 1,
        //width:168,
        padding: 5
    },
    button: {
        //flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        height: 33,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: Colors.formBorderColor,
        paddingLeft: 6,
        paddingRight: 12
    },
    image: {
        height: 50,
        width: 143
    },
    title: {
        fontFamily: FontFamily.Manrope,
        fontSize: 15,
        fontStyle: 'normal',
        fontWeight: 'bold'
    },
    text: {
        fontFamily: FontFamily.Manrope,
        fontSize: 12,
        lineHeight: 20,
        color: Colors.textPrimary,
        fontStyle: 'normal',
        paddingLeft: 5
    },
    imageTextStyle: {
        fontFamily: FontFamily.ManropeBold,
        fontSize: FontSize.headline5_size,
        lineHeight: 18,
        color: Colors.white2,
        fontStyle: 'normal',
        paddingLeft: 12
    },
    imageBoxLayout: {
        flexDirection: 'row',
        alignItems: 'center',
        height: 56,
        width: 130,
        padding: 6,
        borderRadius: 32,
        marginRight: 6
    },
    imageStyle: {
        width: 44,
        height: 44,
        borderRadius: 22
    }

});