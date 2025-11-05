import { store } from './../store'

const actionType = {
  UPATE_USER_DEVICE_DETAILS: 'UPATE_USER_DEVICE_DETAILS',
  UPATE_USER_ROLES: 'UPATE_USER_ROLES',
  UPATE_USER_GROUPS: 'UPATE_USER_GROUPS',
  LAST_LOGINED_IN_NUMBER: 'LAST_LOGINED_IN_NUMBER',
  LAST_LOGINED_IN_EMAIL: 'LAST_LOGINED_IN_EMAIL'
}

export const updateUserDeviceDetails = (item) => {
  return store.dispatch({
    type: actionType.UPATE_USER_DEVICE_DETAILS,
    payload: item
  })
}

export const updateUserRolesDetails = (item) => {
  return store.dispatch({
    type: actionType.UPATE_USER_ROLES,
    payload: item
  })
}

export const updateUserGroupDetails = (item) => {
  return store.dispatch({
    type: actionType.UPATE_USER_GROUPS,
    payload: item
  })
}

export const updateAppLastSignedInNumber = (item) => {
  return store.dispatch({
    type: actionType.LAST_LOGINED_IN_NUMBER,
    payload: item
  })
}

export const updateAppLastSignedInEmail = (item) => {
  return store.dispatch({
    type: actionType.LAST_LOGINED_IN_EMAIL,
    payload: item
  })
}

export const userDevice = (
  state = {
    user_device_details: {}
  },
  action
) => {
  switch (action.type) {
    case actionType.UPATE_USER_DEVICE_DETAILS:
      console.log('updating..........UPATE_USER_DEVICE_DETAILS', action.payload)
      return {
        ...state,
        user_device_details: action.payload
      }
    default:
      return state
  }
}

export const userRolesAndGroups = (
  state = {
    user_roles: [],
    user_groups: []
  },
  action
) => {
  switch (action.type) {
    case actionType.UPATE_USER_ROLES:
      return {
        ...state,
        user_roles: action.payload
      }
    case actionType.UPATE_USER_GROUPS:
      return {
        ...state,
        user_groups: action.payload
      }
    default:
      return state
  }
}

export const lastLoggedInUserEmailOrNumber = (
  state = {
    LAST_LOGINED_IN_NUMBER: null,
    LAST_LOGINED_IN_EMAIL: null
  },
  action
) => {
  switch (action.type) {
    case actionType.LAST_LOGINED_IN_NUMBER:
      return {
        ...state,
        LAST_LOGINED_IN_NUMBER: action.payload
      }
    case actionType.LAST_LOGINED_IN_EMAIL:
      return {
        ...state,
        LAST_LOGINED_IN_EMAIL: action.payload
      }
    default:
      return state
  }
}
