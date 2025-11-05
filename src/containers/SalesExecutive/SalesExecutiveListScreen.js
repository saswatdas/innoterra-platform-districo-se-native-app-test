import React, { useState, useCallback } from 'react'
import { useFocusEffect, useIsFocused } from '@react-navigation/native'
import SalesExecutiveListScreenComponent from '../../components/SalesExecutive/SalesExecutiveListScreenComponent'
import { useNavigation } from "@react-navigation/native"
import { useLazyGetSalesExecutiveListQuery } from '../../api/CommonServices'
import { mandatoryHeadersOptionBasedOnRole } from '../../utils/mandatoryHeaders'
import { useDispatch, useSelector } from 'react-redux'
import { addUserSEToSMStore } from '../../store/slices/userDetailsSlice'
import { navigateToHome } from '../../utils/service'
import { errorHandler } from '../../utils/errorHandling'

const SalesExecutiveListScreen = (props) => {

    const isFocused = useIsFocused()
    const navigation = useNavigation()
    const dispatch = useDispatch()

    const [getManagerList] = useLazyGetSalesExecutiveListQuery()

    const { userDetails } = useSelector(state => state.user)


    const [managerList, setManagerList] = useState([])
    const [count, setCount] = useState(0)
    const [selectedManager, setSelectedManager] = useState(null)
    const [showModel, setShowModel] = useState(false)
    const [loading, setLoading] = useState(false)
    const [buttonLoading, setButtonLoading] = useState(false)

    useFocusEffect(
        useCallback(() => {
            setSelectedManager(null)
            setCount(0)
            setManagerList([])
            fetchSalesManagerData()
        }, [isFocused])
    )

    const fetchSalesManagerData = async () => {
        try {
            const headerOptions = await mandatoryHeadersOptionBasedOnRole()
            setLoading(true)
            const reqbody = {
                headerOptions: headerOptions
            }
            const response = await getManagerList(reqbody).unwrap()
            //console.log("useLazyGetSalesExecutiveListQuery response:-", response)
            if (response.status === 'Success') {
                setManagerList(response.salesExecutive)
                setCount(response.seCount)
            }
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log('error while fetching list data:-', error)
            errorHandler(error)
        }
    }

    const cancelAction = () => {
        setSelectedManager(null)
        setShowModel(false)
    }

    const confirmAction = async () => {
        try {
            setButtonLoading(true)
            dispatch(addUserSEToSMStore({ ...selectedManager }))
            setButtonLoading(false)
            setSelectedManager(null)
            setShowModel(false)
            navigateToHome()            
        } catch (error) {
            setButtonLoading(false)
            console.log('error while upadting data:-', error)
            errorHandler(error)
        }
    }


    const onPressCard = (selectItem) => {
        setSelectedManager(selectItem)
        setShowModel(true)
    }

    return (
        <>
            <SalesExecutiveListScreenComponent
                managerList={managerList}
                count={count}
                onPressCard={onPressCard}
                selectedManager={selectedManager}
                showModel={showModel}
                cancelAction={cancelAction}
                confirmAction={confirmAction}
                loading={loading}
                buttonLoading={buttonLoading}
                userDetails={userDetails}
            />
        </>
    )

}

export default SalesExecutiveListScreen