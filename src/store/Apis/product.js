
import { baseUrl,axios } from '../../utils/general'

export const fetchProductsApi = async (data, headerOptions = {}) => {
    try {
        const url = `${baseUrl}product`
        const response = await axios.post(url, data, headerOptions)
        return response.data
    } catch (error) {
        console.log('error', error)
        throw error
    }
}

export const fetchSearchProductsApi = async (data, headerOptions = {}) => {
    try {
      //console.log('headerOptions ------------------>', headerOptions)
      const pageNo = data.pageNo
      const pageSize = data.pageSize
      const searchText = data.searchProduct
      const customerId = data.customerId
      const url = `${baseUrl}productSearch?searchProduct=${searchText}&pageNo=${pageNo}&pageSize=${pageSize}&customerId=${customerId}`
      const response = await axios.get(url, headerOptions)
      return response.data
    } catch (error) {
      console.log('error', error)
      throw error
    }
  }