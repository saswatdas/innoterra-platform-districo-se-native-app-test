
import { signedInUserActionTypes as types } from '../actionTypes'
import { store } from './../store'

export const updateSignOutUser = (value) => {
  return store.dispatch({
    type: types.UPDATE_USER,
    payload: value
  })
}

export const updateSignInUser = (value) => {
  return store.dispatch({
    type: types.UPDATE_USER,
    payload: value
  })
}
