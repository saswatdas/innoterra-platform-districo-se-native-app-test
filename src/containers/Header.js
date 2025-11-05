import React, { useState, useCallback, memo } from "react"
import { useNavigation, useRoute } from "@react-navigation/native"

import HeaderComponent from "../components/HeaderComponent"

import { routeToNameMapping } from '../utils/general'
import { useSelector, useDispatch, shallowEqual } from "react-redux"
import { getDateFormatForDateRange } from "../components/sub_components/DateFilter/utils"
import { setDateFilter } from "../store/slices/dateFilterSlice"
import { isConnectedSelector } from "../store/slices/internetSlice"
import { navigateToHome } from "../utils/service"


const Header = (props) => {

  const navigation = useNavigation()
  const dispatch = useDispatch()
  const isConnected = useSelector(isConnectedSelector, shallowEqual)

  const {
    isNotDefault,
    route, header, subHeader,
    visitFlow = false,
    isOrderEdit,
    disableBackButton = false,
    exportToExcel = false,
    handleExport,
    showUserDetails = false,
    isASM = false
  } = props

  const { userDetails } = useSelector(state => state.user)

  const notificationCount = ''


  const NavigationState = navigation.getState()
  const index = NavigationState.index
  const route1 = useRoute()
  //console.log('NavigationState', route1)

  const openMenu = () => {
    navigation.openDrawer()
  }

  const goBack = () => {
    console.log('NavigationState.routeNames[index]', NavigationState.routeNames[index])
    const date = new Date()
    dispatch(setDateFilter(getDateFormatForDateRange(date, date)))
    if (['NewCreateOrder', 'OrderList', 'VisitListScreen'].includes(NavigationState.routeNames[index])) {
      navigateToHome()
    } else {
      navigation.goBack(null)
    }
  }

  const headerTitle = () => {
    if (header) {
      return header

    } else {
      if (isOrderEdit && ['NewCreateOrder', 'MyCart'].includes(route1.name)) {
        return 'Update Order'
      }

      if ((route1.name === 'SalesVisitNewLead') && route1.params && route1.params.leadId) {
        return 'Prospect Details'
      }
      return routeToNameMapping[route1.name]
    }
  }

  const navigateToProfile = () => {
    navigation.navigate('Profile')
  }

  const navigateToRecordVisit = () => {
    navigation.navigate('VisitStack', { screen: 'SalesVisit' })
  }

  const navigateToNotification = () => {
    navigation.navigate('NotificationScreen')
  }

  return (
    <>
      <HeaderComponent
        isNotDefault={isNotDefault}
        openMenu={openMenu}
        notificationCount={0}
        headerTitle={headerTitle}
        userProfile={isASM ? userDetails : (userDetails && userDetails.selected_se ? userDetails.selected_se : userDetails)}
        goBack={goBack}
        subHeader={subHeader}
        navigateToNotification={navigateToNotification}
        navigateToRecordVisit={navigateToRecordVisit}
        visitFlow={visitFlow}
        disableBackButton={disableBackButton}
        isConnected={isConnected}
        exportToExcel={exportToExcel}
        handleExport={handleExport}
        showUserDetails={showUserDetails}
      />
    </>
  )
}

export default memo(Header)
