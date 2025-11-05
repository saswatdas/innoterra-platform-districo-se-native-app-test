import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack'

//Order screen
import OrderList from '../containers/Order/OrderListScreen'
import OrderDetailsScreen from '../containers/Order/OrderDetailsScreen'
import EditOrderScreen from '../containers/Order/EditOrderScreen'
import CancelOrderScreen from '../containers/Order/CancelOrderScreen'
import NewCreateOrderScreen from '../containers/Order/NewCreateOrderScreen'
import MyCartScreen from '../containers/Order/MyCartScreen'
import CreateOrderSuccessScreen from '../containers/Order/CreateOrderSuccessScreen'

import RequestMarkdown from '../containers/Order/RequestMarkdownScreen'
import EditMarkdownScreen from '../containers/Order/EditMarkdownScreen'
import MarkdownSuccessfulScreen from '../containers/Order/MarkdownSuccessfulScreen'

const Stack = createNativeStackNavigator()

const OrderNavigator = () => (
    <Stack.Navigator
        screenOptions={{
            headerShown: false
        }}
    >
        <Stack.Screen name="OrderList" component={OrderList} initialParams={{ filterView: false }} />
        <Stack.Screen name="OrderDetails" component={OrderDetailsScreen} />
        <Stack.Screen name="EditOrder" component={EditOrderScreen} />
        <Stack.Screen name="CancelOrder" component={CancelOrderScreen} />
        <Stack.Screen name="NewCreateOrder" component={NewCreateOrderScreen} />
        <Stack.Screen name="MyCart" component={MyCartScreen} />
        <Stack.Screen name="CreateOrderSuccess" component={CreateOrderSuccessScreen} />

        <Stack.Screen name="RequestMarkdown" component={RequestMarkdown} />
        <Stack.Screen name="EditMarkdown" component={EditMarkdownScreen} />
        <Stack.Screen name="MarkdownSuccessful" component={MarkdownSuccessfulScreen} />

    </Stack.Navigator>
)

export default OrderNavigator
