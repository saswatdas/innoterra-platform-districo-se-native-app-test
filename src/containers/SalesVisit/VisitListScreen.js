import React, { useState, useCallback } from 'react'
import { useFocusEffect, useIsFocused } from '@react-navigation/native'
import { useLazyGetVisitListByDateQuery, useLazyGetVisitListByDateRangeQuery } from '../../api/VisitServices'
import VisitListScreenComponent from '../../components/SalesVisit/VisitListScreenComponent'
import { dayBeforeDate, weekBeforeDate, getTodayDate } from '../../components/sub_components/DateFilter/utils'
import { useSelector } from 'react-redux'
import { format } from 'date-fns'
import { mandatoryHeadersOption } from '../../utils/mandatoryHeaders'
import { errorHandler } from '../../utils/errorHandling'

const DATE_FORMAT = "yyyy-MM-dd"

const VisitListScreen = (props) => {

    const goBackFlow = props.route.params?.goBackFlow ? props.route.params.goBackFlow : false

    const isFocused = useIsFocused()


    const [getFixedDateVisitList] = useLazyGetVisitListByDateQuery()
    const [getLastWeekVisitList] = useLazyGetVisitListByDateRangeQuery()


    const [date, setDate] = useState(format(new Date(), DATE_FORMAT))
    const [selectedVisit, setSelectedVisit] = useState(null)
    const [lastWeekVisitList, setLastWeekVisitList] = useState([])
    const [loading, setLoading] = useState(false)
    const [fixedDateVisitList, setFixedDateVisitList] = useState([])
    const [currentPage, setCurrentPage] = useState(1)
    const [moreLoading, setMoreLoading] = useState(false)
    const [listEnd, setListEnd] = useState(false)
    const [showHalfModal, setShowHalfModal] = useState(false)

    useFocusEffect(
        useCallback(() => {
            setDate(format(new Date(), DATE_FORMAT))
            fetchFixedDateVisitList()
            fetchLastWeekVisitList()
            setSelectedVisit(null)
        }, [isFocused])
    )

    const fetchFixedDateVisitList = async (selectedDate) => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            setLoading(true)
            console.log("fetchFixedDateVisitList dateValue:", date)
            const reqbody = {
                fromDate: !selectedDate ? date : selectedDate,
                toDate: !selectedDate ? date : selectedDate,
                pageNo: 1,
                pageSize: 40
            }
            const payload = {
                body: reqbody,
                headerOptions: headerOptions
            }
            const response = await getFixedDateVisitList(payload).unwrap()
            //console.log('useLazyGetVisitListByDateQuery', response)
            setFixedDateVisitList(response.visitData)
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log('error while fetching list data:-', error)
            errorHandler(error)
        }
    }

    const fetchLastWeekVisitList = async () => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            setLoading(true)
            const reqbody = {
                pageNo: 1,
                pageSize: 7
            }

            const payload = {
                body : reqbody,
                headerOptions: headerOptions
            }
            const response = await getLastWeekVisitList(payload).unwrap()
            //console.log('useLazyGetVisitListByDateRangeQuery:-', response)
            setLastWeekVisitList(response.visitSummary)
            setCurrentPage(1)
            setMoreLoading(false)
            setListEnd(false)
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log('error while fetching list data:-', error)
            errorHandler(error)
        }
    }

    const fetchMoreHistory = async () => {
        try {
            if (moreLoading) return
            if (!listEnd && lastWeekVisitList && lastWeekVisitList.length) {
                const headerOptions = await mandatoryHeadersOption()
                const nextPage = currentPage + 1
                const reqbody = {
                    pageNo: nextPage,
                    pageSize: 7
                }
                
                const payload = {
                    body : reqbody,
                    headerOptions: headerOptions
                }
                console.log('route is reqbody', reqbody, listEnd)
                setMoreLoading(true)
                const response = await getLastWeekVisitList(payload).unwrap()
                // console.log('getLastWeekVisitList res', response)
                setLastWeekVisitList(prevData => [...prevData, ...response.visitSummary])
                if (response.visitSummary && response.visitSummary.length) {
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

    const onPressCard = (selectItem) => {
        setShowHalfModal(true)
        setSelectedVisit(selectItem)
    }

    const fetchNewData = async (value) => {
        console.log("fetchNewData date:-", value)
        setDate(format(new Date(value), DATE_FORMAT))
        await fetchFixedDateVisitList(format(new Date(value), DATE_FORMAT))
        await fetchLastWeekVisitList()
    }

    return (

        <>
            <VisitListScreenComponent
                goBackFlow={goBackFlow}
                fixedDateVisitList={fixedDateVisitList}
                lastWeekVisitList={lastWeekVisitList}
                onPressCard={onPressCard}
                selectedVisit={selectedVisit}
                fetchNewData={fetchNewData}
                loading={loading}
                moreLoading={moreLoading}
                fetchMoreHistory={fetchMoreHistory}
                date={date}
                showHalfModal={showHalfModal}
                setShowHalfModal={setShowHalfModal}
            />
        </>

    )

}

export default VisitListScreen