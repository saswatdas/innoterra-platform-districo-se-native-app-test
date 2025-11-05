import React from 'react'
import { StyleSheet, KeyboardAvoidingView, View, ScrollView, Text, FlatList } from 'react-native'
import { Colors, FontFamily, FontSize } from "../../config/constants"
import Button from '../sub_components/Button'
import GeoTagInfoCard from '../card_components/GeoTagInfoCard'
import SamaaruReactNativeForm from '../InnoterraFormComponents/InnoterraReactNativeForm'
import Header from '../../containers/Header'
import { commonStyles } from '../../config/styles'
import InitialIcon from '../sub_components/InitialIcon'
import { getInitialLetterOfName, getStatusBgColor, getStatusColor } from '../../utils/general'
import LoadingIndicator from '../sub_components/LoadingIndicator'
import SvgImageViewer from '../sub_components/SvgImageViewer'
import NoOrderIcon from '../../assets/svg/no_order.svg'
import ListDocuments from '../Document'
import DateFilter from '../sub_components/DateFilter/DateFilter'
import StatusBar from '../sub_components/Statusbar'

const SalesVisitNewLeadScreenComponent = (props) => {

    const {
        geoLocationDetails,
        saveLocation,
        onSubmitReport,
        leadId,
        tabValue,
        visitList,
        switchTab,
        uiConfiguration,
        setFormControls,
        formControls,
        readOnly,
        loading,
        documentList,
        docError,
        buttonLoading,
        shareDocumentDetails,
        fetchMoreHistory,
        moreLoading,
        locationError
    } = props

    const renderFooter = () => (
        <View style={styles.footerText}>
            {moreLoading && <LoadingIndicator />}
        </View>
    )

    const VisitRow = ({ item, index }) => {
        return (
            <View style={styles.colLayout} key={index}>
                <View style={styles.rowLayout}>
                    <InitialIcon initials={getInitialLetterOfName(item.storeName)} />
                    <View style={styles.colPaddingLeft}>
                        <View style={styles.rowFlex}>
                            <Text style={styles.text1}>{item.storeName}</Text>
                            <Text style={styles.text2}>Visit: {item.dateOfVisit}</Text>
                        </View>
                        <View style={[styles.rowFlexEnd]}>
                            <Text style={styles.text2}>{item.purposeOfVisit}</Text>
                            <Text style={[styles.visitStatusText, { backgroundColor: getStatusBgColor[item.visitStatus], color: getStatusColor[item.visitStatus] }]}>{item.visitStatus}</Text>
                        </View>
                    </View>
                </View>
            </View>
        )
    }

    return (
        <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <StatusBar />
            <Header isNotDefault={true} />
            <View style={[styles.contentContainer]}>
                {
                    leadId && (
                        <View style={{ flexDirection: 'row', paddingTop: 24 }}>
                            <Button
                                onPress={() => switchTab('Profile')}
                                buttonText={'Profile'}
                                buttonStyle={[tabValue === 'Profile' ? styles.activeButtonLayout : styles.inActiveButtonLayout, { flex: 0.5 }]}
                                textStyle={tabValue === 'Profile' ? styles.buttonActiveText : styles.buttonInactiveText}
                            />
                            <Button
                                onPress={() => switchTab('Visits')}
                                buttonText={'Visits'}
                                buttonStyle={[tabValue === 'Visits' ? styles.activeButtonLayout : styles.inActiveButtonLayout, { flex: 0.5 }]}
                                textStyle={tabValue === 'Visits' ? styles.buttonActiveText : styles.buttonInactiveText}
                            />
                        </View>
                    )
                }
                {
                    (leadId && tabValue === 'Visits') ? (
                        <View style={{ paddingVertical: 24 }}>
                            <DateFilter />
                            {
                                loading ? <LoadingIndicator /> : (
                                    <FlatList
                                        data={visitList}
                                        showsVerticalScrollIndicator={false}
                                        renderItem={({ item, index }) => <VisitRow item={item} index={index} />}
                                        keyExtractor={(item, index) => index.toString()}
                                        onEndReached={fetchMoreHistory}
                                        onEndReachedThreshold={0.5}
                                        ListFooterComponent={renderFooter}
                                        contentContainerStyle={{ paddingBottom: 20 }}
                                        style={{ height: '95%' }}
                                        ListEmptyComponent={
                                            <View style={styles.noOrderBox}>
                                                <SvgImageViewer LocalIcon={NoOrderIcon} height={192} width={192} />
                                                <Text style={styles.noOrderText1}>No record found</Text>
                                                <Text style={styles.noOrderText2}>There is no order record found for the selected period.</Text>
                                            </View>
                                        } />
                                )
                            }
                        </View>
                    ) : (
                        <ScrollView showsVerticalScrollIndicator={false}>
                            {
                                loading ? <LoadingIndicator /> : (
                                    <View>
                                        <SamaaruReactNativeForm
                                            uiConfiguration={uiConfiguration}
                                            setFormControls={setFormControls}
                                            formControls={formControls}
                                            readOnly={readOnly} />
                                       
                                        <GeoTagInfoCard
                                            header="Note: Fetch your current location"
                                            geoLocationDetails={geoLocationDetails}
                                            saveLocation={saveLocation}
                                            showReFetchLocationButton={!readOnly}
                                            locationError={locationError}
                                        />
                                        {
                                            !readOnly &&
                                            <View style={{ marginBottom: 20 }}>
                                                <View>
                                                    <Text style={commonStyles.formSubHeader}>Add Picture</Text>
                                                </View>
                                                <ListDocuments
                                                    showDropDown={false}
                                                    cameraType={"capture"}
                                                    resizeImage
                                                    targetSizeMB={6}
                                                    shareDocumentDetails={shareDocumentDetails}
                                                    docError={docError} />
                                            </View>
                                        }
                                        {
                                            !readOnly &&
                                            <Button buttonText='Submit' onPress={() => onSubmitReport()} loading={buttonLoading} />
                                        }
                                    </View>
                                )
                            }
                        </ScrollView>
                    )
                }
            </View>
        </KeyboardAvoidingView>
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
        paddingLeft: 16,
        paddingRight: 16,
        paddingBottom: 24
    },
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
    activeButtonLayout: {
        borderRadius: 8,
        padding: 12,
        backgroundColor: Colors.primaryFarmlinkGreen
    },
    inActiveButtonLayout: {
        borderRadius: 8,
        padding: 12,
        backgroundColor: Colors.white2
    },
    buttonActiveText: {
        color: Colors.white2
    },
    buttonInactiveText: {
        color: Colors.primaryFarmlinkGreen
    },
    colLayout: {
        flex: 1,
        flexDirection: 'column',
        backgroundColor: Colors.happyBeige4,
        marginTop: 2,
        borderRadius: 20,
        padding: 20,
        paddingBottom: 15
    },
    rowLayout: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignContent: 'center'
    },
    colPaddingLeft: {
        flex: 1,
        flexDirection: 'row',
        paddingLeft: 15
    },
    rowFlex: {
        flex: 1.5,
        flexDirection: 'column',
        justifyContent: 'space-between',
        //backgroundColor:'yellow'
    },
    rowFlexEnd: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        //backgroundColor:'red'
    },
    text1: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 15,
        lineHeight: 20,
        color: Colors.textPrimary,
        fontStyle: 'normal',
        paddingBottom: 4
    },
    text2: {
        fontFamily: FontFamily.Manrope,
        fontSize: FontSize.body6_size,
        lineHeight: 16.5,
        color: Colors.primaryText
    },
    visitStatusText: {
        fontFamily: FontFamily.componentsButtonLarge,
        fontSize: 10,
        lineHeight: 12,
        color: Colors.primaryText,
        fontStyle: 'normal',
        padding: 5,
        borderRadius: 5
    },
    noOrderBox: {
        marginTop: 28,
        marginBottom: 32
    },
    noOrderText1: {
        marginTop: 46.84,
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: FontSize.Headline4_size,
        color: Colors.primaryText,
        lineHeight: 19.6,
        textAlign: 'center'
    },
    noOrderText2: {
        marginTop: 12,
        fontFamily: FontFamily.Manrope,
        fontSize: FontSize.body3_size,
        color: Colors.text3,
        lineHeight: 19.6,
        paddingHorizontal: 50,
        textAlign: 'center'
    }
});


export default SalesVisitNewLeadScreenComponent