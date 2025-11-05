
import React, { useEffect, useState } from "react"
import { View, Text, StyleSheet, Image } from "react-native"



import { Colors, FontFamily } from '../../config/constants'
import { commonStyles } from "../../config/styles"
import Location from "../sub_components/Location"

import Button from "../sub_components/Button"
import LocationIcon from '../../assets/svg/location_blue.svg'
import LocationGreyIcon from '../../assets/svg/location.svg'


const GeoTagInfoCard = (props) => {
    const {
        header,
        headerTextStyle,
        geoLocationDetails = {},
        showReFetchLocationButton = true,
        saveLocation,
        locationError = false,
        locationErrorMsg = 'Location is Mandatory',
        updateFlag=false,
        fieldForceApp=false
    } = props

    const titleStyle = StyleSheet.flatten([styles.locationCardTitle, { ...headerTextStyle }])

    const [showModal, setShowModal] = useState(false)





    const validateLocationCoord = () => {
        setShowModal(true)
    }

    return (
        <View>
            {
                geoLocationDetails && Object.keys(geoLocationDetails).length ? (
                    <View style={styles.locationCard}>
                        {
                            header &&
                            <Text style={titleStyle}>{header}</Text>
                        }
                        <View style={styles.rowFlex}>
                            <Image source={require('../../assets/images/map.png')} style={styles.locationCardImage} />
                            <View style={styles.colFlex}>
                                <View style={styles.rowSpaceFlex}>
                                    <Text style={styles.locationCardText}>Latitude</Text>
                                    <Text style={styles.locationCardText}>{geoLocationDetails ? geoLocationDetails.latitude : '0.000'}</Text>
                                </View>
                                <View style={styles.rowSpaceFlex}>
                                    <Text style={styles.locationCardText}>Longitude</Text>
                                    <Text style={styles.locationCardText}>{geoLocationDetails ? geoLocationDetails.longitude : '0.000'}</Text>
                                </View>
                                <View style={styles.rowSpaceFlex}>
                                    <Text style={styles.locationCardText}>Accuracy</Text>
                                    <Text style={styles.locationCardText}>{geoLocationDetails ? geoLocationDetails.accuracy : '0.000'}</Text>
                                </View>
                                <View style={{ paddingTop: 10 }}>
                                    {
                                        showReFetchLocationButton &&
                                        <Button
                                            disabled={(updateFlag && !fieldForceApp) ? true : false}
                                            onPress={validateLocationCoord}
                                            buttonText={'Fetch Location'}
                                            buttonStyle={styles.locationFetchButton}
                                            textStyle={(updateFlag && !fieldForceApp) ? {...styles.locationFetchButtonText, color: Colors.text3} : styles.locationFetchButtonText}
                                            LocalIcon={(updateFlag && !fieldForceApp) ? LocationGreyIcon : LocationIcon}
                                            height={20}
                                            width={20} />
                                    }
                                </View>
                            </View>
                        </View>
                    </View>
                ) : (
                    <View>
                        <Text style={titleStyle}>{header ? header : 'Location'}</Text>
                        <Button
                            onPress={validateLocationCoord}
                            buttonText='Fetch Location'
                            buttonStyle={styles.buttonBoxStyle}
                            textStyle={ styles.buttonTextStyle}
                            LocalIcon={LocationIcon}
                        />
                    </View>

                )
            }
            {
                !!locationError && (
                    <Text style={{ color: "#e83f3f", paddingBottom: 5 }}>
                        {locationErrorMsg ? locationErrorMsg : `Please the select the image/file`}
                    </Text>
                )
            }
            <Location
                showModal={showModal}
                location={geoLocationDetails}
                saveLocation={saveLocation}
                onPressReviseLocation={() => setShowModal(false)}
                setShowModal={setShowModal}
            />
        </View>
    )
}


const styles = StyleSheet.create({
    locationCard: {
        height: 170,
        width: '100%',
        overflow: "hidden"
    },
    locationCardTitle: {
        fontFamily: FontFamily.ManropeBold,
        fontSize: 13,
        lineHeight: 14,
        color: Colors.primaryFarmlinkGreen,
        paddingTop: 5
    },
    locationCardImage: {
        width: 100,
        height: 105,
    },
    locationCardText: {
        fontFamily: FontFamily.Manrope,
        fontSize: 13,
        lineHeight: 20,
        color: Colors.text3,
        paddingLeft: 10,
        paddingRight: 10
    },
    locationFetchButton: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        width: 200,
        height: 35,
        backgroundColor: Colors.primaryHappyBlue6,
        borderRadius: 16,
        paddingTop: 7,
        paddingBottom: 7
    },
    locationFetchButtonText: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 13,
        lineHeight: 14,
        color: Colors.primaryFarmlinkGreen,
        marginLeft: 5
    },
    buttonBoxStyle: {
        height: 48,
        paddingLeft: 10,
        backgroundColor: Colors.white100,
        justifyContent: 'flex-start'
    },
    buttonTextStyle: {
        color: Colors.primaryFarmlinkGreen,
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 14
    },
    rowFlex: {
        flexDirection: 'row',
        marginTop: 16
    },
    colFlex: {
        flex: 1,
        flexDirection: 'column',
        paddingLeft: 16,
        justifyContent: 'center'
    },
    rowSpaceFlex: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    }
})

export default GeoTagInfoCard

