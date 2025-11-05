import React from 'react'
import { StatusBar as StatusBarComp } from "react-native"
import { Colors } from '../../config/constants'


const StatusBar = (props) => {
    return (
        <StatusBarComp
            barStyle="light-content"
            backgroundColor={Colors.statusBar}
            translucent
        />
    )
}

export default StatusBar
