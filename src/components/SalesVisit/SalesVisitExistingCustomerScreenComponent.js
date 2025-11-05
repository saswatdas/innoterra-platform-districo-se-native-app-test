import React from 'react'
import { StyleSheet, Text, View, Pressable } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'
import { commonStyles } from '../../config/styles'
import { Colors, FontFamily, FontSize } from "../../config/constants"
import Button from '../sub_components/Button'
import GeoTagInfoCard from '../card_components/GeoTagInfoCard'
import SvgImageViewer from '../sub_components/SvgImageViewer'
import SearchBar from '../sub_components/SearchBar'
import GeoTagAddress from '../card_components/GeoTagAddressCard'
import SamaaruReactNativeForm from '../InnoterraFormComponents/InnoterraReactNativeForm'
import ListDocuments from '../Document'
import LoadingIndicator from '../sub_components/LoadingIndicator'

const SalesVisitExistingCustomerScreenComponent = (props) => {

    const {
        geoLocationDetails,
        ButtonText,
        userInfo,
        saveLocation,
        onSubmitReport,
        uiConfiguration,
        setFormControls,
        formControls,
        readOnly,
        loading,
        searchCustomer,
        searchData,
        setSearchData,
        setSearchResult,
        searchLoading,
        docError,
        shareDocumentDetails,
        buttonLoading,
        isCustomerSelected,
        locationError
    } = props

    return (
        <ScrollView showsVerticalScrollIndicator={false} >
            <View style={[styles.contentContainer]}>
                {
                    loading ? <LoadingIndicator /> :
                        <View>
                            {
                                !userInfo ?
                                    <SearchBar
                                        searchPlaceholderText={ButtonText}
                                        apiFunction={searchCustomer}
                                        searchData={searchData}
                                        setSearchData={setSearchData}
                                        onClickAction={setSearchResult}
                                        searchLoading={searchLoading}
                                    /> :
                                    <View>
                                        <Text style={styles.fieldHeader}>Look for customer name you are at</Text>
                                        <GeoTagAddress
                                            userInfo={userInfo}
                                            apiFunction={searchCustomer}
                                            searchData={searchData}
                                            onClickAction={setSearchResult}
                                            searchLoading={searchLoading} />
                                    </View>
                            }
                            {!!isCustomerSelected && <Text style={{ paddingLeft: 5, paddingTop: 10, color: Colors.error }}>Customer is Mandatory</Text>}
                            <SamaaruReactNativeForm
                                uiConfiguration={uiConfiguration}
                                setFormControls={setFormControls}
                                formControls={formControls}
                                readOnly={readOnly} />
                            <Text style={commonStyles.formSubHeader}>Add Picture</Text>
                            <ListDocuments
                                showDropDown={false}
                                cameraType={"capture"}
                                resizeImage
                                targetSizeMB={6}
                                shareDocumentDetails={shareDocumentDetails}
                                docError={docError}
                                docErrorMsg={"Please select only one image/file"}
                            />

                            <View style={styles.marginStyle}>
                                <GeoTagInfoCard
                                    geoLocationDetails={geoLocationDetails}
                                    saveLocation={saveLocation}
                                    header={'Location'}
                                    headerTextStyle={commonStyles.formSubHeader}
                                    locationError={locationError} />
                            </View>
                            <Button
                                buttonText='Submit report'
                                onPress={() => onSubmitReport()}
                                loading={buttonLoading}
                                disabled={buttonLoading}
                            />
                        </View>
                }
            </View>
        </ScrollView>
    )

}


const styles = StyleSheet.create({
    fieldHeader: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: FontSize.headline5_size,
        color: Colors.primaryText,
        lineHeight: 18,
        paddingVertical: 8
    },
    lableHeader: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: FontSize.headline5_size,
        color: Colors.primaryText,
        lineHeight: 18
    },
    contentContainer: {
        flex: 1,
        backgroundColor: Colors.white100,
        borderTopRightRadius: 24,
        borderTopLeftRadius: 24,
        paddingTop: 24,
        paddingBottom: 25,
        paddingLeft: 1,
        paddingRight: 1,
        marginBottom: 150
    },
    marginStyle: {
        marginTop: 20
    }
});


export default SalesVisitExistingCustomerScreenComponent