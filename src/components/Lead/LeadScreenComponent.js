import React from 'react'
import { StyleSheet, Text, View, Linking, KeyboardAvoidingView, FlatList, TouchableOpacity } from 'react-native'
import StatusBar from '../sub_components/Statusbar'
import { commonStyles, genericStyles } from "../../config/styles"
import { Colors, FontFamily, FontSize } from "../../config/constants"
import SamaaruReactNativeForm from '../InnoterraFormComponents/InnoterraReactNativeForm'
import Modal from 'react-native-modals'
import Button from '../sub_components/Button'
import Header from '../../containers/Header'
import AddCustomer from '../../assets/svg/add_customer.svg'
import SearchBar from '../sub_components/SearchBar'
import LeadListCard from '../card_components/LeadListCard'
import { FloatingAction } from "react-native-floating-action"
import Icon from 'react-native-vector-icons/Ionicons'
import LoadingIndicator from '../sub_components/LoadingIndicator'
import SvgImageViewer from '../sub_components/SvgImageViewer'
import NoOrderIcon from '../../assets/svg/no_order.svg'
import PopupModal from '../PopupModal'

import recordVisitIcon from "../../assets/svg/recordVisit.svg"
import callIcon from "../../assets/svg/call.svg"
import directionIcon from "../../assets/svg/direction.svg"
import onBoardIcon from "../../assets/svg/onboard.svg"
import dropIcon from "../../assets/svg/drop.svg"
import detailsIcon from "../../assets/svg/details.svg"
import reOpenIcon from "../../assets/svg/reopen.svg" 

const LeadScreenComponent = (props) => {

    const {
        tabValue,
        filters,
        leadList,
        onPressCard,
        selectedLead,
        showModel,
        dropLeadOption,
        cancelAction,
        confirmAction,
        navigation,
        addProspect,
        loading,
        buttonLoading,
        moreLoading,
        searchLead,
        searchData,
        setSearchData,
        searchLoading,
        showSearchResult,
        searchView,
        changeFilter,
        fetchMoreLeads,
        uiConfiguration,
        setFormControls,
        formControls,
        readOnly,
        reOpenAction,
        totalLeads,
        showHalfModal,
        setShowHalfModal
    } = props

    const googleMapOpenUrl = ({ latitude, longitude }) => {
        const latLng = `${latitude},${longitude}`;
        return `google.navigation:q=${latLng}`;
    }

    const openActions = [
        {
            label: "Record Visit",
            name: "record_visit",
            icon: recordVisitIcon
        },
        {
            label: "Call",
            name: "call",
            icon: callIcon
        },
        {
            label: "Direction",
            name: "direction",
            icon: directionIcon
        },
        {
            label: "Onboard",
            name: "onboard",
            icon: onBoardIcon
        },
        {
            label: "Drop",
            name: "Drop",
            icon: dropIcon
        },
        {
            label: "Details",
            name: "details",
            icon: detailsIcon
        }
    ]

    const convertedAction = [
        {
            label: "Call",
            name: "call",
            icon: callIcon
        },
        {
            label: "Direction",
            name: "direction",
            icon: directionIcon
        },
        {
            label: "Details",
            name: "details",
            icon: detailsIcon
        }
    ]

    const notInterestedOrInvalid = [
        {
            label: "Call",
            name: "call",
            icon: callIcon
        },
        {
            label: "Details",
            name: "dropLeadDetails",
            icon: detailsIcon
        },
        {
            label: "Re-Open",
            name: "reOpen",
            icon: reOpenIcon
        }
    ]

    const onPressItem = (name) => {
        setShowHalfModal(false)
        switch (name) {
            case 'record_visit':
                console.log("customerObj:-", selectedLead)
                navigation.navigate('VisitStack', {
                    screen: 'SalesVisit',
                    params: {
                        tabValue: 'Lead',
                        customer: selectedLead
                    }
                })
                break
            case 'call':
                Linking.openURL(`tel:${selectedLead.businessPhoneNumber}`)
                break
            case 'direction':
                Linking.openURL(googleMapOpenUrl(selectedLead.location))
                break
            case 'details':
                navigation.navigate('SalesVisitNewLead', {
                    readOnly: true,
                    tabView: true,
                    leadId: selectedLead.leadId
                })
                break
            case 'dropLeadDetails':
                navigation.navigate('SalesVisitNewLead', {
                    readOnly: true,
                    tabView: true,
                    leadId: selectedLead.leadId
                })
                break
            case 'onboard':
                console.log("customerObj:-", selectedLead)
                navigation.navigate("AddCustomer", {
                    screenProps: selectedLead
                })
                break
            case 'Drop':
                dropLeadOption()
                break
            case 'reOpen':
                reOpenAction()
                break
            default:
                return state
        }
    }

    const getActionList = () => {
        if (tabValue === 'Open') {
            return (openActions)
        } else if (tabValue === 'Onboarded') {
            return (convertedAction)
        } else {
            return (notInterestedOrInvalid)
        }
    }

    const renderFooter = () => {
        return (
            searchView ? (
                <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 10 }}>
                    <Button
                        buttonText="Show All Leads"
                        buttonStyle={styles.AllViewbuttonLayoutStyle}
                        textStyle={styles.buttonTextStyle}
                        onPress={() => changeFilter(filters[0].value)} />
                </View>
            ) : (
                <View>
                    {moreLoading && <LoadingIndicator />}
                </View>
            )
        )
    }

    const GetNormalFilter = ({ item }) => {
        return (
            <TouchableOpacity onPress={() => changeFilter(item.value)} style={[tabValue === item.value ? commonStyles.activeButtonLayout : commonStyles.inActiveButtonLayout, { flex: 0.3, paddingHorizontal: 16, marginRight: 8 }]}>
                <Text style={[tabValue === item.value ? commonStyles.buttonActiveText : commonStyles.buttonInactiveText, { textAlign: 'center' }]}>{item.value}</Text>
            </TouchableOpacity>
        )
    }

    return (
        <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <StatusBar backgroundColor={Colors.primaryFarmlinkGreen} barStyle='dark-content' />
            <Header />
            <View style={[styles.contentContainer]}>
                <View style={[genericStyles.rowCenterBetween, genericStyles.Padding_b_20]}>
                    <Text style={commonStyles.Heading}>My Leads</Text>
                    <Button
                        onPress={addProspect}
                        buttonText={'New Prospect'}
                        buttonStyle={styles.buttonLayoutStyle}
                        textStyle={styles.buttonTextStyle}
                        LocalIcon={AddCustomer} />
                </View>
                <SearchBar
                    searchPlaceholderText={'Search For Lead'}
                    apiFunction={searchLead}
                    searchData={searchData}
                    setSearchData={setSearchData}
                    onClickAction={showSearchResult}
                    searchLoading={searchLoading} />
                <View style={{ flexDirection: 'row', marginVertical: 15 }}>
                    <FlatList
                        data={filters}
                        renderItem={({ item }) => <GetNormalFilter item={item} />}
                        keyExtractor={(item, index) => index.toString()}
                        horizontal
                        showsHorizontalScrollIndicator={false} />
                </View>
                {
                    leadList && leadList.length !== 0 &&
                    <Text style={[commonStyles.subHeading, { paddingBottom: 12 }]}>{`No of Leads: ${totalLeads}`}</Text>
                }
                {
                    loading ?
                        <LoadingIndicator /> :
                        <FlatList
                            data={leadList}
                            showsVerticalScrollIndicator={false}
                            renderItem={({ item, index }) => <LeadListCard item={item} index={index} onPressCard={onPressCard} selectedLead={selectedLead} type={tabValue} />}
                            keyExtractor={(item, index) => index.toString()}
                            onEndReached={fetchMoreLeads}
                            onEndReachedThreshold={0.5}
                            ListFooterComponent={renderFooter()}
                            style={{ height: '100%' }}
                            ListEmptyComponent={() => {
                                return (
                                    <View style={styles.noOrderBox}>
                                        <SvgImageViewer LocalIcon={NoOrderIcon} height={192} width={192} />
                                        <Text style={styles.noOrderText1}>No record found</Text>
                                        <Text style={styles.noOrderText2}>There is no leads record found for the selected type. </Text>
                                    </View>
                                )
                            }}
                        />
                }
                {
                    showHalfModal &&
                    <PopupModal
                        showHalfModal={showHalfModal}
                        setShowHalfModal={setShowHalfModal}
                        options={getActionList()}
                        onPressOption={onPressItem}
                    />
                }
                <Modal
                    visible={showModel}
                    rounded={true}
                    modalStyle={{ width: 300, backgroundColor: Colors.white100, borderColor: Colors.formBorderColor, borderWidth: 1, borderRadius: 13, padding: 10 }}
                    containerStyle={{}}
                    hasOverlay={true}
                    modalTitle={<Text style={[styles.ModalText, { textAlign: 'center', paddingTop: 8 }]}>Alert</Text>}>
                    <View style={{ borderColor: Colors.formBorderColor }}>
                        <View style={{ padding: 16 }}>
                            <Text style={[styles.ModalText, { textAlign: 'center' }]}>Are you sure to drop this lead?</Text>
                            <Text style={[styles.ModalText, { textAlign: 'center' }]}>This action cannot be recovered.</Text>
                        </View>
                        <View style={{ flexDirection: 'row' }}>
                            <SamaaruReactNativeForm
                                uiConfiguration={uiConfiguration}
                                setFormControls={setFormControls}
                                formControls={formControls}
                                readOnly={readOnly} />
                        </View>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>

                            <Button
                                onPress={() => cancelAction()}
                                buttonText={'Cancel'}
                                buttonStyle={[styles.inActiveButtonLayout, { flex: 0.47 }]}
                                textStyle={[styles.buttonInactiveText, styles.modalbuttonTextStyle]}
                            />
                            <Button
                                onPress={() => confirmAction()}
                                buttonText={'Confirm'}
                                buttonStyle={[styles.activeButtonLayout, { flex: 0.47 }]}
                                textStyle={[styles.buttonActiveText, styles.modalbuttonTextStyle]}
                                loading={buttonLoading}
                            />
                        </View>
                    </View>
                </Modal>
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
        paddingTop: 24,
        paddingLeft: 16,
        paddingRight: 16,
        paddingBottom: 10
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
    ModalText: {
        fontSize: 14,
        color: Colors.primaryText,
        fontFamily: FontFamily.ManropeSemiBold,
        lineHeight: 20
    },
    modalbuttonTextStyle: {
        fontSize: 14,
        fontFamily: FontFamily.ManropeBold,
    },
    AllViewbuttonLayoutStyle: {
        height: 40,
        width: 150,
        backgroundColor: Colors.primaryHappyBlue6,
    },
    buttonTextStyle: {
        color: Colors.primaryFarmlinkGreen,
        lineHeight: 15,
        fontSize: 10,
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
        marginVertical: 12,
        fontFamily: FontFamily.Manrope,
        fontSize: FontSize.body3_size,
        color: Colors.text3,
        lineHeight: 19.6,
        paddingHorizontal: 50,
        textAlign: 'center'
    }
})

export default LeadScreenComponent