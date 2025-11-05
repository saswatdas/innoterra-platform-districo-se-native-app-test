import React, { useEffect } from 'react'
import { BackHandler, Alert, Linking } from 'react-native'
import AppNavigator from './src/navigations/AppNavigator'
import { Provider as PaperProvider } from 'react-native-paper'
import { useDispatch, useSelector } from 'react-redux'
import NetInfo, { useNetInfo } from '@react-native-community/netinfo'
import OneSignal from 'react-native-onesignal'

import { theme } from './src/utils/general'
import { useUpdateDeviceIdMutation } from './src/api/CommonServices'
import { mandatoryHeadersOption } from './src/utils/mandatoryHeaders'
import { errorHandler } from './src/utils/errorHandling'
import { isConnectedSelector, setInternetState } from './src/store/slices/internetSlice'
import { setDeviceIdUpdated } from './src/store/slices/userDetailsSlice'
import VersionCheck from 'react-native-version-check'

const ONESIGNAL_APP_ID = '8fa9bcf2-0ab5-4230-a81e-ebbd8b8dee83'

const App = () => {
  const dispatch = useDispatch()
  const isConnected = useSelector(isConnectedSelector)

  const checkVersion = async () => {
    try {
      let updateNeeded = await VersionCheck.needUpdate()
      console.log('updateNeeded', updateNeeded)
      if (updateNeeded && updateNeeded.isNeeded) {
        Alert.alert(
          'Please Update',
          'You will have to update your app to the latest version to continue using.',
          [
            {
              text: 'Update',
              onPress: () => {
                BackHandler.exitApp()
                Linking.openURL(updateNeeded.storeUrl)
              }
            }
          ],
          {
            cancelable: false
          }
        )
      }
    } catch (error) {
      console.log('error', error)
    }
  }

  OneSignal.setAppId(ONESIGNAL_APP_ID)
  // OneSignal Initialization

  // promptForPushNotificationsWithUserResponse will show the native iOS or Android notification permission prompt.
  // We recommend removing the following code and instead using an In-App Message to prompt for notification permission (See step 8)
  OneSignal.promptForPushNotificationsWithUserResponse()

  //Method for handling notifications received while app in foreground
  OneSignal.setNotificationWillShowInForegroundHandler((notificationReceivedEvent) => {
    console.log('OneSignal: notification will show in foreground:', notificationReceivedEvent)
    let notification = notificationReceivedEvent.getNotification()
    console.log('notification: ', notification)
    const data = notification.additionalData
    console.log('additionalData: ', data)
    // Complete with null means don't show a notification.
    notificationReceivedEvent.complete(notification)
  })

  //Method for handling notifications opened
  OneSignal.setNotificationOpenedHandler((notification) => {
    console.log('OneSignal: notification opened:', notification)
  })

  const netInfo = useNetInfo()

  const { userDetails, isDeviceIdUpdated } = useSelector((state: any) => state.user)

  const [updateUserDeviceId] = useUpdateDeviceIdMutation()

  const updateDeviceId = async () => {
    try {
      const headerOptions = await mandatoryHeadersOption()
      const deviceDetails = await OneSignal.getDeviceState()
      const payload = {
        body: {
          deviceId: deviceDetails?.userId
        },
        headerOptions: headerOptions
      }
      const res = await updateUserDeviceId(payload).unwrap()
      if (res.status === 'Success') {
        dispatch(setDeviceIdUpdated(true))
      }
    } catch (error) {
      console.log('error', error)
      errorHandler(error)
    }
  }

  useEffect(() => {
    checkVersion()
    if (!isDeviceIdUpdated && Object.keys(userDetails).length) {
      updateDeviceId()
    }
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => true)
    return () => {
      backHandler.remove()
    }
  }, [])

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      dispatch(setInternetState(state.isConnected))
    })
    return () => {
      if (unsubscribe) {
        unsubscribe()
      }
    }
  }, [dispatch])

  return (
    <PaperProvider theme={theme}>
      <AppNavigator />
    </PaperProvider>
  )
}

export default App
