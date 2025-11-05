import { DefaultTheme } from 'react-native-paper'
import Color from 'react-native-material-color'
import { ToastAndroid, Alert, BackHandler } from 'react-native'
import Config from "react-native-config"
import { fetchBaseQuery } from '@reduxjs/toolkit/query/react'

import { FontFamily, FontSize, Colors } from '../config/constants'
import { color } from 'react-native-reanimated'
import _axios from 'axios'



export const rawBaseQuery = fetchBaseQuery({ baseUrl: `${Config.BASE_URL}` })
export const baseUrl = Config.BASE_URL
export const farmlinkBaseUrl = Config.FARMLINK_BASE_URL
export const axios = _axios




export const colors = {
  background: Color.WHITE,
  primary: Colors.primaryFarmlinkGreen,
  red: '#ff0000',
  black: '#000',
  white: '#fff',

  accent: Color.GREY[500],
  error: Colors.happyRed,
  selected: '#138283',

  border: Colors.formBorderColor,
  disabled: Colors.formBorderColor,
  placeholder: Colors.text4,
  text: Colors.text3,
  selected: Colors.primaryText
  // border: Colors.primaryFarmlinkGreen,
  // disabled: Colors.primaryFarmlinkGreen,
  // placeholder: Colors.primaryFarmlinkGreen,
  // text: Colors.primaryFarmlinkGreen
}

export const fonts = {
  fontFamilyNormal: FontFamily.Manrope,
  fontFamilySemiBold: FontFamily.ManropeSemiBold,
  fontFamilyBold: FontFamily.ManropeBold,
  fontSizeXS: 10,
  fontSizeS: 12,
  fontSizeM: 14,
  fontSizeL: 16,
  fontSizeXL: 18
}


export const routeToNameMapping = {
  GeoTagScreen: 'Geo-Tag',
  OrderList: 'Orders',
  ChangeLanguage: 'Language',
  CreateOrder: 'Create Order',
  CollectionList: 'Collection',
  // OutstandingScreen: 'Outstanding',
  PaymentCollectionScreen: 'Record Payment Collection',
  // Replacement: 'Replacement Request',
  // ReplacementEligibleOrder: 'Replacement Request',
  // RequestReplacement: 'Replacement Request',
  // CreateReplacementRequest: 'Replacement Request',
  ReplacementDetails: 'Replacement Request',
  SalesVisit: 'Sales Visit',
  VisitListScreen: 'Visit Management',
  Profile: 'My Profile',
  NotificationScreen: 'Notifications',
  NotificationDetail: 'Notifications',
  AddKycDetail: 'KYC Details',
  SalesVisitNewLead: 'New Prospect',
  RequestMarkdown: 'Markdown Request',
  EditMarkdown: 'Markdown Request',
  NewCreateOrder: 'Create Order',
  MyCart: 'Create Order',
  EditOrder: 'Edit Order',
  AddCustomer: 'Add Customer',
  OrderDetails: 'Order Details',
  SalesExecutiveItemWiseReportScreen: "Item Wise Sales Report",
  SalesExecutiveList: "Reporting Sales Executives"
}

export const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    ...colors
  },
  fonts: {
    ...DefaultTheme.fonts,
    ...fonts
  },
  //fontFamily: {...DefaultTheme.fonts.regular.fontFamily =  FontFamily.ManropeSemiBold} 
}

export const delay = (ms) => new Promise((res) => setTimeout(res, ms))

export const getDailyStatus = () => {

  /*
  Afternoon is from 12:01 PM to around 5:00 PM.
   Evening is from 5:01 PM to 8 PM, or around sunset.
   Night is from sunset to sunrise, so from 8:01 PM until 5:59 AM.
  * */

  const welcomeTypes = ['Good Morning!', 'Good Afternoon!', 'Good Evening!', 'Good Night!', 'Hello!']

  const hour = new Date().getHours()

  let IS_DAILY_STATUS_NIGHT = false
  let WELCOME_TEXT = ''

  if (hour >= 6 && hour < 12) {


    IS_DAILY_STATUS_NIGHT = false
    WELCOME_TEXT = welcomeTypes[0]


  } else if (hour >= 12 && hour <= 17) {
    IS_DAILY_STATUS_NIGHT = false;
    WELCOME_TEXT = welcomeTypes[1]
  } else if (hour > 17 && hour < 21) {
    IS_DAILY_STATUS_NIGHT = false
    WELCOME_TEXT = welcomeTypes[2]
  } else if (hour >= 21 || hour < 6) {
    IS_DAILY_STATUS_NIGHT = true;
    WELCOME_TEXT = welcomeTypes[3]
  } else {
    WELCOME_TEXT = welcomeTypes[4]
    return { WELCOME_TEXT }

  }

  return {
    IS_DAILY_STATUS_NIGHT,
    WELCOME_TEXT
  }
}

export const getInitialLetterOfName = (customerName) => {
  return customerName[0].toUpperCase()
}

export const getStatusBgColor = {
  Pending: Colors.beige_200,
  Approved: Colors.beige_100,
  Rejected: Colors.secondaryHappyPeach,
  Delivered: Colors.beige_100,
  Cancelled: Colors.secondaryHappyPeach,
  'Order Placed': Colors.beige_100,
  'Order Confirmed': Colors.beige_100,
  'In Transit': Colors.beige_200,
  Interested: Colors.beige_100,
  NotInterested: Colors.secondaryHappyPeach,
  'Return Initited': Colors.beige_200,
  'Return Scheduled': Colors.beige_200,
  'Return Completed': Colors.beige_100,
  Paid: Colors.beige_100
}

export const getStatusColor = {
  Pending: Colors.orange_200,
  Approved: Colors.secondaryHappyGreen,
  Rejected: Colors.red_200,
  Delivered: Colors.secondaryHappyGreen,
  Cancelled: Colors.red_200,
  'Order Placed': Colors.secondaryHappyGreen,
  'Order Confirmed': Colors.secondaryHappyGreen,
  'In Transit': Colors.orange_200,
  Interested: Colors.secondaryHappyGreen,
  NotInterested: Colors.red_200,
  'Return Initited': Colors.orange_200,
  'Return Scheduled': Colors.orange_200,
  'Return Completed': Colors.secondaryHappyGreen,
  Paid: Colors.secondaryHappyGreen,
}

export const getCustomerStatusBgColor = {
  Inactive: Colors.secondaryHappyPeach,
  Active: Colors.beige_100,
  TAU: Colors.beige_100
}

export const getCustomerStatusColor = {
  Inactive: Colors.red_200,
  Active: Colors.secondaryHappyGreen,
  TAU: Colors.secondaryHappyGreen
}

export const toastAndroid = (text, duration = ToastAndroid.LONG, position = ToastAndroid.TOP) => {
  return ToastAndroid.showWithGravityAndOffset(text, duration, position, 0, 100)
}


export const priceView = (value) => {
  let amount = 0
  if (typeof value === 'number' && !Number.isNaN(value) && !Number.isInteger(value)) {
    amount = value.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })
  } else {
    amount = value ? value.toLocaleString() : 0
  }
  return amount
}


export const checkTime = () => {
  let disablebutton = false
  // var currentTime = new Date().getHours()
  // if (currentTime > 22 || currentTime < 12) {
  //   disablebutton = true
  // }
  return disablebutton
}


export const handleError = (err, title = 'Something went wrong!') => {
  Alert.alert(
    title,
    err,
    [
      { text: 'Cancel', onPress: () => console.log('Cancel') },
      { text: 'OK', onPress: () => console.log('Ok') }
    ],
    { cancelable: false }
  )
}


export const throwAlert = (props) => {
  console.log(props)

  Alert.alert(
    props.title,
    props.message,
    [
      { text: 'OK', onPress: () => props.cb ? props.cb() : console.log('Cancel') }
      //{ text: 'OK', onPress: () => BackHandler.exitApp() }
    ],
    { cancelable: false }
  )
}


export const haversineDistance = (customerLatitude, customerLongitude, currentLatitude, currentLongitude) => {

  if (!customerLatitude || !customerLongitude) {
    return 'customer coordinates are missing'
  }

  if (!currentLatitude || !currentLongitude) {
    return 'SE coordinates are missing'
  }

  const R = 6371000; // Earth's radius in meters
  const toRadians = (deg) => deg * (Math.PI / 180);

  const dLat = toRadians(currentLatitude - customerLatitude);
  const dLon = toRadians(currentLongitude - customerLongitude);

  const a = Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(customerLatitude)) * Math.cos(toRadians(customerLongitude)) *
    Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.asin(Math.sqrt(a))

  const distance = R * c;

  return distance.toFixed(2)
}


export const validateVisitGeoCoordinates = (userInfo, marketPlaceSettings, geoLocation) => {
  if (Object.keys(marketPlaceSettings).length > 0 && marketPlaceSettings.visitGeoFencing === 1) {
    if ((!userInfo.location.longitude || !userInfo.location.latitude)) {
      if (marketPlaceSettings.allowVisitWithoutLocation === 1) {
        return 1
      } else {
        toastAndroid(marketPlaceSettings.visitErrorMessageWithoutLocation)
        return 0
      }
    }

    const distance = haversineDistance(userInfo.location.latitude, userInfo.location.longitude, geoLocation.latitude, geoLocation.longitude)
    console.log("distance------------------------------>", distance)
    if (distance > marketPlaceSettings.visitGeoAllowedDistance) {
      toastAndroid(marketPlaceSettings.visitGeoErrorMessage)
      return 0
    } else {
      return 1
    }
  }
  return 1
}

export const validateOrderGeoCoordinates = (userInfo, marketPlaceSettings, geoLocation) => {
  if (Object.keys(marketPlaceSettings).length > 0 && marketPlaceSettings.orderGeoFencing === 1) {
    if ((!userInfo.location.longitude || !userInfo.location.latitude)) {
      if (marketPlaceSettings.allowOrderWithoutLocation === 1) {
        return 1
      } else {
        toastAndroid(marketPlaceSettings.orderErrorMessageWithoutLocation)
        return 0
      }
    }
    const distance = haversineDistance(userInfo.location.latitude, userInfo.location.longitude, geoLocation.latitude, geoLocation.longitude)
    console.log("distance------------------------------>", distance)
    if (distance > marketPlaceSettings.orderGeoAllowedDistance) {
      toastAndroid(marketPlaceSettings.orderGeoErrorMessage)
      return 0
    } else {
      return 1
    }
  }
  return 1
}

export const getDateTimeAndAmPmFormat = () => {
  const now = new Date();
  const pad = (n) => n.toString().padStart(2, '0');

  let hours = now.getHours();
  const minutes = pad(now.getMinutes());
  const seconds = pad(now.getSeconds()); // 👈 Add seconds here
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;

  const day = pad(now.getDate());
  const month = pad(now.getMonth() + 1);
  const year = now.getFullYear();

  return `${day}-${month}-${year}_${pad(hours)}h-${minutes}m-${seconds}s_${ampm}`;
};
