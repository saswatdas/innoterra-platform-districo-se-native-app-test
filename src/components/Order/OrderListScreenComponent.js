import React from 'react'
import { StyleSheet, Text, View, Switch, SafeAreaView, FlatList, Linking } from 'react-native'
import { useNavigation } from "@react-navigation/native"
import { useDispatch, useSelector } from 'react-redux'
import StatusBar from '../sub_components/Statusbar'
import Header from '../../containers/Header'
import LoadingIndicator from '../sub_components/LoadingIndicator'
import { Colors, FontFamily, FontSize, Margin } from "../../config/constants"

import SearchBar from '../sub_components/SearchBar'
import SvgImageViewer from '../sub_components/SvgImageViewer'
import CustomFilter from '../sub_components/CustomFilter'
import Modal from 'react-native-modals'

import NoOrderIcon from '../../assets/svg/no_order.svg'
import OrderListCard from '../card_components/OrderListCard'
import { commonStyles } from '../../config/styles'
import Button from '../sub_components/Button'
import SamaaruReactNativeForm from '../InnoterraFormComponents/InnoterraReactNativeForm'
import { clearSelectedCustomerForOrder, addSelectedCustomerForOrder } from '../../store/slices/customerSilce'
import { clearEditCart, addSelectedOrder } from '../../store/slices/orderSlice'
import PopupModal from '../PopupModal'

import callIcon from "../../assets/svg/call.svg"
import viewOrderIcon from "../../assets/svg/viewOrder.svg"
import editOrderICon from "../../assets/svg/editOrder.svg"
import cancelOrder from "../../assets/svg/cancelOrder.svg"
import markDownIcon from "../../assets/svg/markdown.svg"
import { checkTime, toastAndroid } from '../../utils/general'

const placedAction = [
    {
        label: "View Order",
        name: "view_order",
        icon: viewOrderIcon
    },
    {
        label: "Edit Order",
        name: "edit_order",
        icon: editOrderICon
    },
    {
        label: "Call",
        name: "call",
        icon: callIcon
    },
    {
        label: "Cancel Order",
        name: "cancel_order",
        icon: cancelOrder,
    }
]

const commonAction = [
    {
        label: "View Order",
        name: "view_order",
        icon: viewOrderIcon
    },
    {
        label: "Call",
        name: "call",
        icon: callIcon
    }
]

const shippedAction = [
    {
        label: "View Order",
        name: "view_order",
        icon: viewOrderIcon
    },
    {
        label: "Call",
        name: "call",
        icon: callIcon
    },
    // {
    //     label: "Mark Down",
    //     name: "markdown",
    //     icon: markDownIcon
    // }
]

const OrderListScreenComponent = (props) => {
    const {
        ButtonText2,
        ButtonText5,
        orderList,
        filterView,
        onPressCard,
        selectedOrder,
        filters,
        changeFilter,
        loading,
        initateNewOrder,
        showModel,
        setShowModel,
        Confirm,
        Cancel,
        uiConfiguration,
        setFormControls,
        formControls,
        readOnly,
        buttonLoading,
        moreLoading,
        fetchMoreOrders,
        searchOrder,
        searchData,
        setSearchData,
        searchLoading,
        showSearchResult,
        searchView,
        showHalfModal,
        setShowHalfModal
    } = props

    const navigation = useNavigation()
    const dispatch = useDispatch()

    const getActionList = (status, paymentType) => {
        if(paymentType === 'Cash') {
            if (['Placed'].includes(status)) {
                return placedAction
            } else if (['Shipped'].includes(status)) {
                return shippedAction
            } else {
                return commonAction
            }
        } else {
            return commonAction
        }
    }

    const onPressItem = (name) => {
        setShowHalfModal(false)
        const disablebutton = checkTime()
        switch (name) {
            case 'markdown':
                dispatch(addSelectedOrder(selectedOrder))
                navigation.navigate('RequestMarkdown', {
                    order: selectedOrder
                })
                break
            case 'call':
                Linking.openURL(`tel:${selectedOrder.businessPhoneNumber}`)
                break
            case 'edit_order':
                if (disablebutton) {
                    toastAndroid("Order window is open from 12PM to 10PM")
                    break
                }
                //dispatch(clearSelectedCustomerForOrder())
                dispatch(addSelectedOrder(selectedOrder))
                //dispatch(addSelectedCustomerForOrder(selectedOrder))
                dispatch(clearEditCart())
                navigation.navigate('EditOrder', { order: selectedOrder })
                break
            case 'view_order':
                //dispatch(clearSelectedCustomerForOrder(selectedCustomer))
                dispatch(addSelectedOrder(selectedOrder))
                // dispatch(addSelectedCustomerForOrder(selectedCustomer))
                dispatch(clearEditCart())
                navigation.navigate('OrderDetails')
                break
            case 'cancel_order':
                if (disablebutton) {
                    toastAndroid("Order window is open from 12PM to 10PM")
                    break
                }
                setShowModel(true)
                break
            default:
                return state
        }
    }

    const renderFooter = () => {
        return (
            searchView ? (
                <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 10 }}>
                    <Button
                        buttonText="Show All Orders"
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

    const getOrderView = (orderList) => {
        return (
            <View style={styles.listEnd}>
                <View style={styles.paddingStyle}>
                    <SearchBar
                        searchPlaceholderText={ButtonText2}
                        apiFunction={searchOrder}
                        searchData={searchData}
                        setSearchData={setSearchData}
                        onClickAction={showSearchResult}
                        searchLoading={searchLoading}
                    />
                    {
                        filters && filters.length && !searchView ? (
                            <CustomFilter
                                data={filters}
                                onSelect={(value) => changeFilter(value)}
                            />
                        ) : null
                    }
                </View>
                {
                    loading ? (
                        <LoadingIndicator />
                    ) : (
                        <FlatList
                            data={orderList}
                            showsVerticalScrollIndicator={false}
                            renderItem={({ item, index }) => <OrderListCard item={item} index={index} onPressCard={onPressCard} selectedCustomer={selectedOrder} />}
                            keyExtractor={(item, index) => index.toString()}
                            onEndReached={fetchMoreOrders}
                            onEndReachedThreshold={0.5}
                            ListFooterComponent={renderFooter()}
                            ListFooterComponentStyle={{ height: filterView ? 150 : 130 }}
                            contentContainerStyle={{ paddingBottom: 20 }}
                            style={{ height: '95%' }}
                            ListEmptyComponent={() => {
                                return (
                                    <View style={styles.noOrderBox}>
                                        <SvgImageViewer LocalIcon={NoOrderIcon} height={192} width={192} />
                                        <Text style={styles.noOrderText1}>No record found</Text>
                                        <Text style={styles.noOrderText2}>There is no order record found for the selected type. </Text>
                                        {/* <Button
                                            buttonText={ButtonText5}
                                            onPress={initateNewOrder} /> */}
                                        {/* <View style={styles.noOrderButtonBox}>
                                            <Text style={styles.noOrderButtonText}>{ButtonText5}</Text>
                                        </View> */}
                                    </View>
                                )
                            }}
                        />
                    )
                }
                <Modal
                    visible={showModel}
                    rounded={true}
                    modalStyle={{ width: 300, backgroundColor: Colors.white100, borderColor: Colors.formBorderColor, borderWidth: 1, borderRadius: 13, padding: 10 }}
                    containerStyle={{}}
                    hasOverlay={true}
                    modalTitle={<Text style={[styles.ModalText, { textAlign: 'center', fontWeight: 'bold', paddingTop: 8 }]}>Cancel Order</Text>}>
                    <View style={{ borderColor: Colors.formBorderColor }}>
                        <View style={{ padding: 16 }}>
                            <Text style={[styles.ModalText, { textAlign: 'center' }]}>Are you sure about cancelling this order?</Text>
                            <Text style={[styles.ModalText, { textAlign: 'center' }]}>It will discard your order forever.</Text>
                        </View>
                        <View style={{ flexDirection: 'row' }}>
                            <SamaaruReactNativeForm
                                uiConfiguration={uiConfiguration}
                                setFormControls={setFormControls}
                                formControls={formControls}
                                readOnly={readOnly} />
                        </View>
                        <View style={{ flexDirection: 'row' }}>
                            <Button
                                onPress={() => Confirm()}
                                buttonText={'Confirm'}
                                buttonStyle={[commonStyles.activeButtonLayout, { flex: 0.5 }]}
                                textStyle={[commonStyles.buttonActiveText]}
                                loading={buttonLoading}
                                disabled={buttonLoading}
                            />
                            <Button
                                onPress={() => Cancel()}
                                buttonText={'Cancel'}
                                buttonStyle={[commonStyles.inActiveButtonLayout, { flex: 0.5 }]}
                                textStyle={[commonStyles.buttonInactiveText]}
                            />
                        </View>
                    </View>
                </Modal>

            </View>
        )
    }

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar />
            <Header isNotDefault={true} />
            <View style={[styles.contentContainer]}>
                <View style={styles.headText}>
                    <Text style={commonStyles.Heading}>{filterView ? "Today" : "All Orders"}</Text>
                </View>
                {
                    getOrderView(orderList)
                }
                {
                    showHalfModal &&
                    <PopupModal
                        showHalfModal={showHalfModal}
                        setShowHalfModal={setShowHalfModal}
                        options={getActionList(selectedOrder.orderStatus, selectedOrder.paymentType)}
                        onPressOption={onPressItem}
                    />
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
        //paddingBottom: 24,
        paddingLeft: 16,
        paddingRight: 16
    },
    image: {
        height: 50,
        width: 143
    },
    headText: {
        paddingTop: 15,
        paddingBottom: 12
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
    noOrderButtonBox: {
        marginTop: 32,
        height: 48,
        borderRadius: 30,
        backgroundColor: '#243282',
        marginHorizontal: 45
    },
    noOrderButtonText: {
        textAlign: 'center',
        color: '#FFFFFF',
        lineHeight: 16.8,
        paddingVertical: 15.5,
        fontSize: FontSize.size_xs,
        fontFamily: FontFamily.Manrope
    },
    filterBox: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    iconBox: {
        backgroundColor: Colors.happyYellow3,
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
    textBoxLayout3: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    textBoxText3: {
        fontSize: FontSize.body5_size,
        lineHeight: 16.8,
        color: Colors.text3,
        fontFamily: FontFamily.Manrope
    },
    listEnd: {
        marginBottom: 80
    },
    paddingStyle: {
        paddingBottom: 32,
        paddingTop: 20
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
    }
});

export default OrderListScreenComponent