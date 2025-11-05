
import { farmlinkBaseUrl,axios } from '../../utils/general'

export const fetchOustandingBalance = async (customerId, headerOptions = {}) => {
    try {
        const url = `${farmlinkBaseUrl}customer.get_customer_outstanding_from_erp?customer_id=${customerId}`
        const response = await axios.get(url, headerOptions)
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