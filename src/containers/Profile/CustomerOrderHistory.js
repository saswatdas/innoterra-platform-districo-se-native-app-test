import React, { useState, useCallback } from 'react'
import { useFocusEffect } from '@react-navigation/native'
import { useSelector } from 'react-redux'
import { useLazyGetCustomerOrderHistoryQuery } from '../../api/CustomerServices'
import CustomerOrderHistoryScreenComponent from '../../components/Profile/CustomerOrderHistoryScreenComponent'
import { mandatoryHeadersOption } from '../../utils/mandatoryHeaders'
import { errorHandler } from '../../utils/errorHandling'

const CollectionScreen = (props) => {

    const customerDetails = props?.screenProps || null

    const [getOrderHistory] = useLazyGetCustomerOrderHistoryQuery()
    const { fromDate, toDate } = useSelector(state => state.dateFilter)

    const [loading, setLoading] = useState(false)
    const [orderList, setOrderList] = useState([])
    const [currentPage, setCurrentPage] = useState(1)
    const [moreLoading, setMoreLoading] = useState(false)
    const [listEnd, setListEnd] = useState(false)

    useFocusEffect(
        useCallback(() => {
            setCurrentPage(1)
            setMoreLoading(false)
            setListEnd(false)
            fetchOrderHistoryData()
        }, [fromDate, toDate])
    )

    const fetchOrderHistoryData = async () => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            setLoading(true)
            const payload = {
                customerId: customerDetails.customerId,
                fromDate,
                toDate,
                pageNo: 1,
                pageSize: 10,
                headerOptions: headerOptions
            }
            console.log('route is payload', payload)
            const response = await getOrderHistory(payload).unwrap()
            console.log('result', response)
            if (response.status === 'Success') {
                setOrderList(response.orders || [])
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
            if (!listEnd && orderList && orderList.length) {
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
                const response = await getOrderHistory(reqbody).unwrap()
                setOrderList(prevData => [...prevData, ...response.orders])
                if (response.orders && response.orders.length) {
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
            <CustomerOrderHistoryScreenComponent
                customerData={orderList}
                loading={loading}
                fetchMoreHistory={fetchMoreHistory}
                moreLoading={moreLoading}
            />
        </>
    )

}

export default CollectionScreen