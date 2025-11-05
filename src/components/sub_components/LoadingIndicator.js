import React from 'react'

import { StyleSheet, View, ActivityIndicator } from 'react-native'
import { Colors } from '../../config/constants'
import SvgImageViewer from '../sub_components/SvgImageViewer'

import launcherForeground from '../../assets/svg/launcher_foreground.svg'

const LoadingIndicator = (props) => {
    const {
        size = 'large',
        buttonLoading = false
    } = props
    return (
        <View style={{paddingTop:10}}>
            {
                buttonLoading ? (
                    <View>
                        <ActivityIndicator size={size} color={Colors.white100} style={styles.loadingActivity} />
                        <SvgImageViewer LocalIcon={launcherForeground} height={20} width={20} />
                    </View>
                ) : (
                    <View>
                        <ActivityIndicator size={size} color={"#0c3737"} style={styles.loadingActivity} />
                        <SvgImageViewer LocalIcon={launcherForeground} height={20} width={20} />
                    </View>
                )
            }
        </View>
    )
}

const styles = StyleSheet.create({
    loadingActivity: { position: 'absolute', left: 0, right: 0, bottom: 0, top: 0, justifyContent: 'center', alignItems: 'center' }
})

export default LoadingIndicator