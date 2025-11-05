import React from 'react'
import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity, FlatList } from 'react-native'
import Header from '../../containers/Header'
import { Colors, FontFamily, FontSize, Margin } from "../../config/constants"
import LoadingIndicator from '../sub_components/LoadingIndicator'
import NoOrderIcon from '../../assets/svg/no_order.svg'
import SvgImageViewer from '../sub_components/SvgImageViewer'
import InitialIcon from '../sub_components/InitialIcon'
import { getInitialLetterOfName, getStatusBgColor, getStatusColor } from '../../utils/general'
import StatusBar from '../sub_components/Statusbar'
import SearchBar from '../sub_components/SearchBar'
import Button from '../sub_components/Button'
import { priceView } from '../../utils/general'

const ReplacementEligibleOrderScreenComponent = (props) => {

    const { 
        orderList,
        count,
        typeOfRequest = 'Return',
        requestNewReplacement,
        loading,
        searchData,
        setSearchData,
        searchOrder,
        searchLoading,
        showSearchResult,
        searchView,
        fetchReturnReplacementEligibleData
     } = props

    const EligibleOrderRow = ({ item, onPressCall, index }) => {
        return (
            <View style={[styles.colLayout]} key={index}>
                <TouchableOpacity onPress={() => onPressCall(item)} >
                    <View style={styles.rowLayout}>
                        <InitialIcon initials={getInitialLetterOfName(item.storeName)} />
                        <View style={styles.colPaddingLeft}>
                            <View style={styles.rowFlex}>
                                <Text style={styles.text1}>{item.customerName ? item.customerName : item.storeName}</Text>
                                {
                                    item.orderId ?
                                        <Text style={styles.text2}>{'Order ID: ' + item.orderId}</Text>
                                        : null
                                }
                                {
                                    item.deliveryDate ?
                                        <Text style={styles.text2}>{'Delivery Date: ' + item.deliveryDate}</Text>
                                        : null
                                }
                            </View>
                            <View style={styles.rowFlexEnd}>
                                <View style={{ flexDirection: 'row' }}>
                                    <Text style={styles.text1}>{"\u20B9" + " "}</Text>
                                    {
                                        item.orderAmount &&
                                        <Text style={styles.text1}>{priceView(item.orderAmount)}</Text>
                                    }
                                </View>
                                {
                                    item.orderStatus ? (
                                        <Text style={[styles.orderStatusText, { backgroundColor: getStatusBgColor[item.orderStatus], color: getStatusColor[item.orderStatus] }]}>{item.orderStatus}</Text>
                                    ) : null
                                }
                            </View>
                        </View>
                    </View>
                </TouchableOpacity>
            </View>
        )
    }

    const renderFooter = () => {
        return (
            searchView && (
                <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 10 }}>
                    <Button
                        buttonText="Show All Orders"
                        buttonStyle={styles.AllViewbuttonLayoutStyle}
                        textStyle={styles.buttonTextStyle}
                        onPress={() => fetchReturnReplacementEligibleData()} />
                </View>
            )
        )
    }

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar />
            <Header isNotDefault={true} header={typeOfRequest + " Request"} />
            <View style={[styles.contentContainer]}>
                {
                    loading ? <LoadingIndicator />
                        : <>
                            <View style={{ paddingVertical: 16 }}>
                                <Text style={styles.headerStyle}>Eligible Orders</Text>
                                <View style={{paddingTop: 20}}>
                                    <SearchBar
                                    searchPlaceholderText={"Search for Order"}
                                    apiFunction={searchOrder}
                                    searchData={searchData}
                                    setSearchData={setSearchData}
                                    onClickAction={showSearchResult}
                                    searchLoading={searchLoading}/>
                                </View>
                                <Text style={styles.listHeaderStyle}>Found {count} return eligible orders</Text>
                            </View>

                            <FlatList
                                data={orderList}
                                showsVerticalScrollIndicator={false}
                                renderItem={({ item, index }) => <EligibleOrderRow item={item} index={index} onPressCall={requestNewReplacement} />}
                                keyExtractor={(item, index) => index.toString()}
                                ListFooterComponent={renderFooter()}
                                contentContainerStyle={{ paddingBottom: 20 }}
                                style={{ height: '95%' }}
                                ListEmptyComponent={() => {
                                    return (
                                        <View style={styles.noOrderBox}>
                                            <SvgImageViewer LocalIcon={NoOrderIcon} height={192} width={192} />
                                            <Text style={styles.noOrderText1}>No record found</Text>
                                            <Text style={styles.noOrderText2}>There is no order record found for the selected type. </Text>
                                        </View>
                                    )
                                }} />
                        </>
                }
            </View>
        </SafeAreaView>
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
        paddingHorizontal: 16
    },
    headerStyle: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: FontSize.headline3_size,
        color: Colors.primaryText,
        lineHeight: 28
    },
    subHeaderStyle: {
        paddingTop: 5,
        fontFamily: FontFamily.Manrope,
        fontSize: FontSize.body5_size,
        color: Colors.primaryText,
        lineHeight: 16.8
    },
    listHeaderStyle: {
        paddingTop: 20,
        fontFamily: FontFamily.Manrope,
        fontSize: FontSize.body3_size,
        color: Colors.primaryText,
        lineHeight: 19.6
    },
    orderStatusText: {
        fontFamily: FontFamily.ManropeBold,
        fontSize: 14,
        color: Colors.green_200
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
    orderStatusText: {
        fontFamily: FontFamily.componentsButtonLarge,
        fontSize: 10,
        lineHeight: 12,
        color: Colors.primaryText,
        fontStyle: 'normal',
        padding: 5,
        borderRadius: 5
    },
    colLayout: {
        flex: 1,
        flexDirection: 'column',
        backgroundColor: Colors.cardBase,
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
    AllViewbuttonLayoutStyle: {
        height: 40,
        width: 150,
        backgroundColor: Colors.primaryHappyBlue6,
    },
    buttonTextStyle: {
        color: Colors.primaryFarmlinkGreen,
        lineHeight: 15,
        fontSize: 10,
    }
});

export default ReplacementEligibleOrderScreenComponent
