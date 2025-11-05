import React, { useState, useCallback } from 'react'
import { useFocusEffect, useIsFocused } from '@react-navigation/native'
import { useNavigation } from "@react-navigation/native";

import SalesVisitScreenComponent from '../../components/SalesVisit/SalesVisitScreenComponent'
import SalesVisitNewCustomerScreen from '../../containers/SalesVisit/SalesVisitNewCustomerScreen'
import SalesVisitExistingCustomerScreen from '../../containers/SalesVisit/SalesVisitExistingCustomerScreen'
import { Screen } from 'react-native-screens';

const tabList = [
    {
        screenType: 'Customer',
        Screen: SalesVisitExistingCustomerScreen,
        navigate: false
    },
    {
        screenType: 'Lead',
        Screen: SalesVisitNewCustomerScreen,
        navigate: false
    },
    {
        screenType: 'Prospect',
        Screen: 'SalesVisitNewLead',
        navigate: true
    }
]

const SalesVisitScreen = (props) => {

    const customerDetails = props.route.params?.customer || null
    const defaultTabValue = props.route.params?.tabValue === 'Lead' ? tabList[1] : tabList[0]

    const [tabValue, setTabValue] = useState(defaultTabValue)
    const [showModel, setShowModel] = useState(false)
    const [selectedCustomer, setSelectedCustomer] = useState(props.route.params?.customerDetails || null)
    const navigation = useNavigation()
    const isFocused = useIsFocused()

    

    useFocusEffect(
        useCallback(() => {
            setSelectedCustomer(props.route.params?.customer)
            setTabValue(defaultTabValue)
        }, [isFocused])
      )

    const onPressTab = (selectedTab) => {
        if (selectedTab.navigate) {
            setShowModel(true)
        }
        setTabValue(selectedTab)
    }

    const cancelNavigation = () => {
        setTabValue(tabList[0])
        setShowModel(false)
    }

    const confirmNavigation = (item) => {
        setShowModel(false)
        navigation.navigate(item.Screen)
    }

    return (

        <>
            <SalesVisitScreenComponent
                tabList={tabList}
                tabValue={tabValue}
                showModel={showModel}
                setTabValue={setTabValue}
                onPressTab={onPressTab}
                confirmNavigation={confirmNavigation}
                cancelNavigation={cancelNavigation}
                customerDetails={customerDetails}
            />
        </>

    )

}

export default SalesVisitScreen