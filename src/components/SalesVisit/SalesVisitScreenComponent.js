import React, { useState } from 'react'
import { StyleSheet, Text, View, SafeAreaView } from 'react-native'

import Header from '../../containers/Header'
import CustomTopTab from '../sub_components/CustomTopTab'
import StatusBar from '../sub_components/Statusbar'
import { Colors } from "../../config/constants"
import { commonStyles } from '../../config/styles'

const SalesVisitScreenComponent = (props) => {

    const {
        tabList,
        tabValue,
        showModel,
        setTabValue,
        onPressTab,
        confirmNavigation,
        cancelNavigation,
        customerDetails
    } = props
    return (
        <SafeAreaView style={styles.container}>
            <StatusBar />
            <Header isNotDefault />
            <View style={[styles.contentContainer]}>
            <Text style={[commonStyles.Heading, { paddingBottom: 10 }]}>Record your visit</Text>
            <CustomTopTab
                tabList={tabList}
                tabValue={tabValue}
                onPressTab={onPressTab}
                showModel={showModel}
                confirmNavigation={confirmNavigation}
                cancelNavigation={cancelNavigation}
                screenProps={customerDetails}
            />
            </View>
        </SafeAreaView>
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
        paddingTop: 32,
        // paddingBottom: 24,
        paddingLeft: 16,
        paddingRight: 16,
    }
});


export default SalesVisitScreenComponent