import React, { useState } from 'react'
import { StyleSheet, Text, View, Image, SafeAreaView, FlatList } from 'react-native'
import StatusBar from '../sub_components/Statusbar'
import Header from '../../containers/Header'
import { Colors, FontFamily } from "../../config/constants"
import Button from '../sub_components/Button'
import SvgImageViewer from '../sub_components/SvgImageViewer'

import TickRound from '../../assets/svg/tick_round.svg'
import { commonStyles } from '../../config/styles'


const ButtonText = 'SELECT AND PROCEED'

const LanguageSelection = (props) => {
    const {
        ButtonText,
        onLanguage
    } = props




    return (
        <SafeAreaView style={styles.container}>
            <StatusBar />
            <Header isNotDefault={true}/>
            <View style={[styles.contentContainer]}>
                <Text style={commonStyles.Heading}>Change Language</Text>
                <View style={styles.columnFlexStyle}>
                    <View style={styles.customInput}>
                        <Text style={styles.text}>English</Text>
                        <SvgImageViewer
                            LocalIcon={TickRound}
                            height={25}
                            width={25}
                        />
                    </View>
                    <Button onPress={onLanguage} buttonText={ButtonText} textSytle = {styles.text} />
                </View>
            </View>
        </SafeAreaView >
    )

}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.primaryText
    },
    contentContainer: {
        flex: 1,
        backgroundColor: Colors.white100,
        borderTopRightRadius: 24,
        borderTopLeftRadius: 24,
        paddingTop: 24,
        paddingBottom: 24,
        paddingLeft: 16,
        paddingRight: 16
    },
    text1: {
        fontFamily: FontFamily.Manrope,
        fontSize: 12,
        lineHeight: 19,
        color: Colors.text3,
        fontStyle: 'normal'
    },
    image: {
        height: 264,
        width: 143,
        position: 'absolute',
        top: 150,
        left: 120
    },
    text: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 15,
        lineHeight: 20,
        color: Colors.textPrimary,
        fontStyle: 'normal'
    },
    customInput: { display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', alignSelf: 'stretch', height: 48, backgroundColor: Colors.primaryHappyBlue6, paddingLeft: 20, paddingTop: 12, paddingBottom: 12, paddingRight: 12, borderRadius: 20 },
    columnFlexStyle: { flex: 1, flexDirection: 'column', justifyContent: 'space-between', marginTop: 20 }


});


export default LanguageSelection