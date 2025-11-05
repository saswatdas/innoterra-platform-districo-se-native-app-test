import React, { useState } from 'react'
import { StyleSheet, Text, View, Image, SafeAreaView, FlatList } from 'react-native'

import { Colors, FontFamily } from "../../config/constants"
import SvgImageViewer from '../sub_components/SvgImageViewer'
import Button from '../sub_components/Button'
import Header from '../../containers/Header'
import StatusBar from '../sub_components/Statusbar'
import Search from '../../assets/svg/search.svg'
import Location from '../../assets/svg/location.svg'
import { commonStyles } from '../../config/styles'

const ButtonText2 = 'Search Product'


const ProductCategoryListScreenComponent = (props) => {
    const {
        onSelectCategory,
        category = { category },
        filters
    } = props

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar />
            <Header isNotDefault />
            <View style={[styles.contentContainer]}>
                <Text style={commonStyles.Heading}>Get it delivered</Text>
                <View style={styles.rowFlexStyle}>
                    <SvgImageViewer LocalIcon={Location} height={25} width={25} />
                    <Text style={styles.addressText}>Raju Fruits, Rohan Heights, Blok no. 23-24, Plot 40, Mg Road</Text>

                </View>
                <Button
                    onPress={() => { }}
                    buttonText={ButtonText2}
                    buttonStyle={styles.buttonLayoutStyle}
                    textStyle={styles.buttonTextStyle}
                    LocalIcon={Search}
                    height={20}
                    width={20}
                />
                <Text style={styles.text1}>{category}</Text>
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
        paddingTop: 24,
        //paddingBottom: 24,
        paddingLeft: 16,
        paddingRight: 16
    },
    image: {
        height: 50,
        width: 143
    },
    addressText: {
        fontFamily: FontFamily.Manrope,
        fontSize: 14,
        lineHeight: 22,
        color: Colors.textPrimary,
        fontStyle: 'normal',
        paddingLeft: 10,
        paddingBottom: 32
    },
    text1: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 14,
        lineHeight: 18,
        color: Colors.textPrimary,
        fontStyle: 'normal',
        paddingBottom: 4,
        paddingTop: 20
    },
    text2: {
        fontFamily: FontFamily.Manrope,
        fontSize: 12,
        lineHeight: 15,
        color: Colors.primaryText,
        fontStyle: 'normal'
    },
    buttonLayoutStyle: { 
        height: 48, 
        paddingLeft: 10, 
        backgroundColor: Colors.primaryHappyBlue6, 
        justifyContent: 'flex-start', 
        borderRadius: 10 
    },
    buttonTextStyle: { 
        color: Colors.primaryText, 
        fontFamily: FontFamily.ManropeSemiBold, 
        fontSize: 14, 
        paddingLeft: 10 
    },
    rowFlexStyle: { 
        flexDirection: 'row', 
        justifyContent: 'flex-start', 
        alignItems: 'flex-start', 
        paddingTop: 10, 
        paddingRight: 16 
    }
});


export default ProductCategoryListScreenComponent