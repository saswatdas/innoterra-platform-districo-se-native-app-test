import React from 'react'
import { StyleSheet, Text, View, Image, ImageBackground, TouchableOpacity, SafeAreaView } from 'react-native'
import { useNavigation } from "@react-navigation/native";

import LanguageSelectionComponent from '../../components/Language/LanguageSelectionComponent'

const ButtonText = 'Select and Proceed'

const LanguageSelection = (props) => {

    const navigation = useNavigation()
    const onLanguage = () => {
        navigation.navigate('OnBoardSwiper')
    }

    return (

        <>
            <LanguageSelectionComponent
                onLanguage={onLanguage}
                ButtonText={ButtonText}
            />
        </>

    )

}

export default LanguageSelection