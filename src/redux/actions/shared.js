import { callAPI, urls } from './../../utils/callAPI'

export const updateFieldValue = async (url, id, data) => {
  return new Promise((resolve, reject) => {
    callAPI(`${urls[url]}/${id}`, { method: 'patch', data }).then(resolve).catch(reject)
  })
}
