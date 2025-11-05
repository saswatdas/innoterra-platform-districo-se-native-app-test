import React from 'react'
import { StyleSheet, Text, View, SafeAreaView } from 'react-native'

import StatusBar from '../sub_components/Statusbar'
import { Colors } from "../../config/constants"
import { commonStyles, genericStyles } from "../../config/styles"

import Header from '../../containers/Header'
import Button from '../sub_components/Button'

import { useNavigation } from "@react-navigation/native"
import MapView, { Marker } from 'react-native-maps'
const VisitMapScreenComponent = (props) => {
    const navigation = useNavigation()

    const {VisitDetails} = props

    const markers = [
        { latitude : 12.990442 , longitude : 77.584343, title: 'Store 1' },
        { latitude : 12.991545 , longitude : 77.586043, title: 'Store 2' },
        { latitude : 12.992648 , longitude : 77.586543, title: 'Store 3' },
        { latitude : 12.993751 , longitude : 77.588543, title: 'Store 4' },
        { latitude : 12.994854 , longitude : 77.589643, title: 'Store 5' },
        { latitude : 12.995947 , longitude : 77.580643, title: 'Store 6' }
    ]

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar />
            <Header visitFlow={true}/>
            <View showsVerticalScrollIndicator={false} style={[commonStyles.contentContainer]}>
                <View style={[genericStyles.rowCenterBetween, genericStyles.Padding_b_10]}>
                    <Text style={commonStyles.subHeadingBoldBlack}>{VisitDetails.date}</Text>
                    <Button
                        onPress={() => navigation.goBack(null)}
                        buttonText={'List View'}
                        buttonStyle={styles.buttonLayoutStyle}
                        textStyle={styles.buttonTextStyle}
                    />
                </View>
                <Text>Start Time : {VisitDetails.VisitTime}</Text>
                <View style={[genericStyles.flexDirectionRow, {paddingTop: 20}]}>
                    <Text style={[styles.tableDetails, genericStyles.textAlignCenter, {flex: 0.3}]}>Stores Visited</Text>
                    <Text style={[styles.tableDetails, genericStyles.textAlignCenter, {flex: 0.4}]}>Distance Travelled</Text>
                    <Text style={[styles.tableDetails, genericStyles.textAlignCenter,{flex: 0.3}]}>Time Spent</Text>
                </View>
                <View style={[genericStyles.flexDirectionRow, {paddingVertical: 5} ]}>
                    <Text style={[styles.tableDetails, genericStyles.textAlignCenter, {flex: 0.3}]}>{VisitDetails.storeVisited}</Text>
                    <Text style={[styles.tableDetails, genericStyles.textAlignCenter, {flex: 0.4}]}>{VisitDetails.distance}</Text>
                    <Text style={[styles.tableDetails, genericStyles.textAlignCenter, {flex: 0.3}]}>{VisitDetails.duration}</Text>
                </View>
                <MapView style={{flex: 1, marginVertical: 15}}
                initialRegion={{
                    latitude: markers[0]['latitude'],
                    longitude: markers[0]['longitude'],
                    latitudeDelta: 0.0922,
                    longitudeDelta: 0.0421,
                  }}
                   >
                        {
                            markers.map((markerObj, index) => (
                                <Marker
                                key={index}
                                coordinate={markerObj}
                                title={markerObj.title}
                                />
                            ))
                        }
                </MapView>
            </View>
        </SafeAreaView>
    )

}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.primaryText
    },
    buttonLayoutStyle: {
        width: 120,
        height: 35,
        backgroundColor: Colors.primaryHappyBlue6
    },
    buttonTextStyle: {
        color: Colors.primaryFarmlinkGreen,
        lineHeight: 15,
        fontSize: 10
    },
    tableDetails: {
        lineHeight: 15,
        fontSize: 12
    }
})


export default VisitMapScreenComponent