import React, { useState, useCallback } from 'react'
import { useFocusEffect } from "@react-navigation/native"
import { useSelector } from 'react-redux'
import { useLazyGetCustomerPaymentHistoryQuery } from '../../api/CustomerServices'
import CustomerPaymentHistoryScreenComponent from '../../components/Profile/CustomerPaymentHistoryScreenComponent'
import { mandatoryHeadersOption } from '../../utils/mandatoryHeaders'
import { errorHandler } from '../../utils/errorHandling'

const CustomerPaymentHistory = (props) => {

    const customerDetails = props?.screenProps || null

    const [getPaymentHistory] = useLazyGetCustomerPaymentHistoryQuery()
    const { fromDate, toDate } = useSelector(state => state.dateFilter)

    const [loading, setLoading] = useState(false)
    const [paymentList, setPaymentList] = useState([])
    const [currentPage, setCurrentPage] = useState(1)
    const [moreLoading, setMoreLoading] = useState(false)
    const [listEnd, setListEnd] = useState(false)


    useFocusEffect(
        useCallback(() => {
            setCurrentPage(1)
            setMoreLoading(false)
            setListEnd(false)
            fetchPaymentHistoryData()
        }, [fromDate, toDate])
    )

    const fetchPaymentHistoryData = async () => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            setLoading(true)
            const reqbody = {
                customerId: customerDetails.customerId,
                fromDate,
                toDate,
                pageNo: 1,
                pageSize: 10,
                headerOptions: headerOptions
            }
            console.log('route is reqbody', reqbody)
            const response = await getPaymentHistory(reqbody).unwrap()
            console.log('result', response)
            if (response.status === 'Success') {
                setPaymentList(response.transactions || [])
            } else {
                errorHandler(response)
            }
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log('error while fetching list:-', error)
            errorHandler(error)
        }
    }

    const fetchMoreHistory = async () => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            if (moreLoading) return
            if (!listEnd && paymentList && paymentList.length) {
                const nextPage = currentPage + 1
                const reqbody = {
                    customerId: customerDetails.customerId,
                    fromDate,
                    toDate,
                    pageNo: nextPage,
                    pageSize: 10,
                    headerOptions: headerOptions
                }
                console.log('route is reqbody', reqbody, listEnd)
                setMoreLoading(true)
                const response = await getPaymentHistory(reqbody).unwrap()
                setPaymentList(prevData => [...prevData, ...response.transactions])
                if (response.transactions && response.transactions.length) {
                    setCurrentPage(nextPage)
                } else {
                    setListEnd(true)
                }
                setMoreLoading(false)
            }
        } catch (error) {
            console.log('fetchMoreHistory', error)
        }
    }

    return (
        <>
            <CustomerPaymentHistoryScreenComponent
                transactionData={paymentList}
                loading={loading}
                fetchMoreHistory={fetchMoreHistory}
                moreLoading={moreLoading}
            />
        </>
    )

}

export default CustomerPaymentHistory