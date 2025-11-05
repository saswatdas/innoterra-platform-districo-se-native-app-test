import React, { useState, useCallback } from 'react'
import { useNavigation, useFocusEffect, useIsFocused } from "@react-navigation/native"
import PaymentSubmittedScreenComponent from '../../components/Collection/PaymentSubmittedScreenComponent'
import { navigateToHome } from '../../utils/service'

const PaymentSubmittedScreen = (props) => {

    const isFocused = useIsFocused()

    const [paymentAmount, setPaymentAmount] = useState(props.route.params.paymentAmount)
    const [customerName, setCustomerName] = useState(props.route.params.customerName)
    const [outstandingAmount, setOutstandingAmount] = useState(props.route.params.outstandingAmount)


    useFocusEffect(
        useCallback(() => {
            setPaymentAmount(props.route.params.paymentAmount)
            setOutstandingAmount(props.route.params.customerName)
            setOutstandingAmount(props.route.params.outstandingAmount)
        }, [isFocused])
    )

    // const navigateToHome = (payment) => {
    //     props.navigation.navigate('HomeContainer', { screen: 'Home' })
    // }

    return (
        <>
            <PaymentSubmittedScreenComponent
                paymentAmount={paymentAmount}
                customerName={customerName}
                outstandingAmount={outstandingAmount}
                navigateToHome={navigateToHome}
            />
        </>
    )

}

export default PaymentSubmittedScreen