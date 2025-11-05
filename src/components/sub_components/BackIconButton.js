import React from 'react'
import { StyleSheet, TouchableOpacity, View } from 'react-native'
import Feather from 'react-native-vector-icons/Feather'

import { Colors } from "../../config/constants";


const BackIconButton = (props) => {
    const {
        onPress
    } = props
    return (
        <TouchableOpacity onPress={onPress}>
            <View style={styles.circle}>
                <Feather
                    name='chevron-left'
                    size={25}
                    color='black'
                />
            </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    circle: {
        height: 30,
        width: 30,
        borderRadius: 30 / 2,
        backgroundColor: Colors.primaryHappyBlue6,
        padding: 2
    }

});


export default BackIconButton