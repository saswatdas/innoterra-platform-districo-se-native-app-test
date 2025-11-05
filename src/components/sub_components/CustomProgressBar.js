import React, { useState } from 'react'

import { StyleSheet, Text, View, Pressable } from 'react-native'
import { Colors, FontFamily } from '../../config/constants'

const PercentageBar = (props) => {
    const {
        title,
        height = 8,
        backgroundColor,
        completedColor,
        target,
        targetReached
    } = props

    const [getPercentage, setPercentage] = useState((targetReached / target) * 100)
    const [getheight, setHeight] = useState(height)
    const [getBackgroundColor, setBackgroundColor] = useState(backgroundColor)
    const [getCompletedColor, setCompletedColor] = useState(completedColor)

    return (
        <View>
                <View style={[styles.unFinished, { height: height, backgroundColor: getBackgroundColor }]} />
                <View style={[styles.finished, { height: height, width: getPercentage ? getPercentage + '%' : 0, backgroundColor: getCompletedColor }]} />
        </View>
    )
}

const styles = StyleSheet.create({
    title: {
        justifyContent: 'center',
        alignItems: 'center'
    },
    titleText: {
        fontFamily: FontFamily.ManropeBold,
        fontSize: 14,
        color: Colors.primaryText
    },
    unFinished: {
        width: '100%',
        marginVertical: 10,
        borderRadius: 5,
        justifyContent: 'center',
        paddingRight: 10
    },
    finished: {
        marginVertical: 10,
        borderRadius: 5,
        position: 'absolute',
        justifyContent: 'center',
        elevation: 2
    },
    finishedText: {
        textAlign: 'right',
        paddingRight: 10,
        fontFamily: FontFamily.Manrope,
        color: Colors.primaryText
    },
    unFinishedText: {
        width: '100%',
        marginVertical: 10,
        borderRadius: 5,
        justifyContent: 'center',
        paddingRight: 10,
        color: Colors.primaryText
    },
})

export default PercentageBar