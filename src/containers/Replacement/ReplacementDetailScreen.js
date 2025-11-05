import React, { useState, useCallback } from 'react'
import { useFocusEffect, useIsFocused } from '@react-navigation/native'
import { useLazyGetReturnReplacementDetailsQuery } from '../../api/OrderServices'
import ReplacementDetailsScreenComponent from '../../components/Replacement/ReplacementDetailsScreenComponent'
import { mandatoryHeadersOption } from '../../utils/mandatoryHeaders'
import { errorHandler } from '../../utils/errorHandling'


const ReplacementDetailsScreen = (props) => {

    const orderInfo = props.route.params.orderDetails

    const [getOrderDetails] = useLazyGetReturnReplacementDetailsQuery()
    const isFocused = useIsFocused()

    const [showModel, setShowModel] = useState(false)
    const [loading, setLoading] = useState(false)
    const [orderDetails, setOrderDetails] = useState({})

    useFocusEffect(
        useCallback(() => {
            fetchOrderDetails()
        }, [isFocused])
    )

    const fetchOrderDetails = async () => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            setLoading(true)
            const payload = {
                orderId: orderInfo.referenceOrderId,
                headerOptions: headerOptions
            }
            const response = await getOrderDetails(payload).unwrap()
            //console.log("useLazyGetReturnReplacementDetailsQuery response:-", response, orderInfo.referenceOrderId)
            if (response.status === 'Success') {
                setOrderDetails(response.returnsReplacementDetails)
            } else {
                errorHandler(response)
            }
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log('error while fetching data:-', error)
            errorHandler(error)
        }
    }

    const documentList = [
        {}, {}, {}
    ]

    const cancelRequest = () => {
        setShowModel(false)
        props.navigation.navigate('Replacement')
    }

    const modalOption = () => {
        setShowModel(!showModel)
    }

    return (
        <>
            <ReplacementDetailsScreenComponent
                orderDetails={orderDetails}
                documentList={documentList}
                showModel={showModel}
                cancelRequest={cancelRequest}
                modalOption={modalOption}
                loading={loading}
            />
        </>
    )
}


export default ReplacementDetailsScreen
