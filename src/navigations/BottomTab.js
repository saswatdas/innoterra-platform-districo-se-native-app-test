import React from 'react'
import { View } from 'react-native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { createDrawerNavigator } from '@react-navigation/drawer'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Colors } from '../config/constants'
import {
  LeadScreen,
  VisitListScreen,
  CustomerScreen,
  HomeScreen,
} from '../containers/bottonTabScreens'
import DrawerContent from '../containers/DrawerContent'


import SvgImageViewer from '../components/sub_components/SvgImageViewer'

import HomeActive from '../assets/svg/home.svg'
import HomeInActive from '../assets/svg/home_inactive.svg'

import Customer from '../assets/svg/customer.svg'
import CustomerActive from '../assets/svg/customer_active.svg'

import visitTabIcon from '../assets/svg/visitTabIcon.svg'
import visitTabIconActive from '../assets/svg/visitTabIconActive.svg'

import QuickLinks from '../assets/svg/leadIcon.svg'
import QuicklinksActive from '../assets/svg/leadIconActive.svg'


import OrderStack from './OrderNavigator'


const BottomTabs = createBottomTabNavigator()
const Drawer = createDrawerNavigator()

export default () => {
  const insets = useSafeAreaInsets()
  return (

    <BottomTabs.Navigator
      screenOptions={props => {
        const focused = props.navigation.isFocused()
        const pageState = props.navigation.getState()
        const Home = focused ? HomeActive : HomeInActive
        let hideTab = false
        if (pageState) {
          const selectedState =
            pageState?.routes[pageState.index]?.state ||
            pageState?.routes[pageState.index]
          if (selectedState) {
            hideTab = selectedState?.routes?.length
              ? selectedState?.routes[selectedState.index]?.params?.hideTabBar
              : selectedState?.params?.hideTabBar
          }
        }
        return {
          tabBarHideOnKeyboard: true,
          headerShown: false,
          tabBarShowLabel: true,
          tabBarActiveTintColor: Colors.primaryFarmlinkGreen,
          tabBarStyle: {
            //height: 56,
            display: hideTab ? 'none' : 'flex',
          },
        }
      }}
    >
      <BottomTabs.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <SvgImageViewer
              LocalIcon={focused ? HomeActive : HomeInActive}
              height={25}
              width={25}
            />
          ),
        }}
      />
      <BottomTabs.Screen
        name="Customer"
        component={CustomerScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <SvgImageViewer
              LocalIcon={focused ? CustomerActive : Customer}
              height={25}
              width={25}
            />
          ),
        }}
      />
      <BottomTabs.Screen
        name="Visit"
        component={VisitListScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <SvgImageViewer
              LocalIcon={focused ? visitTabIconActive : visitTabIcon}
              height={25}
              width={25}
            />
          ),
        }}
      />
      <BottomTabs.Screen
        name="Lead"
        component={LeadScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <SvgImageViewer
              LocalIcon={focused ? QuicklinksActive : QuickLinks}
              height={25}
              width={25}
            />
          ),
        }}
      />
    </BottomTabs.Navigator>
  )
}