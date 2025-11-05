import React, { useState } from 'react'
import { StyleSheet, Text, View, SafeAreaView, FlatList, TouchableOpacity } from 'react-native'

import { Colors, FontFamily, Padding, Margin, FontSize } from "../../../config/constants"
import Button from '../Button'
import Modal from 'react-native-modals'

import { commonStyles } from '../../../config/styles'

const CustomTopTab = (props) => {

    const {
        tabList,
        tabValue,
        showModel,
        confirmNavigation,
        cancelNavigation,
        onPressTab,
        screenProps
    } = props

    console.log('tabValue', tabValue)

    const GetTabButton = ({ item }) => {
        console.log('tabValue', tabValue)
        console.log('item', item)
        console.log('screenProps', screenProps)
        return (
            <View style={[styles.container, { backgroundColor: item.screenType === tabValue.screenType ? Colors.primaryFarmlinkGreen : Colors.white100 }]}>
                <TouchableOpacity
                    style={[styles.button, { backgroundColor: item.screenType === tabValue.screenType ? Colors.primaryFarmlinkGreen : Colors.white100 }]}
                    onPress={() => onPressTab(item)}
                >
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        <Text style={[styles.text, { color: item.screenType === tabValue.screenType ? Colors.white100 : Colors.primaryFarmlinkGreen, fontSize: item.screenType === tabValue.screenType ? 14 : 13 }]}> {item.screenType}</Text>
                    </View>
                </TouchableOpacity>
            </View>
        )
    }

    return (
        <View>
            {
                tabList && tabList.length > 3 ? (
                    <View
                        style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between'
                        }}
                    >
                        <FlatList
                            data={tabList}
                            renderItem={({ item }) => <GetTabButton item={item} />}
                            keyExtractor={(item, index) => index.toString()}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                        />
                    </View>
                ) : (
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', padding:5 }}>
                        {
                            tabList.map((item, index) => {
                                console.log('item', item)
                                return (
                                    <TouchableOpacity
                                        key={index}
                                        style={[styles.button, { backgroundColor: item.screenType === tabValue.screenType ? Colors.primaryFarmlinkGreen : Colors.white100 }]}
                                        onPress={() => onPressTab(item)}
                                    >
                                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                            <Text style={[styles.text, { color: item.screenType === tabValue.screenType ? Colors.white100 : Colors.primaryFarmlinkGreen, fontSize: item.screenType === tabValue.screenType ? 14 : 13 }]}>{item.screenType}</Text>
                                        </View>
                                    </TouchableOpacity>
                                )
                            })
                        }
                    </View>
                )
            }
            {
                tabList && tabList.map((item, index) => {
                    return (
                        <View key={index}>
                            {
                                item.screenType === tabValue.screenType && !item.navigate ? (
                                    <item.Screen screenProps={screenProps} />
                                ) : null
                            }
                        </View>
                    )
                })
            }
            <Modal
                visible={showModel}
                rounded={true}
                modalStyle={{ width: 300, backgroundColor: Colors.white100, borderColor: Colors.formBorderColor, borderWidth: 1, borderRadius: 13, padding: 10 }}
                containerStyle={{}}
                hasOverlay={true}
                modalTitle={<Text style={[styles.ModalText, { textAlign: 'center', paddingTop: 8 }]}>Alert</Text>}>
                <View style={{ borderColor: Colors.formBorderColor }}>
                    <View style={{ padding: 16 }}>
                        <Text style={[styles.ModalText, { textAlign: 'center' }]}>Are you sure you want to record visit for a new lead?</Text>
                        <Text style={[styles.ModalText, { textAlign: 'center' }]}>Changes will be discarded.</Text>
                    </View>
                    <View style={{ flexDirection: 'row' }}>
                        <Button
                            onPress={() => cancelNavigation(tabValue)}
                            buttonText={'Cancel'}
                            buttonStyle={[commonStyles.inActiveButtonLayout, {flex: 0.5}]}
                            textStyle={[commonStyles.buttonInactiveText, styles.modalbuttonTextStyle]}
                        />
                        <Button
                            onPress={() => confirmNavigation(tabValue)}
                            buttonText={'Confirm'}
                            buttonStyle={[commonStyles.activeButtonLayout, {flex: 0.5}]}
                            textStyle={[commonStyles.buttonActiveText, styles.modalbuttonTextStyle]}
                        />
                    </View>
                </View>
            </Modal>
        </View>
    )
}


const styles = StyleSheet.create({
    ModalText: {
        fontSize: 14,
        color: Colors.primaryText,
        fontFamily: FontFamily.ManropeSemiBold,
        lineHeight: 20
    },
    modalbuttonTextStyle: {
        fontSize: 14,
        fontFamily: FontFamily.ManropeBold,
    },
    button: {
        flex: 0.5,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        height: 48,
        borderRadius: 8,
        //borderColor: Colors.primaryFarmlinkGreen,
        paddingHorizontal: 10,
    },
    container: {
        flexDirection: 'row',
        //padding: 10,
        justifyContent: 'space-between',
        alignItems: 'center',
        borderRadius: 8
    },
    text: {
        fontFamily: FontFamily.ManropeBold,
        fontSize: 13,
        lineHeight: 15,
        color: Colors.textPrimary
    },
});


export default CustomTopTab