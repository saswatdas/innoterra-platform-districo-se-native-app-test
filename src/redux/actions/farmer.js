import { actionType } from '../actionTypes'
import { callAPI, urls } from './../../utils/callAPI'
import { store } from './../store'
import { loginToken } from './../../constant'
import { mandatoryHeadersOption } from '@innoterra-it/react-native-components/general'

export const fetchVillages = async () => {
  const headers = await mandatoryHeadersOption()
  headers.method = 'post'
  const result = await callAPI(urls.VILLAGE_LIST, headers)
  console.log(' fetchVillages -> result => ', result)
  if (result && result.searchData) {
    store.dispatch({
      type: actionType.SET_VILLAGE_LIST,
      payload: [...result.searchData]
    })
  }
  return result
}

export const updateFarmerInfo = async (farmerId, farmerUserId, attribute, value) => {
  const result = await callAPI(`${urls.BASIC_INFO}/${farmerId}`, {
    method: 'patch',
    data: { farmerUserId, attribute, value }
  })
  return result
}

export const updateHouseholdInfo = async (type, param, data) => {
  const url = type === 'summary' ? urls.HOUSEHOLD_SUMMARY : urls.HOUSEHOLD_DETAILS
  const result = await callAPI(`${url}/${param}`, {
    method: 'patch',
    data
  })
  return result
}

export const updateObservation = async (observationId, data) => {
  if (observationId) {
    data.observationId = observationId
  }
  const result = await callAPI(`${urls.OBSERVATION}`, {
    method: 'post',
    data,
    headers: {
      Authorization: await loginToken()
    }
  })
  return result
}

export const fetchFarmers = async (params) => {
  const options = await mandatoryHeadersOption()
  options.method = 'get'
  options.params = params
  console.log('fetchFarmers options', options)
  const result = await callAPI(`${urls.LIST_FARMER}`, options)
  console.log('fetchFarmers result', result)
  // const result = await listFarmers(vlaUserId);
  if (result.return_code === 0) {
    const allFarmers = result.farmerArray || []
    store.dispatch({
      type: actionType.SET_FARMERS_LIST,
      payload: [...allFarmers]
    })
    return allFarmers
  } else {
    return []
  }
}

export const fetchFarmerVisits = async (farmerId, date = null) => {
  const params = { farmerId }
  if (date) { params.date = date }
  const result = await callAPI(urls.VISIT_LIST, {
    method: 'get',
    params
  })
  console.log('VISIT_LIST => ', result)
  if (result.return_code === 0) {
    delete result.return_code
    store.dispatch({
      type: actionType.SET_FARMER_VISIT,
      payload: { ...result }
    })
  }
}

export const fetchMilkSocieties = async (villageId) => {
  const result = await callAPI(urls.ENTITY_GEOGRAPHY, {
    method: 'get',
    params: { villageId }
  })
  if (result.return_code === 0) {
    const societies = result.societyData ? [...result.societyData] : []
    store.dispatch({
      type: actionType.SET_MILK_SOCIETIES,
      payload: societies
    })
  }
}
