import React from 'react'
import { StyleSheet, Text, View} from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'
import StatusBar from '../sub_components/Statusbar'
import { Colors, FontFamily, FontSize } from "../../config/constants"
import Button from '../sub_components/Button'
import Camera from '../sub_components/Camera'
import GeoTagInfoCard from '../card_components/GeoTagInfoCard'
import SvgImageViewer from '../sub_components/SvgImageViewer'
import SearchBar from '../sub_components/SearchBar'
import GeoTagAddress from '../card_components/GeoTagAddressCard'
import SamaaruReactNativeForm from '../InnoterraFormComponents/InnoterraReactNativeForm'
import Header from '../../containers/Header'
import { commonStyles } from '../../config/styles'
import LoadingIndicator from '../sub_components/LoadingIndicator'

const SalesVisitDetailsScreenComponent = (props) => {

    const { 
        userInfo, 
        visitDetails, 
        geoLocationDetails,
        puropseReason, 
        uiConfiguration, 
        setFormControls, 
        formControls, 
        readOnly, 
        loading 
    } = props

    return (
        <View style={styles.container}>
            <StatusBar />
            <Header isNotDefault header={visitDetails.storeName} subHeader={visitDetails.visitDate}/>
            <View style={[commonStyles.contentContainer]}>
            <ScrollView showsVerticalScrollIndicator={false} >
                {
                    loading ? <LoadingIndicator/>:
                    <View style={[styles.contentContainer]}>
                    <Text style={[commonStyles.formSubHeader, {paddingBottom: 10}]}>{visitDetails.visitType === 'Lead' ? 'Lead' : 'Customer'} Address</Text>
                    <GeoTagAddress userInfo={visitDetails} changeFlag={false} />
                    {
                        visitDetails?.purpose != 'Interested' &&
                        <>
                        <Text style={[commonStyles.formSubHeader, {paddingBottom: 10}]}>Purpose of Visit</Text>
                        <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
                            {
                                puropseReason && puropseReason.length>0 && puropseReason.map((item, index)=> {
                                    return(
                                        <View key={index} style={styles.purposeLayout}>
                                            <Text style={styles.purposeTextStyle}>{item}</Text>
                                        </View>
                                    )
                                })
                            }
                        </View>
                        </>
                    }
                    {
                        visitDetails.visitType === 'Lead' &&
                            <>
                                <Text style={[commonStyles.formSubHeader, {paddingVertical: 10}]}>Visit Status</Text>
                                <SamaaruReactNativeForm
                                uiConfiguration={uiConfiguration}
                                setFormControls={setFormControls}
                                formControls={formControls}
                                readOnly={readOnly}/>
                            </>
                    }
                    {/* <Text style={[commonStyles.formSubHeader, {paddingVertical: 10}]}>Pictures</Text>
                    {
                        documents && documents.length > 0 && documents.map((item, index)=> {
                            return (
                                <View key={index} style={[{ minHeight: 200, backgroundColor: Colors.white100, minHeight: 200 }]}>
                                  <View style={[styles.previewMultipleImageIcon, { position: 'relative' }]}>
                                    <Image
                                      style={{ width: 146, height: 146}}
                                      source={require('../../assets/images/login_new.png')}
                                    />
                          
                                  </View>
                                </View>
                              )
                        })
                    } */}
                    {/* <FlatList
                    data={documents}
                    renderItem={({ item, index }) => <ImagePreview item={item} index={index} />}
                    keyExtractor={(item, index) => item + index.toString()}
                  /> */}

                    <View style={styles.marginStyle}>
                    <Text style={commonStyles.formSubHeader}>Visit Location</Text>
                    <GeoTagInfoCard geoLocationDetails={geoLocationDetails} showReFetchLocationButton={false} /> 
                    </View>
                </View>
                }
            </ScrollView>
            </View>
        </View>
    )

}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.primaryText
    },
    previewMultipleImageIcon: {
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical: 40,
        marginHorizontal: 20
      },
    purposeLayout: {
        paddingVertical: 8,
        paddingHorizontal: 8,
        borderRadius: 8,
        borderWidth: 1,
        marginRight: 8,
        marginBottom: 8,
        backgroundColor: Colors.primaryText
    },
    purposeTextStyle: {
        fontFamily: FontFamily.Manrope,
        fontSize: 13,
        lineHeight: 15,
        color: '#fff',
    },
    marginStyle: { 
        marginTop:20, 
    },
    fieldHeader: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: FontSize.headline5_size,
        color: Colors.primaryText,
        lineHeight: 18,
        paddingVertical: 10
    },
});


export default SalesVisitDetailsScreenComponent