import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack'

//Order screen
import OutstandingScreen from '../containers/Outstanding/OutstandingScreen'
import CollectionList from '../containers/Collection/CollectionListScreen'
import PaymentCollectionScreen from '../containers/Collection/PaymentCollectionScreen'
import PaymentSubmittedScreen from '../containers/Collection/PaymentSubmittedScreen'


const Stack = createNativeStackNavigator()

const OrderNavigator = () => (
    <Stack.Navigator
        screenOptions={{
            headerShown: false
        }}
    >
        <Stack.Screen name="OutstandingScreen" component={OutstandingScreen} />
        <Stack.Screen name="CollectionList" component={CollectionList} />
        <Stack.Screen name="PaymentCollectionScreen" component={PaymentCollectionScreen} />
        <Stack.Screen name="PaymentSubmittedScreen" component={PaymentSubmittedScreen} />
    </Stack.Navigator>
)

export default OrderNavigator
