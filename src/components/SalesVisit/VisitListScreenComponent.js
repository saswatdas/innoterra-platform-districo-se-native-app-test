import React from 'react'
import { StyleSheet, Text, View, Image, SafeAreaView, FlatList, TouchableOpacity, Linking, ScrollView } from 'react-native'
import { isToday } from 'date-fns'
import StatusBar from '../sub_components/Statusbar'

import { Colors, FontFamily } from "../../config/constants"
import { commonStyles, genericStyles } from "../../config/styles"
import { useDispatch } from "react-redux";
import Header from '../../containers/Header'
import Button from '../sub_components/Button'
import SvgImageViewer from '../sub_components/SvgImageViewer'
import NextIcon from '../../assets/svg/next.svg'
import { FloatingAction } from "react-native-floating-action"
import Icon from 'react-native-vector-icons/Ionicons'
import { useNavigation } from "@react-navigation/native"
import LoadingIndicator from '../sub_components/LoadingIndicator'
import { addSelectedCustomerForOrder } from "../../store/slices/customerSilce"
import { resetProductCategoryRoute } from "../../store/slices/productCategorySlice"
import { clearCart } from "../../store/slices/addToCartSlice"
import PopupModal from '../PopupModal'

import createOrderIcon from "../../assets/svg/createOrder.svg"
import callIcon from "../../assets/svg/call.svg"
import directionIcon from "../../assets/svg/direction.svg"
import popupProfileIcon from "../../assets/svg/popupProfile.svg"
import detailsIcon from "../../assets/svg/details.svg"
import { checkTime, toastAndroid } from '../../utils/general'


const VisitListScreenComponent = (props) => {

    const navigation = useNavigation()
    const dispatch = useDispatch();

    const {
        goBackFlow,
        fixedDateVisitList,
        lastWeekVisitList,
        onPressCard,
        selectedVisit,
        fixedDateObj,
        fetchNewData,
        fetchMoreHistory,
        loading,
        moreLoading,
        date,
        showHalfModal,
        setShowHalfModal
    } = props

    const googleMapOpenUrl = ({ latitude, longitude }) => {
        const latLng = `${latitude},${longitude}`;
        return `google.navigation:q=${latLng}`;
    }

    const existingCustomerActions = [
        {
            label: "Create Order",
            name: "create_order",
            icon: createOrderIcon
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
            label: "Visit Details",
            name: "view_details",
            icon: detailsIcon
        },
        {
            label: "Profile",
            name: "profile",
            icon: popupProfileIcon
        }
    ]

    const leadActions = [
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
            label: "Visit Details",
            name: "view_details",
            icon: detailsIcon
        }
    ]

    const onPressItem = (name) => {
        setShowHalfModal(false)
        switch (name) {
            case 'profile':
                navigation.navigate("CustomProfileTopTab", {
                    customerInfo: { ...selectedVisit, ...{ customerId: selectedVisit.id } }
                });
                break
            case 'call':
                Linking.openURL(`tel:${selectedVisit.businessPhoneNumber}`)
                break
            case 'create_order':
                const disablebutton = checkTime()
                if (disablebutton) {
                    toastAndroid("Order window is open from 12PM to 10PM")
                    break
                }
                dispatch(addSelectedCustomerForOrder({ ...selectedVisit, ...{ customerId: selectedVisit.id } }))
                dispatch(clearCart())
                dispatch(resetProductCategoryRoute())
                navigation.navigate('OrderStack', {
                    screen: 'NewCreateOrder',
                    params: {
                        isOrderEdit: false
                    }
                })
                break
            case 'view_details':
                navigation.navigate('VisitStack', {
                    screen: 'VisitDetails',
                    params: {
                        visitId: selectedVisit.visitId
                    }
                })
                break
            case 'direction':
                const latitude = selectedVisit.location.latitude
                const longitude = selectedVisit.location.longitude
                Linking.openURL(googleMapOpenUrl({ latitude, longitude }))
                break
            default:
                return state
        }
    }

    const Slide = ({ item, index }) => {
        return (
            <TouchableOpacity onPress={() => fetchNewData(item.visitDate)} key={index} style={styles.lastWeekRow}>
                <View style={genericStyles.rowCenterBetween}>
                    <Text style={styles.boldText}>{item.visitDate}</Text>
                    <SvgImageViewer LocalIcon={NextIcon} height={18} width={18} />
                </View>
                <View style={[genericStyles.flexDirectionRow, { paddingVertical: 10 }]}>
                    <Text style={[styles.boldText, genericStyles.textAlignCenter, { flex: 0.31 }]}>Stores Visited</Text>
                    <Text style={[styles.boldText, genericStyles.textAlignCenter, { flex: 0.45 }]}>Distance Covered</Text>
                    <Text style={[styles.boldText, genericStyles.textAlignCenter, { flex: 0.24 }]}>Duration</Text>
                </View>
                <View style={[genericStyles.flexDirectionRow]}>
                    <Text style={[genericStyles.textAlignCenter, styles.normalTextStyle, { flex: 0.31 }]}>{item.storesVisited}</Text>
                    <Text style={[genericStyles.textAlignCenter, styles.normalTextStyle, { flex: 0.45 }]}>{item.totalDistance ? parseFloat(item.totalDistance).toFixed(2) : 0}</Text>
                    <Text style={[genericStyles.textAlignCenter, styles.normalTextStyle, { flex: 0.24 }]}>{item.duration}</Text>
                </View>
            </TouchableOpacity>
        )
    }

    const renderFooter = () => (
        <View style={styles.footerText}>
            {moreLoading && <LoadingIndicator />}
        </View>
    )

    const renderHeader = () => (
        <>
            <View style={[genericStyles.rowCenterBetween, genericStyles.Padding_b_10]}>
                {
                    isToday(new Date(date)) ? <Text style={styles.subHeadingBoldBlack}>Today Visits</Text> : <Text style={styles.subHeadingBold}>{date} Visit(s)</Text>
                }

                {/* <Button
                                onPress={() => navigation.navigate('VisitMapView', {visitDetails: fixedDateObj})}
                                buttonText={'Map View'}
                                buttonStyle={styles.buttonLayoutStyle}
                                textStyle={styles.buttonTextStyle}
                                disabled={true}
                            /> */}
            </View>
            {fixedDateVisitList && fixedDateVisitList.length > 0 ?
                fixedDateVisitList.map((item, index) => {
                    return (
                        <TouchableOpacity onPress={() => onPressCard(item)} key={index} style={[styles.dateFilterRow]}>
                            <View style={[genericStyles.flexDirectionRow, { alignItems: 'center' }]}>
                                <View style={styles.halfWidthFlex}>
                                    <Text style={styles.boldText}>{item.storeName}</Text>
                                </View>
                                <View style={styles.halfWidthFlex}>
                                    <Text style={styles.normalTextStyle}>Visit Time {item.visitTime}</Text>
                                </View>
                            </View>
                            <View style={[genericStyles.flexDirectionRow, { paddingVertical: 5, alignItems: 'center' }]}>
                                <View style={styles.halfWidthFlex}>
                                    <Text style={styles.boldText}>Purpose</Text>
                                </View>
                                <View style={styles.halfWidthFlex}>
                                    <Text style={styles.normalTextStyle}>{item.myReason != null ? (item.purposeOfVisit && item.purposeOfVisit.length) ? item.purposeOfVisit.concat(", ", item.myReason) : item.myReason : item.purposeOfVisit}</Text>
                                </View>
                            </View>
                            <View style={[genericStyles.flexDirectionRow, { alignItems: 'center' }]}>
                                <View style={styles.halfWidthFlex}>
                                    <Text style={styles.boldText}>Distance</Text>
                                </View>
                                <View style={styles.halfWidthFlex}>
                                    <Text style={styles.normalTextStyle}>{item.distance}</Text>
                                </View>
                            </View>
                        </TouchableOpacity>
                    )
                }) : <Text>No Data to Display</Text>
            }
            <View style={genericStyles.Padding_bt_12}>
                <Text style={styles.subHeadingBold}>Past Visits</Text>
            </View>
        </>
    )

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar backgroundColor={Colors.primaryFarmlinkGreen} barStyle='dark-content' />
            <Header isNotDefault={goBackFlow} visitFlow={true} />
            <View style={[commonStyles.contentContainer]}>
                {
                    loading ?
                        <LoadingIndicator /> :
                        <FlatList
                            data={lastWeekVisitList}
                            showsVerticalScrollIndicator={false}
                            renderItem={({ item, index }) => <Slide item={item} index={index} />}
                            keyExtractor={(item, index) => index.toString()}
                            onEndReached={fetchMoreHistory}
                            ListHeaderComponent={renderHeader}
                            onEndReachedThreshold={0.5}
                            ListFooterComponent={renderFooter}
                            contentContainerStyle={{ paddingBottom: 10 }}
                            style={{ height: '95%' }}
                            ListEmptyComponent={
                                <View style={{ paddingBottom: 30 }}>
                                    <Text>No Data to Display</Text>
                                </View>
                            } />
                }
            </View>
            {
                showHalfModal &&
                <PopupModal
                    showHalfModal={showHalfModal}
                    setShowHalfModal={setShowHalfModal}
                    options={selectedVisit.visitType === 'Lead' ? leadActions : existingCustomerActions}
                    onPressOption={onPressItem}
                />
            }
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
    boldText: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 12,
        color: Colors.primaryText
    },
    halfWidthFlex: {
        flex: 0.5
    },
    dateFilterRow: {
        //borderWidth:0.5, 
        padding: 15,
        borderRadius: 20,
        marginVertical: 4,
        backgroundColor: Colors.cardBase
    },
    lastWeekRow: {
        //borderWidth:0.5, 
        padding: 15,
        borderRadius: 20,
        marginVertical: 4,
        backgroundColor: Colors.cardBase
    },
    normalTextStyle: {
        fontFamily: FontFamily.Manrope,
        fontSize: 13,
        lineHeight: 15,
        color: Colors.textPrimary
    },
    subHeadingBold: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 16,
        lineHeight: 26,
        color: Colors.primaryText
    },
})


export default VisitListScreenComponent