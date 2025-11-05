import React from 'react'
import RequestReplacementSuccessFullScreenComponent from '../../components/Replacement/RequestReplacementSuccessFullScreenComponent'
import { navigateToHome } from '../../utils/service'

const RequestReplacementSuccessFullScreen = (props) => {

    const orderData = props.route.params.orderData
    const productDetails = props.route.params.productDetails
    const documentList = props.route.params.documentList
    // const typeOfRequest = props.route.params.typeOfRequest

    const initiateNewRequest = () => {
        props.navigation.navigate('Replacement')
    }

    return (
        <>
            <RequestReplacementSuccessFullScreenComponent
                orderDetails={orderData}
                documentList={documentList}
                productDetails={productDetails}
                // typeOfRequest={typeOfRequest}
                initiateNewRequest={initiateNewRequest}
                navigateToHome={navigateToHome}
            />
        </>
    )

}


export default RequestReplacementSuccessFullScreen
