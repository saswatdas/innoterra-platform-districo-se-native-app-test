

import React, { useState, useEffect, useRef } from 'react'
import { StyleSheet, Text, View, Image, Animated, } from 'react-native'

import StatusBar from '../../components/sub_components/Statusbar'

import { Colors } from '../../config/constants'

import { getNavigateScreen } from '../../utils/service'


const Splash = ({ navigation }) => {
    const [progressStatus, setProgressStatus] = useState(false)



    const logoPosition = new Animated.Value(0)
    const secondLogoOpacity = new Animated.Value(0)

    useEffect(() => {
        const logoAppearDuration = 2500 // Duration for which logo remains at the bottom
        setTimeout(() => {
            Animated.sequence([
                Animated.timing(logoPosition, {
                    toValue: 1,
                    duration: 500, // Duration to move the first logo from bottom to center
                    useNativeDriver: true,
                }),
                Animated.timing(secondLogoOpacity, {
                    toValue: 1,
                    duration: 500, // Duration for the second logo to fade in
                    useNativeDriver: true
                }),
            ]).start(({ finished }) => {

                if (finished) {
                    setProgressStatus(true)
                }
            })
        }, logoAppearDuration)
    }, [])


    const navigatePage = async () => {
        const navigateScreen = await getNavigateScreen()
        navigation.reset({
            index: 0,
            routes: [{ name: navigateScreen }]
        })
    }

    // useEffect(() => {
    //     setTimeout(() => {
    //         setProgressStatus(true)
    //     }, 3000)
    //   }, [])


    useEffect(() => {
        if (secondLogoOpacity && progressStatus) {
            navigatePage()
        }
    }, [secondLogoOpacity, progressStatus])


    return (
        <View style={styles.container} >
            <StatusBar />
            <View style={{ flex: 1, alignItems: 'center' }}>
                <Animated.Image
                    source={require('../../assets/images/farmlinkLogo.png')}
                    style={[
                        {
                            transform: [
                                {
                                    translateY: logoPosition.interpolate({
                                        inputRange: [0, 1],
                                        outputRange: [600, 400], // Adjust the starting and ending positions as needed
                                    }),
                                },
                            ],
                        },
                    ]}
                />
            </View>
            <View style={{ flex: 1, justifyContent: 'flex-end', alignItems: 'flex-end', padding: 0, justifyContent: 'flex-end' }}>
                <Animated.Image
                    source={require('../../assets/images/animatedLoading.png')}
                    style={[
                        styles.logo,
                        {
                            opacity: secondLogoOpacity,
                            transform: [
                                {
                                    translateY: logoPosition.interpolate({
                                        inputRange: [0, 1],
                                        outputRange: [300, 0], // Adjust the starting and ending positions as needed
                                    }),
                                },
                            ],
                        },
                    ]}
                />
            </View>
        </View>
    )
}

export default Splash

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.primaryText
    },
    logo: {
        paddingLeft: 10,
    }
})