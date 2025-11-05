import { signedInUserActionTypes as types } from '../actionTypes'

const initialState = {
  user: {},
  api: {}
}

export const commonReducer = (state = initialState, action) => {
  switch (action.type) {
    case types.UPDATE_USER:
      return {
        ...state,
        user: action.payload
      }
    default:
      return state
  }
}
