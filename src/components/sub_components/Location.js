import React, { useEffect, useState } from 'react'

import {
    View,
    StyleSheet,
    TouchableOpacity,
    Text,
    Dimensions
} from 'react-native'
import MapView, { Marker } from 'react-native-maps'
import Modal from 'react-native-modals'

import { Colors } from '../../config/constants'
import { requestLocationPermission, getLocation, getRegionForCoordinates } from '../../utils/Location'
import SvgImageViewer from './SvgImageViewer'
import LocationIcon from '../../assets/svg/location.svg'
import BackIcon from '../../assets/svg/back.svg'
import LoadingIndicator from './LoadingIndicator'
import { navigateToHome } from "../../utils/service"
import { throwAlert } from "../../utils/general"

const { height, width } = Dimensions.get('window')

const Location = (props) => {

    const {
        showModal = false,
        location,
        saveLocation,
        onPressReviseLocation,
        setShowModal
    } = props


    const [locationPremission, setLocationPremission] = useState(false)
    const [isLocationFaked, setIsLocationFaked] = useState(false)




    const ReFetchlocation = () => {
        getLocation(saveLocation, { setIsLocationFaked })
    }

    useEffect(() => {
        if (isLocationFaked) {
            setShowModal(false)
            throwAlert({ message: 'Please turn off fake GPS to get the correct location', cb: navigateToHome })
        }
    }, [isLocationFaked])


    useEffect(() => {
        console.log('locationPremission', locationPremission)
        if (!locationPremission) {
            requestLocationPermission(setLocationPremission)
        }
        if (showModal && locationPremission && location && Object.keys(location).length === 0) {
            ReFetchlocation()
        }
    }, [locationPremission, showModal])


    return (
        <Modal visible={showModal}>
            <View style={[styles.container]}>
                {
                    location && Object.keys(location).length ? (
                        <View>
                            <MapView
                                style={{
                                    width,
                                    height
                                }}
                                initialRegion={getRegionForCoordinates(Number(location.latitude), Number(location.longitude))}
                                zoomControlEnabled
                            >
                                <Marker
                                    //key={index}
                                    coordinate={{
                                        latitude: Number(location.latitude),
                                        longitude: Number(location.longitude),
                                    }}
                                />
                            </MapView>

                            <TouchableOpacity style={styles.backIcon} onPress={() => setShowModal(false)}>
                                <SvgImageViewer
                                    LocalIcon={BackIcon}
                                    height={40}
                                    width={40}
                                />
                            </TouchableOpacity>

                            <View style={styles.scrollView}>
                                <View style={styles.card}>

                                    <View style={styles.textContent}>
                                        <View style={{ flexDirection: 'column' }}>
                                            <View style={{ flexDirection: 'row', justifyContent: 'flex-start', paddingBottom: 20 }}>
                                                <SvgImageViewer
                                                    LocalIcon={LocationIcon}
                                                    height={26}
                                                    width={26}
                                                />
                                                <Text style={styles.cardtitle}>Location</Text>
                                            </View>
                                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
                                                <Text style={styles.cardDescription}>Latitude</Text>
                                                <Text style={styles.cardDescription}>{location.latitude}</Text>
                                            </View>
                                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
                                                <Text style={styles.cardDescription}>Longitude</Text>
                                                <Text style={styles.cardDescription}>{location.longitude}</Text>
                                            </View>
                                            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                                <Text style={styles.cardDescription}>Accuracy</Text>
                                                <Text style={styles.cardDescription}>{location.accuracy}</Text>
                                            </View>
                                        </View>
                                    </View>

                                    <View style={{ flex: 1, justifyContent: 'flex-end' }}>
                                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                            <TouchableOpacity onPress={ReFetchlocation} style={[styles.btn2]}>
                                                <Text style={[styles.btnText2]}>FETCH</Text>
                                            </TouchableOpacity>
                                            <TouchableOpacity onPress={onPressReviseLocation} style={[styles.btn1]}>
                                                <Text style={[styles.btnText1]}>CONFIRM LOCATION</Text>
                                            </TouchableOpacity>
                                        </View>
                                    </View>

                                </View>
                            </View>
                        </View>

                    ) : (
                        <View style={{ width, height, justifyContent: 'center', alignItems: 'center' }}>
                            <LoadingIndicator />
                        </View>
                    )
                }
            </View>
        </Modal>
    )

}

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    scrollView: {
        position: "absolute",
        justifyContent: 'center',
        alignItems: 'center',
        bottom: 0,
        left: 0,
        right: 0,
        paddingVertical: 30
    },
    card: {
        padding: 16,
        elevation: 2,
        backgroundColor: "#FFF",
        //marginHorizontal: 10,
        shadowColor: "#000",
        shadowRadius: 5,
        shadowOpacity: 0.3,
        shadowOffset: { x: 2, y: -2 },
        height: 230,
        width: 350,
        overflow: "hidden",
        borderRadius: 20
    },
    textContent: {
        flex: 2
    },
    cardtitle: {
        paddingLeft: 5,
        fontSize: 16,
        marginTop: 5,
        fontWeight: "bold",
        color: '#0C2E40',
        lineHeight: 22
    },
    cardDescription: {
        fontSize: 12,
        color: "#444",
    },
    btn1: {
        width: '60%',
        padding: 5,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 28,
        height: 48,
        backgroundColor: Colors.primaryFarmlinkGreen
    },
    btn2: {
        width: '40%',
        padding: 5,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 20,
        height: 48
    },
    btnText1: {
        fontSize: 14,
        fontWeight: 'bold',
        color: Colors.white100
    },
    btnText2: {
        fontSize: 14,
        fontWeight: 'bold',
        color: Colors.primaryFarmlinkGreen
    },
    backIcon: {
        position: "absolute",
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
        top: 60,
        left: 20,
        height: 40,
        width: 40,
        borderRadius: 40 / 2,
        backgroundColor: Colors.ash,
        //padding:5
    }
    //customInput: { display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', alignSelf: 'stretch', height: 48, backgroundColor: Colors.primaryHappyBlue6, paddingLeft: 20, paddingTop: 12, paddingBottom: 12, paddingRight: 12, borderRadius: 20 },
});

export default Location