import React, { useState } from 'react'
import { StyleSheet, Text, View, Image, SafeAreaView, } from 'react-native'

import StatusBar from '../sub_components/Statusbar'
import { Colors, FontFamily } from "../../config/constants"

import Header from '../../containers/Header'
import SearchBar from '../sub_components/SearchBar'
import GeoTagInfoCard from '../card_components/GeoTagInfoCard'
import GeoTagAddress from '../card_components/GeoTagAddressCard'

const ButtonText = 'Search for Customer'

const GeoTagScreenComponent = (props) => {

    const {
        userInfo,
        setUserInfo,
        geoLocation,
        saveLocation
    } = props


    return (
        <SafeAreaView style={styles.container}>
            <StatusBar />
            <Header isNotDefault={true} />
            <View style={[styles.contentContainer]}>
                <Text style={styles.title}>Add/Verify Geo-Tag</Text>
                <Text style={styles.text1}>Initiate record to Add or Verify Vendor's Geo location.</Text>
                {
                    userInfo ? (
                        <View style={{ paddingTop: 32, paddingBottom: 32 }}>
                            <GeoTagAddress userInfo={userInfo} />
                            <GeoTagInfoCard 
                                geoLocationDetails={geoLocation} 
                                header={'Location'}
                                saveLocation={saveLocation}
                                />
                        </View>
                    ) : (
                        <View style={styles.marginStyle}>
                            <Text style={styles.text2}>Search Customer's name</Text>

                            <SearchBar searchPlaceholderText={ButtonText} />


                            <View style={{ justifyContent: 'center', alignItems: 'center', marginTop: 32, height: 312 }}>
                                <Image source={require('../../assets/images/geo_tag.png')} />
                            </View>

                        </View>
                    )
                }

            </View>
        </SafeAreaView >
    )

}

export default GeoTagScreenComponent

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
    title: {
        fontFamily: FontFamily.ManropeBold,
        fontSize: 25,
        lineHeight: 28,
        color: Colors.primaryText,
        fontStyle: 'normal',
        fontWeight: 'normal'
    },
    text1: {
        fontFamily: FontFamily.Manrope,
        fontSize: 12,
        lineHeight: 19,
        color: Colors.text3,
        fontStyle: 'normal'
    },
    text2: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 12,
        lineHeight: 20,
        color: Colors.text3,
        fontStyle: 'normal',
        paddingBottom: 20
    },
    marginStyle: { 
        marginTop: 32, 
        marginBottom: 20 
    }
})

