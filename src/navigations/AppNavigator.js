import * as React from 'react';
import { View } from 'react-native'
import { NavigationContainer } from '@react-navigation/native'
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { isReadyRef, navigationRef } from './RootNavigation';

import SplashScreen from '../containers/onBoarding/SplashScreen'
import OnBoardSwiper from '../containers/onBoarding/OnBoardSwiper'
import MobileNumber from '../containers/onBoarding/MobileNumber'
import MobileNumber2 from '../containers/onBoarding/MobileNumber2'
import OtpInputScreen from '../containers/onBoarding/OtpInputScreen'
import DrawerNavigator from './DrawerNavigator'


// import DocumentHandler from '../containers/DocumentHandler';
// import Location from '../components/sub_components/Location'
// import GeoTagScreen from '../containers/GeoTag/GeoTagScreen'
// import ChangeLanguage from '../containers/Language/ChangeLanguage'
// import LanguageSelection from '../containers/Language/LanguageSelection'
// import Offline from '../containers/Offline'



import PhoneNotRegistered from '../components/PhoneNotRegistered'
import PhoneAlreadyLoggedIn from '../components/PhoneAlreadyLoggedIn'

import NotificationScreen from '../containers/Notifications/NotificationListScreen'
import NotificationDetail from '../containers/Notifications/NotificationDetailScreen'

import RequestMarkdown from '../containers/Order/RequestMarkdownScreen'
import EditMarkdownScreen from '../containers/Order/EditMarkdownScreen'
import MarkdownSuccessfulScreen from '../containers/Order/MarkdownSuccessfulScreen'
import SalesExecutiveListScreen from '../containers/SalesExecutive/SalesExecutiveListScreen'
import SalesExecutiveItemWiseReportScreen from '../containers/SalesExecutive/SalesExecutiveItemWiseReportScreen'
import SalesExecutiveASMScreen from '../containers/SalesExecutive/SalesExecutiveASMScreen'
// Outstanding payment collection
import OutstandingPaymentCollectionScreen from '../containers/Collection/OutstandingPaymentCollectionScreen'



const Stack = createNativeStackNavigator()

const SafeAreaWrapper = ({ children }) => {
  const insets = useSafeAreaInsets()

  return (
    <View
      style={{
        flex: 1,
        paddingBottom: insets.bottom
      }}
    >
      {children}
    </View>
  )
}

const AppNavigator = () => (
  <SafeAreaProvider>
    <SafeAreaWrapper>
      <NavigationContainer
        ref={navigationRef}
        onReady={() => {
          isReadyRef.current = true
        }}
      >
        <Stack.Navigator
          screenOptions={{
            headerShown: false
          }}
        >
          <Stack.Screen name="SplashScreen" component={SplashScreen} />
          <Stack.Screen name="OnBoardSwiper" component={OnBoardSwiper} />
          <Stack.Screen name="MobileNumber" component={MobileNumber} />
          <Stack.Screen name="MobileNumber2" component={MobileNumber2} />
          <Stack.Screen name="OtpInputScreen" component={OtpInputScreen} />
          <Stack.Screen name="SalesExecutiveASMScreen" component={SalesExecutiveASMScreen} />
          <Stack.Screen name="SalesExecutiveList" component={SalesExecutiveListScreen} />
          <Stack.Screen name="SalesExecutiveItemWiseReportScreen" component={SalesExecutiveItemWiseReportScreen} />
          <Stack.Screen name="HomeTabs" component={DrawerNavigator} />
          <Stack.Screen name="OutstandingPaymentCollection" component={OutstandingPaymentCollectionScreen} />
        </Stack.Navigator>




        {/* <Drawer.Navigator drawerContent={props => <DrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
      }}>

      <Stack.Screen name="Camera" component={DocumentHandler} />
      <Stack.Screen name="Location" component={Location} />
      <Stack.Screen name="GeoTagScreen" component={GeoTagScreen} />
      <Stack.Screen name="ChangeLanguage" component={ChangeLanguage} />
      <Drawer.Screen name="LanguageSelection" component={LanguageSelection} />
      <Drawer.Screen name="Offline" component={Offline} />
      <Drawer.Screen name="PhoneAlreadyLoggedIn" component={PhoneAlreadyLoggedIn} />
      <Drawer.Screen name="PhoneNotRegistered" component={PhoneNotRegistered} />
      <Drawer.Screen name="NotificationScreen" component={NotificationScreen} />
      <Drawer.Screen name="NotificationDetail" component={NotificationDetail} />
      <Drawer.Screen name="RequestMarkdown" component={RequestMarkdown} />
      <Drawer.Screen name="EditMarkdown" component={EditMarkdownScreen} />
      <Drawer.Screen name="MarkdownSuccessful" component={MarkdownSuccessfulScreen} />

    </Drawer.Navigator> */}
      </NavigationContainer>
    </SafeAreaWrapper>
  </SafeAreaProvider>
);

export default AppNavigator;
