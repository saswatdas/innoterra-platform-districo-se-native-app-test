import "react-native-get-random-values"
import { v4 as uuidv4 } from 'uuid'
import { store } from '../store/configureStore'

export const mandatoryHeadersOption = async () => {

  const state = store.getState()
  const userDetails = state?.user?.userDetails

  const headerOptions = {
    Authorization: userDetails.role === 'Sales Manager' && userDetails.selected_se ? userDetails.selected_se.authorizationToken : userDetails.authorizationToken,
    'x-correlation-id': uuidv4()
  }

  return headerOptions
}

export const mandatoryHeadersOptionBasedOnRole = async () => {

  const state = store.getState()
  const userDetails = state?.user?.userDetails

  const headerOptions = {
    Authorization: userDetails.authorizationToken,
    'x-correlation-id': uuidv4()
  }

  // if (userDetails.role === 'Sales Manager' && userDetails.selected_se) {
  //   headerOptions.authorizationtoken = userDetails.selected_se.authorizationToken
  // }

  return headerOptions
}

export const getUserCenter = async () => {

  const state = store.getState()
  const userDetails = state?.user?.userDetails

  return userDetails.centerName
}