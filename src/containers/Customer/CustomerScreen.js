import React, { useState, useEffect, useCallback } from 'react'
import { useFocusEffect, useIsFocused } from '@react-navigation/native'
import { errorHandler } from '../../utils/errorHandling'

import CustomerScreenComponent from '../../components/Customer/CustomerScreenComponent'

import { Colors } from '../../config/constants'

import ProfileRedDot from '../../assets/svg/profile_red_dot.svg'
import Tags from '../../assets/svg/tags.svg'
import { useLazyGetCustomerListQuery, useLazySearchCustomerQuery } from '../../api/CustomerServices'
import { mandatoryHeadersOption } from '../../utils/mandatoryHeaders'
import {
    useLazyGetMasterDataQuery,
    useLazyGetFilterdedMasterDataQuery,
} from "../../api/MasterServices"
import { sub } from 'date-fns'

const ButtonText = 'Add Customer'
const ButtonText2 = 'Search for Customer'
const ButtonText3 = 'Create Order'
const ButtonText4 = 'Last Order'
const ButtonText5 = 'Call'

defaultfilter = [{ label: 'Active', value: 'Active' }]

const CustomerScreen = (props) => {

    const [getMasterData] = useLazyGetMasterDataQuery()
    const [getCustomerList] = useLazyGetCustomerListQuery()
    const [getSearchResult] = useLazySearchCustomerQuery()
    const rawCustomerList = { actualData: [], filterData: [] }
    const isFocused = useIsFocused()

    const [filters, setFilters] = useState(defaultfilter)
    const [subFilters, setSubFilters] = useState([])
    const [option, setOption] = useState(defaultfilter[0].value)
    const [subOption, setSubOption] = useState(null)
    const [selectedCustomer, setSelectedCustomer] = useState(null)
    const [customerData, setCustomerData] = useState(rawCustomerList)
    const [loading, setLoading] = useState(false)
    const [searchData, setSearchData] = useState([])
    const [searchView, setSearchView] = useState(false)
    const [searchLoading, setSearchLoading] = useState(false)
    const [showHalfModal, setShowHalfModal] = useState(false)


    const fetchMasterData = async () => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            setLoading(true)
            const masterDataParams = {
                queryId: "segmentTypes",
                headerOptions: headerOptions
            }
            const response = await getMasterData(masterDataParams).unwrap()
            // console.log("useLazyGetMasterDataQuery response:-", response.segmentTypes)
            setFilters([...defaultfilter, ...response.segmentTypes.non_alpha])
            setSubFilters([...response.segmentTypes.alpha])
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log("error while fetching master data for customer:-", error)
            errorHandler(error)
        }
    }


    useFocusEffect(
        useCallback(() => {
            fetchMasterData()
            setSelectedCustomer(null)
            setSearchView(false)
            setOption(filters[0].value)
            setCustomerData(rawCustomerList)
            fetchCustomerListData()
        }, [isFocused])
    )

    const onPressCard = (selectItem) => {
        setShowHalfModal(true)
        setSelectedCustomer(selectItem)
    }

    useEffect(() => {
        console.log("subOption",subOption)
        if (option === "Active") {
            fetchCustomerListData()
        } else {
            setSubOption(null)
            fetchCustomerListData()
        }
    }, [option,subOption])

    const fetchCustomerListData = async () => {
        try {
            setLoading(true)
            const headerOptions = await mandatoryHeadersOption()
            subUrl = `?status=${option}`
            if (subOption) {
                subUrl = `?status=${subOption}`
            }

            console.log("subUrl",subUrl)
            const customerPayload = {
                headerOptions: headerOptions,
                subUrl: subUrl
            }
            const response = await getCustomerList(customerPayload).unwrap()
            //console.log("useLazyGetCustomerListQuery response:-", response)
            if (response.status === 'Success') {
                setCustomerData({ actualData: [...response.customers], filterData: [...response.customers] })
            }
            setLoading(false)
        } catch (error) {
            setLoading(false)
            setCustomerData({ actualData: [], filterData: [] })
            console.log('error while fetching list data:-', error)
            errorHandler(error)
        }
    }

    const searchCustomer = async (value) => {
        try {
            setSearchLoading(true)
            const headerOptions = await mandatoryHeadersOption()
            const customerPayload = {
                headerOptions: headerOptions,
                searchCustomer: value
            }
            const response = await getSearchResult(customerPayload).unwrap()
            //console.log("useLazySearchCustomerQuery response:-", response)
            if (response.status === 'Success') {
                setSearchData(response?.customers)
            }
            setSearchLoading(false)
        } catch (error) {
            setSearchLoading(false)
            console.log('error while searching:-', error)
            errorHandler(error)
        }
    }

    const showSearchResult = (result) => {
        setSearchView(true)
        const newfilterdata = [result]
        setCustomerData({ ...customerData, filterData: [...newfilterdata] })
        setSearchData([])
    }

    const ShowAllCustomer = () => {
        setOption(filters[0].value)
        const newfilterdata = customerData.actualData
        setCustomerData({ ...customerData, filterData: [...newfilterdata] })
        setSearchView(false)
        setSearchData([])
    }

    const onSelectSubFilter = async (value) => {        
        if(subOption === value){
            setSubOption(null)
        } else{
            setSubOption(value)
        }
    }

    return (
        <>
            {
                <CustomerScreenComponent
                    setOption={setOption}
                    ButtonText={ButtonText}
                    ButtonText2={ButtonText2}
                    filterData={customerData.filterData}
                    filters={filters}
                    onPressCard={onPressCard}
                    searchCustomer={searchCustomer}
                    showSearchResult={showSearchResult}
                    ShowAllCustomer={ShowAllCustomer}
                    searchData={searchData}
                    searchView={searchView}
                    selectedCustomer={selectedCustomer}
                    option={option}
                    loading={loading}
                    searchLoading={searchLoading}
                    showHalfModal={showHalfModal}
                    setShowHalfModal={setShowHalfModal}
                    subFilters={subFilters}
                    onSelectSubFilter={onSelectSubFilter}
                    subOption={subOption}
                    setSearchData={setSearchData}
                />
            }
        </>

    )

}


export default CustomerScreen