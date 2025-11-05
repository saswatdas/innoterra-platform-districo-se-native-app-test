import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack'

import Replacement from '../containers/Replacement/ReplacementScreen'
import ReplacementEligibleOrder from '../containers/Replacement/ReplacementEligibleOrderScreen'
import RequestReplacement from '../containers/Replacement/RequestReplacementScreen'
import CreateReplacementRequest from '../containers/Replacement/CreateReplacementRequestScreen'
import RequestReplacementSuccessFull from '../containers/Replacement/RequestReplacementSuccessFullScreen'
import ReplacementDetails from '../containers/Replacement/ReplacementDetailScreen'

const Stack = createNativeStackNavigator()

const OrderNavigator = () => (
    <Stack.Navigator
        screenOptions={{
            headerShown: false
        }}
    >
        <Stack.Screen name="Replacement" component={Replacement} />
        <Stack.Screen name="ReplacementEligibleOrder" component={ReplacementEligibleOrder} />
        <Stack.Screen name="RequestReplacement" component={RequestReplacement} />
        <Stack.Screen name="CreateReplacementRequest" component={CreateReplacementRequest} />
        <Stack.Screen name="RequestReplacementSuccessFull" component={RequestReplacementSuccessFull} />
        <Stack.Screen name="ReplacementDetails" component={ReplacementDetails} />
    </Stack.Navigator>
)

export default OrderNavigator
