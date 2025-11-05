import React, { useState, useEffect } from "react"
import {
  StyleSheet,
  Text,
  View,
  Image,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  Linking,
} from "react-native"
import { useNavigation } from "@react-navigation/native"
import { useDispatch, useSelector } from "react-redux"
import { FloatingAction } from "react-native-floating-action"
import Icon from "react-native-vector-icons/Ionicons"

import { Colors, FontFamily } from "../../config/constants"
import { commonStyles } from "../../config/styles"
import StatusBar from "../sub_components/Statusbar"

import Header from "../../containers/Header"
import Button from "../sub_components/Button"
import SearchBar from "../sub_components/SearchBar"
import CustomFilter from "../sub_components/CustomFilter"
import LoadingIndicator from "../sub_components/LoadingIndicator"

import SvgImageViewer from "../sub_components/SvgImageViewer"
import successMark from "../../assets/svg/green_mark.svg"
import AddCustomer from "../../assets/svg/add_customer.svg"

import Slide from "./CustomerList"
import { toastAndroid, checkTime } from "../../utils/general"
import { addSelectedCustomerForOrder } from "../../store/slices/customerSilce"
import { resetProductCategoryRoute } from "../../store/slices/productCategorySlice"
import { clearCart } from "../../store/slices/addToCartSlice"
import { clearFreqentProduct } from '../../store/slices/commonOrderSlice'
import PopupModal from '../PopupModal'
import CategoryFilter from '../sub_components/CategoryFilter'

import recordVisitIcon from "../../assets/svg/recordVisit.svg"
import createOrderIcon from "../../assets/svg/createOrder.svg"
import callIcon from "../../assets/svg/call.svg"
import directionIcon from "../../assets/svg/direction.svg"
import popupProfileIcon from "../../assets/svg/popupProfile.svg"
import completeKycIcon from "../../assets/svg/completeKyc.svg"
// import qrPaymentIcon from "../../assets/svg/qrPayment.svg"
import upiIcon from "../../assets/svg/upiIcon.svg"




const otherSegmentType = [
  {
    label: "Record Visit",
    name: "record_visit",
    icon: recordVisitIcon
  },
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
    label: "Profile",
    name: "profile",
    icon: popupProfileIcon
  }
]

const otherSegmentTypeWithoutKyc = [
  {
    label: "Record Visit",
    name: "record_visit",
    icon: recordVisitIcon
  },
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
    label: "Profile",
    name: "profile",
    icon: popupProfileIcon
  },
  {
    label: "Complete KYC",
    name: "complete_kyc",
    icon: completeKycIcon,
  }
]

const deactivatedCustomers = [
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
    label: "Profile",
    name: "profile",
    icon: popupProfileIcon
  }
]

const upi_qr = {
  label: "Collect Payment",
  name: "collect_payment",
  icon: upiIcon
}



const CustomerScreenComponent = (props) => {
  const {
    option,
    setOption,
    ButtonText,
    ButtonText2,
    filterData,
    filters,
    onPressCard,
    selectedCustomer,
    loading,
    searchCustomer,
    searchData,
    searchView,
    showSearchResult,
    ShowAllCustomer,
    searchLoading,
    showHalfModal,
    setShowHalfModal,
    subFilters,
    onSelectSubFilter,
    subOption,
    setSearchData
  } = props
  // console.log('selectedCustomer', selectedCustomer)
  // Create fresh options arrays every render
  const deactivatedOptions = [
    ...deactivatedCustomers,
    ...(selectedCustomer?.upiQRCodeStatus === 1 && selectedCustomer?.upiQRCode ? [upi_qr] : [])
  ];

  const withoutKycOptions = [
    ...otherSegmentTypeWithoutKyc,
    ...(selectedCustomer?.upiQRCodeStatus === 1 && selectedCustomer?.upiQRCode ? [upi_qr] : [])
  ];

  const withKycOptions = [
    ...otherSegmentType,
    ...(selectedCustomer?.upiQRCodeStatus === 1 && selectedCustomer?.upiQRCode ? [upi_qr] : [])
  ];


  const navigation = useNavigation()
  const dispatch = useDispatch()

  const googleMapOpenUrl = ({ latitude, longitude }) => {
    const latLng = `${latitude},${longitude}`
    return `google.navigation:q=${latLng}`
  }

  const onPressItem = (name) => {
    setShowHalfModal(false)
    switch (name) {
      case "profile":
        console.log("customerObj:-", selectedCustomer)


        navigation.navigate("CustomProfileTopTab", {

          customerInfo: selectedCustomer

        })

        break
      case "direction":
        if (
          selectedCustomer?.location?.latitude &&
          selectedCustomer?.location?.longitude
        ) {
          const latitude = selectedCustomer.location.latitude
          const longitude = selectedCustomer.location.longitude

          Linking.openURL(googleMapOpenUrl({ latitude, longitude }))
        } else {
          toastAndroid("Loaction information is missing")
        }
        break
      case "call":
        if (selectedCustomer?.businessPhoneNumber) {
          const phoneNumber = selectedCustomer.businessPhoneNumber
          Linking.openURL(`tel:${phoneNumber}`)
        } else {
          toastAndroid("Contact information is missing")
        }
        break
      case "create_order":
        const disablebutton = checkTime()
        if (disablebutton) {
          toastAndroid("Order window is open from 12PM to 10PM")
          break
        }
        dispatch(addSelectedCustomerForOrder(selectedCustomer))
        dispatch(resetProductCategoryRoute())
        dispatch(clearCart())
        dispatch(clearFreqentProduct())
        navigation.navigate("OrderStack", { screen: "NewCreateOrder", params: { isOrderEdit: false } })
        break
      case "complete_kyc":
        navigation.navigate("AddKycDetail", {
          storeName: selectedCustomer.storeName,
          customerId: selectedCustomer.customerId,
          isAddCustomer: false
        }
        )
        break
      case "record_visit":
        navigation.navigate("VisitStack", { screen: "SalesVisit", params: { customer: selectedCustomer } })
        break
      case "collect_payment":
        navigation.navigate("OutstandingPaymentCollection", {
          customer: selectedCustomer
        }
        )
        break
      default:
        return state
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar />
      <Header />
      <View style={[commonStyles.contentContainer]}>
        <View style={commonStyles.rowFlexSpaceStyle}>
          <Text style={commonStyles.Heading}>My Customers</Text>
          <Button
            onPress={() => {
              navigation.navigate("AddCustomer", { screenProps: null })
            }}
            buttonText={ButtonText}
            buttonStyle={styles.buttonLayoutStyle}
            textStyle={styles.buttonTextStyle}
            LocalIcon={AddCustomer}
          />
        </View>
        {
          <>
            <SearchBar
              searchPlaceholderText={ButtonText2}
              apiFunction={searchCustomer}
              searchData={searchData}
              onClickAction={showSearchResult}
              searchLoading={searchLoading}
              setSearchData={setSearchData}
            />
            {
              !searchView && (
                <View style={styles.filterView}>
                  <CustomFilter
                    data={filters}
                    onSelect={(value) => setOption(value)}
                    option={option}
                  />
                </View>
              )
            }
            {
              !searchView && option === "Active" && subFilters && subFilters.length ? (
                <CategoryFilter
                  data={subFilters}
                  onSelect={(value) => onSelectSubFilter(value)}
                  defaultValue={false}
                  selectedOption={subOption}
                />
              ) : null
            }
            {
              loading ? (
                <LoadingIndicator />
              ) : (
                <>
                  <View style={styles.marginBottomStyle}>
                    <Text>No. of Customer: {filterData.length}</Text>
                  </View>
                  <FlatList
                    data={filterData}
                    showsVerticalScrollIndicator={false}
                    renderItem={({ item }) => (
                      <Slide
                        item={item}
                        onPressCard={onPressCard}
                        selectedCustomer={selectedCustomer}
                      />
                    )}
                    keyExtractor={(item, index) => index.toString()}
                    ListFooterComponent={searchView ?
                      <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 10 }}>
                        <Button
                          buttonText="Show All Customer"
                          buttonStyle={styles.AllViewbuttonLayoutStyle}
                          textStyle={styles.buttonTextStyle}
                          onPress={ShowAllCustomer}
                        />
                      </View> : <View />}
                    contentContainerStyle={{ paddingBottom: 20 }}
                    style={{ height: "95%" }}
                  />

                  <PopupModal
                    showHalfModal={showHalfModal}
                    setShowHalfModal={setShowHalfModal}
                    options={showHalfModal && selectedCustomer?.segmentType === "Deactivated" ? deactivatedOptions : (selectedCustomer?.kycStatus !== "Unverified" ? withoutKycOptions : withKycOptions)}
                    onPressOption={onPressItem}
                  />
                </>
              )
            }
          </>
        }
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primaryText,
  },
  buttonLayoutStyle: {
    width: 120,
    height: 35,
    backgroundColor: Colors.primaryHappyBlue6,
  },
  buttonTextStyle: {
    color: Colors.primaryFarmlinkGreen,
    lineHeight: 15,
    fontSize: 10,
  },
  marginBottomStyle: {
    marginBottom: 12,
    marginTop: 20,
  },
  actionButtonIcon: {
    fontSize: 20,
    height: 22,
    color: "white",
    borderColor: "#3498db",
  },
  filterView: {
    marginTop: 20,
  },
  AllViewbuttonLayoutStyle: {
    height: 35,
    width: 120,
    backgroundColor: Colors.primaryHappyBlue6,
  },
})

export default CustomerScreenComponent
