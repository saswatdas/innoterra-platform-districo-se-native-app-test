import React, { useState, useCallback } from 'react'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { useLazyGetReturnReplacementListQuery } from '../../api/OrderServices'
import ReplacementScreenComponent from '../../components/Replacement/ReplacementScreenComponent'
import { useSelector } from 'react-redux'
import { mandatoryHeadersOption } from '../../utils/mandatoryHeaders'
import { errorHandler } from '../../utils/errorHandling'

const ReplacementScreen = (props) => {

    const { fromDate, toDate } = useSelector(state => state.dateFilter)


    const [selectedOrder, setSelectedOrder] = useState(null)
    const [showModel, setShowModel] = useState(false)
    const [loading, setLoading] = useState(false)
    const [orderList, setOrderList] = useState([])
    const [currentPage, setCurrentPage] = useState(1)
    const [moreLoading, setMoreLoading] = useState(false)
    const [listEnd, setListEnd] = useState(false)

    const [getReturnReplacementList] = useLazyGetReturnReplacementListQuery()

    useFocusEffect(
        useCallback(() => {
            fetchReturnReplacementData()
            setCurrentPage(1)
            setMoreLoading(false)
            setListEnd(false)
        }, [fromDate, toDate])
    )

    const fetchReturnReplacementData = async () => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            setLoading(true)
            const reqbody = {
                fromDate,
                toDate,
                pageNo: 1,
                pageSize: 10
            }
            const payload = {
                body: reqbody,
                headerOptions: headerOptions
            }
            const response = await getReturnReplacementList(payload).unwrap()
            //console.log('useLazyGetReturnReplacementListQuery response:-', response)
            //setListData(response.returnsReplacement)
            setOrderList(response.returnsReplacement)
            setLoading(false)
        } catch (error) {
            setLoading(false)
            setOrderList([])
            console.log('error while fetching list data:-', error)
            errorHandler(error)
        }
    }

    const fetchMoreList = async () => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            if (moreLoading) return
            if (!listEnd && orderList && orderList.length) {
                const nextPage = currentPage + 1
                const reqbody = {
                    fromDate,
                    toDate,
                    pageNo: nextPage,
                    pageSize: 10
                }
                console.log('route is reqbody', reqbody, listEnd)
                const payload = {
                    body: reqbody,
                    headerOptions: headerOptions
                }
                setMoreLoading(true)
                const response = await getReturnReplacementList(payload).unwrap()
                //console.log('useLazyGetReturnReplacementListQuery response:-', JSON.stringify(response.returnsReplacement))
                if (response.returnsReplacement && response.returnsReplacement.length) {
                    //setListData([...response.returnsReplacement])
                    setOrderList([...orderList, ...response.returnsReplacement])
                    setCurrentPage(nextPage)
                } else {
                    setListEnd(true)
                }
                setMoreLoading(false)
            }
        } catch (error) {
            setMoreLoading(false)
            console.log('fetchMoreHistory', error)
            errorHandler(error)
        }
    }

    const onPressCard = (selectItem) => {
        setSelectedOrder(selectItem)
    }

    const navigation = useNavigation()

    const createNewRequest = (type) => {
        navigation.navigate('ReplacementEligibleOrder', {
            type: type
        })
    }

    const navigateToRequestDetails = (OrderDetails) => {
        navigation.navigate('ReplacementDetails', {
            orderDetails: OrderDetails
        })
    }

    const cancelNewRequest = () => {
        setShowModel(false)
    }

    const modalOption = () => {
        setShowModel(!showModel)
    }

    return (
        <>
            <ReplacementScreenComponent
                OrderList={orderList}
                selectedOrder={selectedOrder}
                showModel={showModel}
                onPressCard={onPressCard}
                createNewRequest={createNewRequest}
                navigateToRequestDetails={navigateToRequestDetails}
                modalOption={modalOption}
                cancelNewRequest={cancelNewRequest}
                navigation={navigation}
                loading={loading}
                fetchMoreList={fetchMoreList}
                moreLoading={moreLoading}
            />
        </>
    )
}


export default ReplacementScreen
