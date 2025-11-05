import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack'

//Order screen
//Sale Vist
import SalesVisitScreen from '../containers/SalesVisit/SalesVisitScreen'
import SalesVisitReportSubmit from '../containers/SalesVisit/SalesVisitReportSubmitScreen'
import SalesVisitDetailsScreen from '../containers/SalesVisit/SalesVisitDetailsScreen'
import SalesVisitNewLeadScreen from '../containers/SalesVisit/SalesVisitNewLeadScreen';
import VisitListScreen from '../containers/SalesVisit/VisitListScreen';
import VisitMapScreen from '../containers/SalesVisit/VisitMapScreen';
import CreateLeadSuccessfulScreen from '../containers/Lead/CreateLeadSuccessfulScreen';

const Stack = createNativeStackNavigator()

const OrderNavigator = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false
    }}
  >
    <Stack.Screen name="SalesVisit" component={SalesVisitScreen} />
    <Stack.Screen name="SalesVisitReportSubmit" component={SalesVisitReportSubmit} />
    <Stack.Screen name="VisitDetails" component={SalesVisitDetailsScreen} />
    <Stack.Screen name="SalesVisitNewLead" component={SalesVisitNewLeadScreen} />
    <Stack.Screen name="VisitListScreen" component={VisitListScreen} />
    <Stack.Screen name="VisitMapView" component={VisitMapScreen} />
    <Stack.Screen name="CreateLeadSuccessful" component={CreateLeadSuccessfulScreen} />
  </Stack.Navigator>
)

export default OrderNavigator
