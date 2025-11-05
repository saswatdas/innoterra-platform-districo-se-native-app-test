import React, { useState, useEffect, useCallback } from 'react'
import { useNavigation, useFocusEffect, useIsFocused } from '@react-navigation/native'
import { fetchOutstandingList } from '../../api/CommonServices'
import OutstandingListScreenComponent from '../../components/Outstanding/OutstandingListScreenComponent'
import { useLazyGetOutstandingListQuery } from '../../api/payments'
import { mandatoryHeadersOption } from '../../utils/mandatoryHeaders'
import { errorHandler } from '../../utils/errorHandling'

const ButtonText1 = 'Search for customer'
const ButtonText2 = 'Record Collection'
const ButtonText3 = 'Call'

const OutstandingListScreen = (props) => {

    const [getOutsandingList] = useLazyGetOutstandingListQuery()

    const navigation = useNavigation()
    const isFocused = useIsFocused()

    const [selectedCustomer, setSelectedCustomer] = useState(null)
    const [loading, setLoading] = useState(false)
    const [outstandingList, setOutstandingList] = useState([])
    const [searchData, setSearchData] = useState([])
    const [searchView, setSearchView] = useState(false)
    const [searchLoading, setSearchLoading] = useState(false)
    const [showHalfModal, setShowHalfModal] = useState(false)

    useFocusEffect(
        useCallback(() => {
            setSelectedCustomer(null)
            setOutstandingList({})
            fetchOutstandingList()
        }, [isFocused])
    )

    const fetchOutstandingList = async () => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            setLoading(true)
            const payLoad = {
                headerOptions: headerOptions
            }
            const response = await getOutsandingList(payLoad).unwrap()
            //console.log("useLazyGetOutstandingListQuery response:-", response)
            setOutstandingList({ ...response })
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log('fetchOutstandingList', error)
            errorHandler(error)
        }
    }

    const onPressCard = (selectItem) => {
        setShowHalfModal(true)
        setSelectedCustomer(selectItem)
    }


    const navigateToPaymentCollection = (value, name) => {
        navigation.navigate('PaymentCollectionScreen', { customer: selectedCustomer })
    }

    const searchCustomer = async (value) => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            setSearchLoading(true)
            const payLoad = {
                headerOptions: headerOptions,
                searchOutStanding: value
            }
            const response = await getOutsandingList(payLoad).unwrap()
            //console.log("useLazyGetOutstandingListQuery response:-", response)
            setOutstandingList({ ...response })
            setSearchData(response.outstandingPayments)
            setSearchLoading(false)
        } catch (error) {
            setSearchLoading(false)
            console.log('fetchOutstandingList', error)
            errorHandler(error)
        }
    }



    const ShowSearchResult = (result) => {
        setSearchView(true)
        const newfilterdata = [result]
        setOutstandingList({ ...outstandingList, outstandingPayments: newfilterdata })
        setSearchData([])
    }


    const ShowAllCustomer = async () => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            setLoading(true)
            const payLoad = { headerOptions: headerOptions }
            const response = await getOutsandingList(payLoad).unwrap()
            //console.log("useLazyGetOutstandingListQuery response:-", response)
            setOutstandingList({ ...response })
            setSearchView(false)
            setSearchData([])
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log('fetchOutstandingList', error)
            errorHandler(error)
        }
    }


    return (
        <>
            <OutstandingListScreenComponent
                ButtonText1={ButtonText1}
                ButtonText2={ButtonText2}
                ButtonText3={ButtonText3}
                navigateToPaymentCollection={navigateToPaymentCollection}
                onPressCard={onPressCard}
                selectedCustomer={selectedCustomer}
                loading={loading}
                outstandingData={outstandingList}
                searchCustomer={searchCustomer}
                ShowSearchResult={ShowSearchResult}
                searchData={searchData}
                setSearchData={setSearchData}
                searchView={searchView}
                ShowAllCustomer={ShowAllCustomer}
                searchLoading={searchLoading}
                showHalfModal={showHalfModal}
                setShowHalfModal={setShowHalfModal}
            />
        </>
    )

}

export default OutstandingListScreen