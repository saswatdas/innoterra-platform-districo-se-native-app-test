import React, { useState } from 'react'
import { StyleSheet, Text, View, Image, ScrollView, KeyboardAvoidingView, FlatList } from 'react-native'
import { commonStyles } from '../../config/styles'
import Modal from 'react-native-modals'

import Button from '../sub_components/Button'
import Header from '../../containers/Header'
import { Colors, FontFamily } from "../../config/constants"
import SamaaruReactNativeForm from '../InnoterraFormComponents/InnoterraReactNativeForm'
import LocationIcon from '../../assets/svg/location_blue.svg'
import GeoTagInfoCard from '../card_components/GeoTagInfoCard'
import ListDocuments from '../Document'
import LoadingIndicator from '../sub_components/LoadingIndicator'


const AddCustomerScreenComponent = (props) => {

    const {
        uiConfiguration,
        setFormControls,
        formControls,
        onSave,
        readOnly,
        geoLocation,
        saveLocation,
        loading
    } = props

    console.log('formControls', formControls)

    return (
        <ScrollView showsVerticalScrollIndicator={false}>
            {
                loading ? <LoadingIndicator /> :
                    <>
                        <SamaaruReactNativeForm
                            uiConfiguration={uiConfiguration}
                            setFormControls={setFormControls}
                            formControls={formControls}
                            readOnly={readOnly} />

                        <Text style={commonStyles.subHeadingBoldBlack}>Business Location</Text>

                        <GeoTagInfoCard
                            geoLocationDetails={geoLocation}
                            header='Note: Fetch your current location'
                            headerTextStyle={styles.note}
                            saveLocation={saveLocation} />

                        <View style={styles.rowFlexStyle}>
                            <Button
                                buttonText='Save'
                                buttonStyle={styles.buttonLayoutStyle}
                                onPress={onSave} />
                        </View>
                    </>
            }
        </ScrollView>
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
        paddingLeft: 16,
        paddingRight: 16,
        paddingBottom: 24
    },
    note: {
        fontSize: 11,
        fontFamily: FontFamily.Manrope,
        lineHeight: 16,
        color: Colors.text4
    },
    rowFlexStyle: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 20
    },
    buttonLayoutStyle: {
        height: 48,
        width: 200,
        alignItems: 'center'
    },
    rowFlexSpaceStyle: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        //marginBottom: 20 
    }
});


export default AddCustomerScreenComponent