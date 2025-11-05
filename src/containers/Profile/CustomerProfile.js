import React, { useState, useCallback } from 'react'
import { useFocusEffect, useIsFocused, useNavigation } from '@react-navigation/native'

import CustomerProfileScreenComponent from '../../components/Profile/CustomerProfileScreenComponent'
import CustomerOrderHistory from '../../containers/Profile/CustomerOrderHistory'
import CustomerPaymentHistory from '../../containers/Profile/CustomerPaymentHistory'
import CustomerVisitHistory from '../../containers/Profile/CustomerVisitHistory'
import AddCustomerScreen from '../../containers/Customer/AddCustomerScreen'

const tabList = [
    {
        screenType: 'Profile',
        Screen: AddCustomerScreen,
        navigate: false
    },
    {
        screenType: 'Order History',
        Screen: CustomerOrderHistory,
        navigate: false
    },
    {
        screenType: 'Payment History',
        Screen: CustomerPaymentHistory,
        navigate: false
    },
    {
        screenType: 'Visit History',
        Screen: CustomerVisitHistory,
        navigate: false
    }
]

const SalesVisitScreen = (props) => {

    const [tabValue, setTabValue] = useState(tabList[0])
    const [showModel, setShowModel] = useState(false)

    const navigation = useNavigation()
    const isFocused = useIsFocused()

    const customerInfo = props.route.params?.customerInfo ? props.route.params.customerInfo : null

    useFocusEffect(
        useCallback(() => {
            setTabValue(tabList[0])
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
            <CustomerProfileScreenComponent
                tabList={tabList}
                tabValue={tabValue}
                showModel={showModel}
                setTabValue={setTabValue}
                onPressTab={onPressTab}
                confirmNavigation={confirmNavigation}
                cancelNavigation={cancelNavigation}
                customerInfo={customerInfo}
            />
        </>

    )

}

export default SalesVisitScreen