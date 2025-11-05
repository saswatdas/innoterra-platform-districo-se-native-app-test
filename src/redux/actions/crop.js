import { callAPI, urls } from './../../utils/callAPI'

export const createNewSeason = async (farmerId, farmerUserId) => {
  const result = await callAPI(urls.CROP_SEASON, {
    method: 'post',
    data: { farmerId, farmerUserId }
  })
  return result
}

export const createNewFarm = async (farmerId, farmerUserId) => {
  const result = await callAPI(urls.CROP_FARM, {
    method: 'post',
    data: { farmerId, farmerUserId }
  })
  return result
}
