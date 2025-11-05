import React from 'react'
import { useNavigation } from "@react-navigation/native";

import NotificationDetailScreenComponent from '../../components/Notification/NotificationDetailScreenComponent'

const NotificationDetailScreen = (props) => {

    const navigation = useNavigation()

    const userInfo = {
        name: 'Rohit Kumar',
        role: 'Sales Executive, Mumbai',
        mobileNumber: '+91 9898989898',
        emailId: 'abc@farmlink.com',
        address: 'Akshya Nagar, 1st Block Rammurthy, Bangalore, Karnataka-560016, India'
    }

    const navigateToAddCustomer = () => {
        navigation.navigate('AddCustomer')
    }
    
    return (

        <>
            <NotificationDetailScreenComponent
            userInfo={userInfo}
            navigateToAddCustomer={navigateToAddCustomer} />
        </>

    )

}

export default NotificationDetailScreen