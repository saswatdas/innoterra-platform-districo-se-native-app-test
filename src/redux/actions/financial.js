import { callAPI, urls } from './../../utils/callAPI'

export const createNewLoan = async (farmerId, farmerUserId) => {
  const result = await callAPI(urls.FINANCIAL_LOAN, {
    method: 'post',
    data: { farmerId, farmerUserId }
  })
  return result
}

export const createNewAsset = async (farmerId, farmerUserId) => {
  const result = await callAPI(urls.FINANCIAL_ASSETS, {
    method: 'post',
    data: { farmerId, farmerUserId }
  })
  return result
}

export const createNewBank = async (farmerId, farmerUserId) => {
  const result = await callAPI(urls.FINANCIAL_BANKS, {
    method: 'post',
    data: { farmerId, farmerUserId }
  })
  return result
}
