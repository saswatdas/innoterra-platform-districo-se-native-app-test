const axios = require('axios')

export const get = async (url, options = {}) => {
    try {
        const response = await axios.get(url, options)
        return response
    } catch (error) {
        console.log(error)
        throw error
    }
}

export const post = async (url, data, options = {}) => {
    try {
        const response = await axios.post(url, data, options)
        return response
    } catch (error) {
        console.log(error)
        throw error
    }
}

export const put = async (url, data, options = {}) => {
    try {
        const response = await axios.put(url, data, options)
        return response
    } catch (error) {
        console.log(error)
        throw error
    }
}

export const patch = async (url, data, options = {}) => {
    try {
        const response = await axios.patch(url, data, options)
        return response
    } catch (error) {
        console.log(error)
        throw error
    }
}

export const remove = async (url, options = {}) => {
    try {
        const data = await axios.delete(url, options)
        return data
    } catch (error) {
        console.log(error)
        throw error
    }
}