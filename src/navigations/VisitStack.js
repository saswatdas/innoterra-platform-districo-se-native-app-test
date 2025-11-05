import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack'

//Order screen
//Sale Vist
import SalesVisitScreen from '../containers/SalesVisit/SalesVisitScreen'
import SalesVisitReportSubmit from '../containers/SalesVisit/SalesVisitReportSubmitScreen'
import SalesVisitDetailsScreen from '../containers/SalesVisit/SalesVisitDetailsScreen'
import VisitListScreen from '../containers/SalesVisit/VisitListScreen'
import VisitMapScreen from '../containers/SalesVisit/VisitMapScreen'

const Stack = createNativeStackNavigator()

const OrderNavigator = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false
    }}
  >
    <Stack.Screen name="VisitListScreen" component={VisitListScreen} />
    <Stack.Screen name="SalesVisit" component={SalesVisitScreen} />
    <Stack.Screen name="SalesVisitReportSubmit" component={SalesVisitReportSubmit} />
    <Stack.Screen name="VisitDetails" component={SalesVisitDetailsScreen} />
    <Stack.Screen name="VisitMapView" component={VisitMapScreen} />
  </Stack.Navigator>
)

export default OrderNavigator
