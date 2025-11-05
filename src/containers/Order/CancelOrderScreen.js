import React from 'react'
import CancelOrderScreenComponent from '../../components/Order/CancelOrderScreenComponent'
import { navigateToHome } from '../../utils/service'

const CancelOrderScreen = (props) => {

    const orderDetails = props.route.params.orderDetails

    const initiateNewRequest = () => {
        props.navigation.navigate('OrderList')
    }

    return (
        <>
            <CancelOrderScreenComponent
                orderDetails={orderDetails}
                initiateNewRequest={initiateNewRequest}
                navigateToHome={navigateToHome} />
        </>
    )
}

export default CancelOrderScreen

