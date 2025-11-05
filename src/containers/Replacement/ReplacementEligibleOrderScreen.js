import React, { useState, useCallback } from 'react'
import { useNavigation, useFocusEffect } from "@react-navigation/native"
import { useLazyGetReturnReplacementEligibleListQuery } from '../../api/OrderServices'
import ReplacementEligibleOrderScreenComponent from '../../components/Replacement/ReplacementEligibleOrderScreenComponent'
import { mandatoryHeadersOption } from '../../utils/mandatoryHeaders'
import { errorHandler } from '../../utils/errorHandling'

const ReplacementEligibleOrderScreen = (props) => {

    // const typeOfRequest = props.route.params.type

    const [getEligibleList] = useLazyGetReturnReplacementEligibleListQuery()

    const [loading, setLoading] = useState(false)
    const [orderList, setOrderList] = useState([])
    const [searchData, setSearchData] = useState([])
    const [searchView, setSearchView] = useState(false)
    const [searchLoading, setSearchLoading] = useState(false)
    const [count, setCount] = useState(null)
    
    useFocusEffect(
        useCallback(() => {
            setSearchView(false)
            setSearchData([])
            setSearchView(false)
            setCount(null)
            fetchReturnReplacementEligibleData()
        }, [])
    )

    const fetchReturnReplacementEligibleData = async () => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            setLoading(true)
            const payoad = {
                headerOptions: headerOptions
            }
            const responseTest = await getEligibleList(payoad).unwrap()
            console.log('result', responseTest)
            setOrderList(responseTest.eligibleOrders)
            setCount(responseTest.totalOrderCount)
            if (searchView) {
                setSearchView(false)
            }
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log('error while fetching list data:-',error)
            errorHandler(error)
        }
    }

    const searchOrder = async (value) => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            setSearchLoading(true)

            const payload = {
                searchOrder: value,
                headerOptions: headerOptions
            }

            const searchResponse = await getEligibleList(payload).unwrap()
            console.log('searchOrder response', searchResponse)
            if (searchResponse.status === 'Success') {
                setSearchData(searchResponse.eligibleOrders)
                setCount(searchResponse.totalOrderCount)
            } else {
                errorHandler(searchResponse)
            }
            setSearchLoading(false)
        } catch (error) {
            setSearchLoading(false)
            console.log("searchOrder", error)
            errorHandler(error)
        }
    }

    const showSearchResult = (result) => {
        setSearchView(true)
        setCount(result.count)
        setOrderList([result])
        setSearchData([])
    }

    const navigation = useNavigation()
    
    const requestNewReplacement = (orderData) => {
        navigation.navigate('RequestReplacement', { 
            // typeOfRequest: typeOfRequest,
            orderData: orderData
         })
    }

    return (
        <>
            <ReplacementEligibleOrderScreenComponent
                orderList={orderList}
                count={count}
                // typeOfRequest={typeOfRequest}
                requestNewReplacement={requestNewReplacement}
                loading={loading}
                searchData={searchData}
                setSearchData={setSearchData}
                searchView={searchView}
                searchOrder={searchOrder}
                searchLoading={searchLoading}
                showSearchResult={showSearchResult}
                fetchReturnReplacementEligibleData={fetchReturnReplacementEligibleData}
            />
        </>
    )

}


export default ReplacementEligibleOrderScreen
