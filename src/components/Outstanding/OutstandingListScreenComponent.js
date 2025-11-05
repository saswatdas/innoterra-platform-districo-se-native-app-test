import React from 'react'
import { StyleSheet, Text, View, Linking, SafeAreaView, FlatList, TouchableOpacity } from 'react-native'

import { Colors, FontFamily, Margin } from "../../config/constants";
import Button from '../sub_components/Button'
import SvgImageViewer from '../sub_components/SvgImageViewer'

import Search from '../../assets/svg/search.svg'
import successMark from '../../assets/svg/green_mark.svg'
import ordersIcon from '../../assets/svg/ordersIcon.svg'
import { commonStyles } from '../../config/styles';
import { FloatingAction } from "react-native-floating-action"
import Icon from 'react-native-vector-icons/Ionicons'
import InitialIcon from '../sub_components/InitialIcon'
import { getInitialLetterOfName } from '../../utils/general'
import LoadingIndicator from '../sub_components/LoadingIndicator';
import colors from '../../config/colors';
import collectionIcon from '../../assets/svg/vector.svg'
import SearchBar from '../sub_components/SearchBar'
import { priceView } from '../../utils/general';
import PopupModal from '../PopupModal';

import callIcon from "../../assets/svg/call.svg"
import recordCollcetionIcon from "../../assets/svg/recordCollection.svg"

const actions = [
    {
        label: "Record Collection",
        name: "record_collection",
        icon: recordCollcetionIcon
    },
    {
        label: "Call",
        name: "call",
        icon: callIcon
    }
]

const OutstandingListScreenComponent = (props) => {
    const {
        ButtonText1,
        navigateToPaymentCollection,
        onPressCard,
        selectedCustomer,
        loading,
        outstandingData,
        searchCustomer,
        ShowSearchResult,
        ButtonText2,
        searchData,
        setSearchData,
        searchView,
        ShowAllCustomer,
        searchLoading,
        showHalfModal,
        setShowHalfModal
    } = props

    const onPressItem = (name) => {
        setShowHalfModal(false)
        switch (name) {
            case 'record_collection':
                navigateToPaymentCollection(selectedCustomer.outstandingAmount, selectedCustomer.storeName)
                break
            case 'call':
                Linking.openURL(`tel:${selectedCustomer.businessPhoneNumber}`)
                break
            default:
                return state
        }
    }

    const Slide = ({ item, selectedCustomer, onPressCard }) => {
        //onPress={() => onPressCard(item)}
        return (
            <TouchableOpacity style={[styles.columnLayoutStyle]}>
                <View style={styles.rowLayoutStyle}>
                    <View style={styles.centerAlignSelf}>
                        <InitialIcon initials={getInitialLetterOfName(item.storeName)} />
                    </View>
                    <View style={styles.midColumnLayout}>
                        <View style={styles.rowAlignFlexEnd}>
                            <Text style={styles.text1}>{item.storeName}</Text>
                            {
                                item.kycStatus === "Verified" &&
                                <SvgImageViewer LocalIcon={successMark} height={18} width={18} />
                            }
                        </View>
                        <Text style={styles.textStyle}>Outstanding from {item.paymentPendingDate}</Text>
                    </View>
                    <View style={{ paddingLeft: 8, alignItems: 'center', marginTop: 8 }}>
                        <Text style={styles.text1}>{"₹ " + priceView(item.outstandingAmount)}</Text>
                        {
                            item.collect &&
                            <View style={{ flexDirection: 'row' }}>
                                <SvgImageViewer LocalIcon={collectionIcon} height={15} width={15} />
                                <Text style={[styles.textStyle, { color: colors.dangerRed, fontWeight: 'bold', paddingLeft: 3 }]}>Collect</Text>
                            </View>
                        }
                    </View>
                </View>
            </TouchableOpacity>
        )
    }

    return (
        <SafeAreaView style={[styles.contentContainer]}>
            {
                loading ? <LoadingIndicator /> :
                    <>
                        <View style={styles.headText}>
                            <Text style={commonStyles.Heading}>Total Outstanding</Text>
                        </View>
                        <View style={styles.filterBox}>
                            <View style={styles.iconBox}>
                                <SvgImageViewer LocalIcon={ordersIcon} height={40} width={40} />
                            </View>
                            <View style={styles.textBoxLayout1}>
                                <View style={styles.textBoxLayout2}>
                                    <Text style={commonStyles.listTotalAmountTextStyle}>₹ {outstandingData.totalOutstanding ? priceView(outstandingData.totalOutstanding) : 0}</Text>
                                    <Text style={commonStyles.listTotalLengthTextStyle}>No. of customers: {outstandingData.totalCustomerCount}</Text>
                                </View>
                            </View>
                        </View>
                        <View style={styles.paddingStyle}>
                            <SearchBar
                                searchPlaceholderText={ButtonText2}
                                apiFunction={searchCustomer}
                                searchData={searchData}
                                setSearchData={setSearchData}
                                onClickAction={ShowSearchResult}
                                searchLoading={searchLoading}
                            />
                        </View>
                        <FlatList
                            data={outstandingData.outstandingPayments}
                            showsVerticalScrollIndicator={false}
                            renderItem={({ item }) => <Slide item={item} onPressCard={onPressCard} selectedCustomer={selectedCustomer} />}
                            keyExtractor={(item, index) => index.toString()}
                            ListFooterComponent={searchView ? (
                                <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 10 }}>
                                    <Button
                                        buttonText="Show All Outstandings"
                                        buttonStyle={styles.AllViewbuttonLayoutStyle}
                                        textStyle={styles.buttonTextStyle}
                                        onPress={ShowAllCustomer}
                                    />
                                </View>
                            ) : <View />}
                        />
                        {
                            showHalfModal &&
                            <PopupModal
                                showHalfModal={showHalfModal}
                                setShowHalfModal={setShowHalfModal}
                                options={actions}
                            //onPressOption={onPressItem}
                            />
                        }
                    </>
            }
        </SafeAreaView>
    )

}




const styles = StyleSheet.create({
    contentContainer: {
        flex: 1,
        backgroundColor: Colors.white100,
        borderTopRightRadius: 24,
        borderTopLeftRadius: 24,
        paddingLeft: 16,
        paddingRight: 16
    },
    headText: {
        paddingTop: 15,
        paddingBottom: 12
    },
    filterBox: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    iconBox: {
        backgroundColor: Colors.turmeric3,
        padding: 10,
        borderRadius: 16
    },
    textBoxLayout1: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    textBoxLayout2: {
        flexDirection: 'column',
        marginLeft: Margin.m_sm
    },
    paddingStyle: {
        paddingBottom: 32,
        paddingTop: 20
    },
    columnLayoutStyle: {
        flex: 1,
        flexDirection: 'column',
        backgroundColor: Colors.cardBase,
        marginVertical: 3,
        borderRadius: 20,
        padding: 16
    },
    text1: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 15,
        lineHeight: 18,
        color: Colors.textPrimary,
        paddingRight: 5
    },
    textStyle: {
        fontFamily: FontFamily.Manrope,
        fontSize: 10,
        lineHeight: 15,
        color: Colors.primaryText,
        paddingVertical: 5,
        borderRadius: 5
    },
    button1Style: {
        height: 48,
        paddingLeft: 15,
        backgroundColor: Colors.primaryHappyBlue6,
        justifyContent: 'flex-start',
        borderRadius: 15
    },
    button1TextStyle: {
        color: Colors.primaryFarmlinkGreen,
        fontSize: 14,
        paddingLeft: 10
    },
    rowLayoutStyle: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'flex-start'
    },
    centerAlignSelf: {
        alignSelf: 'center'
    },
    midColumnLayout: {
        flex: 1,
        flexDirection: 'column',
        marginHorizontal: 8
    },
    rowAlignFlexEnd: {
        flexDirection: 'row',
        flex: 1,
        alignItems: 'flex-end'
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
});


export default OutstandingListScreenComponent