import React from 'react'
import { useNavigation } from "@react-navigation/native";

import NotificationListScreenComponent from '../../components/Notification/NotificationListScreenComponent'

const NotificationListScreen = (props) => {

    const NotificationList = [
        {
            date: '26 Nov 2020',
            name: 'Surendra Reddy',
            mobileNo: '9898098789'
        },
        {
            date: '25 Nov 2020',
            name: 'Sushant Agarwal',
            mobileNo: '9898765432'
        }
    ]

    const navigation = useNavigation()

    const navigateToDetails = () => {
        navigation.navigate('NotificationDetail')
    }
    
    return (

        <>
            <NotificationListScreenComponent
            NotificationList={NotificationList}
            navigateToDetails={navigateToDetails} />
        </>

    )

}

export default NotificationListScreen