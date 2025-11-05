import { toastAndroid } from './general'

export const errorHandler = (error) => {
    if (error.status === 'FETCH_ERROR') {
        toastAndroid(error.error)
    } else if (error.data && error.data && error.data.data && typeof (error.data.data) === 'object' && Object.keys(error.data.data).length > 0) {
        const errMessage1 = error.data.data
        if (errMessage1.message && typeof (errMessage1.message) === 'object') {
            const errMessage2 = errMessage1.message
            if (errMessage2.errorMessage || errMessage2.error_message) {
                toastAndroid(errMessage2.errorMessage || errMessage2.error_message)
            } else {
                toastAndroid(JSON.stringify(errMessage2))
            }
        } else {
            toastAndroid(errMessage1.message)
        }
    } else if (error.data && error.data.message) {
        toastAndroid(error.data.message)
    } else if (error.status === 'Failed' && error.errorMessage) {
        if (typeof (error.errorMessage) === 'object' && error.errorMessage.message) {
            toastAndroid(error.errorMessage.message)
        } else {
            toastAndroid(JSON.stringify(error.errorMessage))
        }
    } else {
        toastAndroid(JSON.stringify(error))
    }
} 