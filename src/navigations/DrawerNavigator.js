import React from 'react'
import { Text, View } from 'react-native'

import { createDrawerNavigator } from '@react-navigation/drawer'

import DrawerContent from '../containers/DrawerContent'

//screen flow stack
import BottomNavigator from './BottomTab'
import OrderStack from './OrderNavigator'
import VisitStack from './VisitStack'
import ReturnStack from './ReturnStack'
import CollectionAndOutStandingStack from './CollectionAndOutStandingStack'

//Screen which dont stack
import CustomProfileTopTab from '../containers/Profile/CustomerProfile'
import AddCustomerScreen from '../containers/Customer/AddCustomerScreen'
import AddCustomerSuccessfulScreen from '../containers/Customer/AddCustomerSuccessfulScreen'
import AddKycDetailScreen from '../containers/Customer/AddKycDetailScreen'
import SalesExecutiveListScreen from '../containers/SalesExecutive/SalesExecutiveListScreen'

// create lead
import SalesVisitNewLeadScreen from '../containers/SalesVisit/SalesVisitNewLeadScreen'
import CreateLeadSuccessfulScreen from '../containers/Lead/CreateLeadSuccessfulScreen'

//Profile
import ProfileScreen from '../containers/Profile/ProfileScreen'

const Drawer = createDrawerNavigator()

function MyDrawer() {
    return (
        <Drawer.Navigator
            drawerContent={props => <DrawerContent {...props} />}
            screenOptions={{
                headerShown: false
            }}
        >
            <Drawer.Screen name="HomeContainer" component={BottomNavigator} />
            <Drawer.Screen name="OrderStack" component={OrderStack} />
            <Drawer.Screen name="VisitStack" component={VisitStack} />
            <Drawer.Screen name="ReturnStack" component={ReturnStack} />
            <Drawer.Screen name="CollectionAndOutStandingStack" component={CollectionAndOutStandingStack} />

            <Drawer.Screen name="AddCustomer" component={AddCustomerScreen} />
            <Drawer.Screen name="AddCustomerSuccess" component={AddCustomerSuccessfulScreen} />
            <Drawer.Screen name="AddKycDetail" component={AddKycDetailScreen} />
            <Drawer.Screen name="CustomProfileTopTab" component={CustomProfileTopTab} />

            <Drawer.Screen name="SalesVisitNewLead" component={SalesVisitNewLeadScreen} />
            <Drawer.Screen name="CreateLeadSuccessful" component={CreateLeadSuccessfulScreen} />
            <Drawer.Screen name="Profile" component={ProfileScreen} />
        </Drawer.Navigator>
    );
}
export default MyDrawer