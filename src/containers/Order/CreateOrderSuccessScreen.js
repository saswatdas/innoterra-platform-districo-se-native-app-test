import React, { useState, useCallback } from 'react'
import { useNavigation, useFocusEffect, useIsFocused } from "@react-navigation/native"
import { useDispatch, useSelector } from 'react-redux'

import CreateOrderSuccessScreenComponent from '../../components/Order/CreateOrderSuccessScreenComponent'
import { Colors } from '../../config/constants'
import { navigateToHome } from '../../utils/service'




const CreateOrderSuccessScreen = (props) => {

    const navigation = useNavigation()
    const isFocused = useIsFocused()
    const dispatch = useDispatch()

    const [isOrderEdit, setIsOrderEdit] = useState(props.route.params?.isOrderEdit)

    const [customer, setCustomer] = useState(props.route.params?.customer)
    const [alreadyPlaced, setAlreadyPlaced] = useState(props.route.params?.alreadyPlaced)

    //console.log('selectedCustomer', customer)

    useFocusEffect(
        useCallback(() => {
            setIsOrderEdit(props.route.params?.isOrderEdit)
            setCustomer(props.route.params?.customer)
            setAlreadyPlaced(props.route.params?.alreadyPlaced)
        }, [isFocused])
    )

    return (
        <>
            <CreateOrderSuccessScreenComponent
                navigation={navigation}
                isEdit={isOrderEdit}
                customer={customer}
                navigateToHome={navigateToHome}
                alreadyPlaced={alreadyPlaced}
            />
        </>
    )

}


export default CreateOrderSuccessScreen