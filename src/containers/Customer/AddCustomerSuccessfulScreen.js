import React from 'react'

import AddCustomerSuccessfulScreenComponent from '../../components/Customer/AddCustomerSuccessfulScreenComponent'
import { navigateToHome } from '../../utils/service'

const AddCustomerSuccessfulScreen = (props) => {

    const storeName = props.route.params.storeName
    const isAddCustomer = props.route.params.isAddCustomer
    const personalKyc = props.route.params.personalKyc
    const bussinessKyc = props.route.params.bussinessKyc

    const initiateNewRequest = () => {
        props.navigation.navigate('AddCustomer')
    }

    return (
        <>
            <AddCustomerSuccessfulScreenComponent
                storeName={storeName}
                isAddCustomer={isAddCustomer}
                personalKyc={personalKyc}
                bussinessKyc={bussinessKyc}
                initiateNewRequest={initiateNewRequest}
                navigateToHome={navigateToHome} />
        </>
    )
}

export default AddCustomerSuccessfulScreen

