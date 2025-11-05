import React, { useState, useCallback } from 'react'
import { useFocusEffect } from "@react-navigation/native"
import { useLazyGetCustomerVisitHistoryQuery } from '../../api/CustomerServices'
import CustomerVisitHistoryScreenComponent from '../../components/Profile/CustomerVisitHistoryScreenComponent'
import { useSelector } from "react-redux"
import { mandatoryHeadersOption } from '../../utils/mandatoryHeaders'
import { errorHandler } from '../../utils/errorHandling'

const CustomerVisitHistory = (props) => {

    const customerDetails = props?.screenProps || null

    const [getVisitHistory] = useLazyGetCustomerVisitHistoryQuery()

    const { fromDate, toDate } = useSelector(state => state.dateFilter)

    const [loading, setLoading] = useState(false)
    const [visitList, setVisitList] = useState([])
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
            console.log('getVisitHistory payload', payload)
            const response = await getVisitHistory(payload).unwrap()
            console.log('getVisitHistory res', response)
            if (response.status === 'Success') {
                setVisitList(response.visitData || [])
            } else {
                errorHandler(response)
            }
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log('error while VisitHistory:-', error)
            errorHandler(error)
        }
    }

    const fetchMoreHistory = async () => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            if (moreLoading) return
            if (!listEnd && visitList && visitList.length) {
                const nextPage = currentPage + 1
                const reqbody = {
                    customerId: customerDetails.customerId,
                    fromDate,
                    toDate,
                    pageNo: nextPage,
                    pageSize: 10,
                    headerOptions:headerOptions
                }
                console.log('route is reqbody', reqbody, listEnd)
                setMoreLoading(true)
                const response = await getVisitHistory(reqbody).unwrap()
                console.log('getVisitHistory res', response)
                setVisitList(prevData => [...prevData, ...response.visitData])
                if (response.visitData && response.visitData.length) {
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
            <CustomerVisitHistoryScreenComponent
                visitData={visitList}
                loading={loading}
                fetchMoreHistory={fetchMoreHistory}
                moreLoading={moreLoading}
            />
        </>
    )
}

export default CustomerVisitHistory