

import React, { useState } from 'react'
import { StyleSheet, Text, View, Image, SafeAreaView, FlatList, TouchableWithoutFeedback, Linking } from 'react-native'
import { useNavigation } from "@react-navigation/native"

import { Colors, FontFamily } from "../../config/constants"
import { genericStyles, commonStyles } from "../../config/styles"
import Button from '../sub_components/Button'

import InitialIcon from '../sub_components/InitialIcon'
import { getInitialLetterOfName } from '../../utils/general'



import Edit from '../../assets/svg/edit.svg'
import Call from '../../assets/svg/call.svg'

const ButtonText3 = 'Create Order'
const ButtonText4 = 'Last Order'
const ButtonText5 = 'Call'
const phoneNumber = 9878712345


const CustomerScreenComponent = ({ item }) => {

    const navigation = useNavigation()
    const [isSelected, setIsSelected] = useState(false)





    const renderDetails = () => (
        <View style={styles.rowFlexAlignCenterStyle}>
            <Button
                onPress={() => { navigation.navigate('CreateOrderCustomer') }}
                buttonText={ButtonText3}
                buttonStyle={commonStyles.createOrderButton}
                textStyle={commonStyles.createOrderText}
                LocalIcon={Edit}
                height={15}
                width={15}
            />
            <Button
                onPress={() => { navigation.navigate('OrderDetails') }}
                buttonText={ButtonText4}
                buttonStyle={commonStyles.createOrderButton}
                textStyle={commonStyles.createOrderText}
                LocalIcon={MenuOrder}
                height={15}
                width={15}
            />
            <Button
                onPress={() => { Linking.openURL(`tel:${phoneNumber}`) }}
                buttonText={ButtonText5}
                buttonStyle={commonStyles.createOrderButton}
                textStyle={commonStyles.createOrderText}
                LocalIcon={Call}
                height={15}
                width={15}
            />
        </View>
    )

    const onPressCard = () => {
        setIsSelected(prevCheck => !prevCheck);
    }

    return (
        <View>
            <View style={styles.columnLayoutStyle}>
                <TouchableWithoutFeedback onPress={onPressCard}>
                    <View style={styles.rowFlexStartStyle}>
                        <InitialIcon initials={getInitialLetterOfName(item.customerName)} status={item.status} />
                        <View style={styles.columnFlexStartStyle}>
                            <Text style={styles.text1}>{item.customerName}</Text>
                            <Text style={styles.text2}>Last Order: {item.last_order}</Text>
                        </View>

                    </View>
                </TouchableWithoutFeedback>
                {isSelected && renderDetails()}
            </View>
        </View>
    )

}


const styles = StyleSheet.create({
    text1: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 15,
        lineHeight: 18,
        color: Colors.textPrimary,
        paddingBottom: 4
    },
    text2: {
        fontFamily: FontFamily.Manrope,
        fontSize: 12,
        lineHeight: 15,
        color: Colors.primaryText,
        fontStyle: 'normal'
    },
    rowFlexAlignCenterStyle: { 
        flex: 1, 
        flexDirection: 'row', 
        alignItems: 'center', 
        justifyContent: 'space-between', 
        paddingTop: 20 
    },
    columnLayoutStyle: { 
        flex: 1, 
        flexDirection: 'column', 
        backgroundColor: Colors.happyBeige4, 
        marginTop: 2, 
        borderRadius: 20, 
        padding: 16 
    },
    rowFlexStartStyle: { 
        flex: 1, 
        flexDirection: 'row', 
        justifyContent: 'flex-start', 
        alignContent: 'center' 
    },
    columnFlexStartStyle: { 
        flexDirection: 'column', 
        paddingLeft: 15, 
        justifyContent: 'flex-start', 
        alignItems: 'flex-start' 
    }
});


export default CustomerScreenComponent