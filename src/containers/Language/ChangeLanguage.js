import React, { useState } from 'react'
import { StyleSheet, Text, View, Image, SafeAreaView, FlatList } from 'react-native'
import { useNavigation } from "@react-navigation/native";
import ChangeSelectionComponent from '../../components/Language/ChangeSelectionComponent'


const ButtonText = 'SELECT AND PROCEED'

const ChangeSelection = (props) => {

    const navigation = useNavigation();

    const onLanguage = () => {
        navigation.navigate('OnBoardSwiper')
    }

    return (
        <>
            <ChangeSelectionComponent
                onLanguage={onLanguage}
                ButtonText={ButtonText}
            />
        </>
    )

}

export default ChangeSelection