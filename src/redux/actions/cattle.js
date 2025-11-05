import { actionType } from '../actionTypes'
import { callAPI, urls } from './../../utils/callAPI'
import { store } from './../../redux/store'

export const fetchAnimals = async (farmerUserId, farmerId, date = false) => {
  const result = await callAPI(urls.ANIMAL, {
    method: 'get',
    params: { farmerUserId, farmerId, date }
  })
  if (result && result.return_code === 0 && result.animalData) {
    console.log('animal list => ', result)
    store.dispatch({
      type: actionType.SET_ANIMAL_LIST,
      payload: { farmerUserId, data: [...result.animalData] }
    })
  }
  return result
}

// export const updateCattleSummaryInfo = async (farmerId, farmerUserId, attribute, value, date = false) => {
//     const result = await callAPI(`${urls.CATTLE}/${farmerId}`, {
//         method: 'patch',
//         data: { farmerUserId, date, attribute, value }
//     });
//     return result;
// }

// export const updateCattleLevelSummaryInfo = async (farmerId, farmerUserId, attribute, value, date = false) => {
//     const result = await callAPI(`${urls.CATTLE_SUMMARY}/${farmerId}`, {
//         method: 'patch',
//         data: { farmerUserId, date, attribute, value }
//     });
//     return result;
// }

export const updateCattleDetail = async (animalID, attribute, value, date = false) => {
  const result = await callAPI(`${urls.ANIMAL}/${animalID}`, {
    method: 'patch',
    data: { date, attribute, value }
  })

  return result
}

// export const updateCattleHealthDetail = async (farmerId, farmerUserId, attribute, value, date = false) => {
//     const result = await callAPI(`${urls.CATTLE_HEALTH}/${farmerId}`, {
//         method: 'patch',
//         data: { date, attribute, value, farmerUserId }
//     });

//     return result;
// }

// export const updateCattleBarnDetail = async (householdId, farmerId, farmerUserId, attribute, value, date = false) => {
//     const result = await callAPI(`${urls.CATTLE_BARN}/${householdId}`, {
//         method: 'patch',
//         data: { date, attribute, value, farmerId, farmerUserId }
//     });

//     return result;
// }

export const createNewAnimal = async (farmerId, farmerUserId) => {
  const result = await callAPI(urls.ANIMAL, {
    method: 'post',
    data: { farmerId, farmerUserId }
  })
  return result
}
export const createNewAIDetail = async (farmerId, farmerUserId, animalId) => {
  const result = await callAPI(urls.AI_DETAILS, {
    method: 'post',
    data: { farmerId, farmerUserId, animalId }
  })
  return result
}
