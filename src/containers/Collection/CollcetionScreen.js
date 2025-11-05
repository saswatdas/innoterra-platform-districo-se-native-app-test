import React, { useState, useCallback, useEffect } from 'react'
import { useFocusEffect } from "@react-navigation/native"
import { useSelector } from 'react-redux'
import { useLazyGetCollectionListByDateRangeQuery } from '../../api/payments'

import CollectionScreenComponent from '../../components/Collection/CollectionScreenComponent'
import { mandatoryHeadersOption } from '../../utils/mandatoryHeaders'
import { errorHandler } from '../../utils/errorHandling'

const CollectionScreen = (props) => {

    const [getCollectionList] = useLazyGetCollectionListByDateRangeQuery()
    const { fromDate, toDate } = useSelector(state => state.dateFilter)

    const [loading, setLoading] = useState(false)
    const [collectionList, setCollectionList] = useState([])
    const [collectionAmount, setCollectionAmount] = useState(0)
    const [currentPage, setCurrentPage] = useState(1)
    const [moreLoading, setMoreLoading] = useState(false)
    const [listEnd, setListEnd] = useState(false)
    const [searchData, setSearchData] = useState([])
    const [searchView, setSearchView] = useState(false)
    const [searchLoading, setSearchLoading] = useState(false)


    useFocusEffect(
        useCallback(() => {
            setCurrentPage(1)
            setMoreLoading(false)
            setListEnd(false)
            fetchCollectionList()
        }, [fromDate, toDate])
    )

    const fetchCollectionList = async () => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            setLoading(true)
            const payload = {
                fromDate,
                toDate,
                pageNo: 1,
                pageSize: 10,
                headerOptions: headerOptions
            }
            const response = await getCollectionList(payload).unwrap()
            //console.log("useLazyGetCollectionListByDateRangeQuery response:-", response)
            setCollectionList(response)
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log('fetchCollectionList', error)
            errorHandler(error)
        }
    }


    const searchCollections = async (value) => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            setSearchLoading(true)
            const payload = {
                fromDate,
                toDate,
                pageNo: 1,
                pageSize: 10,
                searchCustomer: value,
                headerOptions: headerOptions
            }
            const response = await getCollectionList(payload).unwrap()
            //console.log("searchCollections response:-", response)
            setCollectionList({ ...response })
            setSearchData(response.paymentCollection)
            setSearchLoading(false)
        } catch (error) {
            setSearchLoading(false)
            console.log('searchCollections', error)
            errorHandler(error)
        }
    }



    const showSearchResult = (result) => {
        setSearchView(true)
        const newfilterdata = [result]
        setCollectionList({ ...collectionList, paymentCollection: newfilterdata })
        setSearchData([])
    }


    const showAllCollections = async () => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            setLoading(true)
            const payload = {
                fromDate,
                toDate,
                pageNo: 1,
                pageSize: 10,
                headerOptions: headerOptions
            }
            const response = await getCollectionList(payload).unwrap()
            //console.log("showAllCollections response:-", response)
            setCollectionList({ ...response })
            setSearchView(false)
            setSearchData([])
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log('showAllCollections', error)
            errorHandler(error)
        }
    }



    const fetchMoreCollections = async () => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            if (moreLoading || searchView) return
            if (!listEnd && collectionList.paymentCollection && collectionList.paymentCollection.length) {
                const nextPage = currentPage + 1
                const payload = {
                    pageNo: nextPage,
                    pageSize: 15,
                    fromDate,
                    toDate,
                    headerOptions: headerOptions
                }
                console.log('route is reqbody', payload, listEnd)
                setMoreLoading(true)
                const response = await getCollectionList(payload).unwrap()
                const newcollectionList = { ...collectionList, paymentCollection: [...collectionList.paymentCollection, ...response.paymentCollection] }
                setCollectionList(newcollectionList)
                if (response.paymentCollection && response.paymentCollection.length) {
                    setCurrentPage(nextPage)
                } else {
                    setListEnd(true)
                }
                setMoreLoading(false)
            }
        } catch (error) {
            console.log('fetchMoreCollections', error)
            errorHandler(error)
        }
    }


    return (
        <>
            <CollectionScreenComponent
                collectionList={collectionList}
                totalCollection={collectionAmount}
                loading={loading}
                searchLoading={searchLoading}
                searchView={searchView}
                searchData={searchData}
                setSearchData={setSearchData}
                searchCollections={searchCollections}
                showSearchResult={showSearchResult}
                showAllCollections={showAllCollections}
                moreLoading={moreLoading}
                fetchMoreCollections={fetchMoreCollections}
            />
        </>
    )

}

export default CollectionScreen