import React from 'react'
import { StyleSheet, Text, View, Image, ImageBackground, TouchableOpacity, SafeAreaView } from 'react-native'
import StatusBar from '../sub_components/Statusbar'
import { Colors,FontFamily } from "../../config/constants"
import Button from '../sub_components/Button'
import SvgImageViewer from '../sub_components/SvgImageViewer'

import TickRound from '../../assets/svg/tick_round.svg'




const LanguageSelectionComponent = (props) => {

    const {
        ButtonText,
        onLanguage
    } = props


    return (
        <SafeAreaView style={styles.container}>
            <StatusBar/>
            <View style={styles.header}>
                <Image style={styles.image} source={require('../../assets/images/intro_screen_image.png')} />
            </View>
            <View style={styles.footer}>
                <Text style={{ ...styles.text, paddingBottom: 20 }}>Choose Your Preferred Language</Text>
                <View style={styles.columnFlexStyle}>
                    <View style={styles.customInput}>
                        <Text style={styles.text}>English</Text>
                        <SvgImageViewer
                            LocalIcon={TickRound}
                            height={25}
                            width={25}
                        />
                    </View>
                    <Button onPress={onLanguage} buttonText={ButtonText} />
                </View>
            </View>
        </SafeAreaView>
    )

}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.primaryText
    },
    header: {
        flex: 2,
        justifyContent: 'center',
        alignItems: 'center'
    },
    footer: {
        flex: 2, backgroundColor: 'white', borderTopRightRadius: 24, borderTopLeftRadius: 24, paddingTop: 24, paddingBottom: 24, paddingLeft: 16, paddingRight: 16
    },
    image: {
        height: 264,
        width: 143,
        position: 'absolute',
        top: 150,
        left: 120
    },
    text: {
        fontFamily: FontFamily.Manrope,
        fontSize: 15,
        lineHeight: 20,
        color: Colors.textPrimary,
        fontStyle: 'normal'
    },
    customInput: { display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', alignSelf: 'stretch', height: 48, backgroundColor: Colors.primaryHappyBlue6, paddingLeft: 20, paddingTop: 12, paddingBottom: 12, paddingRight: 12, borderRadius: 20 },
    columnFlexStyle: { flex: 1, flexDirection: 'column', justifyContent: 'space-between' }
});


export default LanguageSelectionComponent