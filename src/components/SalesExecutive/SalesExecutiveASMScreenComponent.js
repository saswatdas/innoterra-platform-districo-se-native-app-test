import React from 'react'
import { StyleSheet, Text, View, KeyboardAvoidingView, FlatList, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native'

import StatusBar from '../sub_components/Statusbar'
import { commonStyles, genericStyles } from "../../config/styles"
import { Colors, FontFamily, FontSize, Margin, Padding } from "../../config/constants"
import Button from '../sub_components/Button'
import LoadingIndicator from '../sub_components/LoadingIndicator'
import SvgImageViewer from '../sub_components/SvgImageViewer'
import Back from '../../assets/svg/backwhite.svg'
import Header from '../../containers/Header'

const SalesExecutiveASMScreenComponent = (props) => {

    const {
        navigation,
        userDetails,
        isMain
    } = props

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar />
            {
                isMain ? (
                    <Header
                        isNotDefault
                        showUserDetails
                        isASM
                    />
                ) : (
                    <View style={styles.header} >
                        <Text style={styles.headerTitle}>{userDetails.name}</Text>
                        <Text style={styles.subHeaderTitle}>{userDetails.designation + " - " + userDetails.centerName}</Text>
                    </View>
                )
            }


            <View style={[commonStyles.contentContainer]}>
                <View style={{ justifyContent: 'space-between', marginBottom: 20, }}>
                    <View style={{ paddingBottom: 20 }}>
                        <Button
                            buttonText={"Reporting SE"}
                            onPress={() => { props.navigation.navigate('SalesExecutiveList') }}
                        />
                    </View>
                    <Button 
                        buttonText={"Item Wise Sales Report"}
                        onPress={() => { props.navigation.navigate('SalesExecutiveItemWiseReportScreen', { isASM: true }) }}
                    />
                </View>
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.primaryText,
    },
    borderRow: {
        flexDirection: "row",
        alignItems: "center"
    },
    header: {
        // flexDirection: "row",
        // alignItems: "left",
        margin: Margin.m_2xl,
        marginTop: Margin.m_17xl,
        padding: Padding.p_4xs
    },
    headerTitle: {
        fontFamily: FontFamily.ManropeBold,
        fontSize: FontSize.size_5xl,
        lineHeight: 19.6,
        color: Colors.white100,
        fontStyle: "normal",
    },
    subHeaderTitle: {
        fontFamily: FontFamily.Manrope,
        fontSize: FontSize.body5_size,
        lineHeight: 16.8,
        color: Colors.white100,
        fontStyle: "normal"
    },
    //table
    table: {
        borderWidth: 1,
        borderColor: '#000'
    },
    row: {
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderColor: '#000',
    },
    cell: {
        paddingVertical: 8,
        paddingHorizontal: 8,
        borderRightWidth: 1,
        borderColor: '#000',
        justifyContent: 'center',
        width: 150, // cap width
    },
    // header: {
    //     backgroundColor: '#eee',
    //     fontWeight: 'bold',
    // },
    bold: {
        fontWeight: 'bold',
    },
    text: {
        textAlign: 'center'
    },
})

export default SalesExecutiveASMScreenComponent