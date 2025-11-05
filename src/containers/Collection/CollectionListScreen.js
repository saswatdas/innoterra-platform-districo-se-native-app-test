import React, { useState, useRef } from 'react'
import { useNavigation } from "@react-navigation/native"


import CollectionListScreenComponent from '../../components/Collection/CollectionListScreenComponent'


const ButtonText1 = 'Search for Customer'
const ButtonText2 = 'Back to Home'

const customerData = [
    {
        customerName: 'Santhosh Kumar',
        count: 1,
        amount: 2600,
        status: 'Inactive'
    },
    {
        customerName: 'Akash',
        count: 2,
        amount: 160,
        status: 'TDAU'
    },
    {
        customerName: 'Vinay Kumar',
        count: 3,
        amount: 1600
    },
    {
        customerName: 'Santhosh Kumar',
        count: 1,
        amount: 2600,
        status: 'Inactive'
    },
    {
        customerName: 'Akash',
        count: 2,
        amount: 160,
        status: 'TDAU'
    },
    {
        customerName: 'Vinay Kumar',
        count: 3,
        amount: 1600
    },
    {
        customerName: 'Santhosh Kumar',
        count: 1,
        amount: 2600,
        status: 'Inactive'
    },
    {
        customerName: 'Akash',
        count: 2,
        amount: 160,
        status: 'TDAU'
    },
    {
        customerName: 'Vinay Kumar',
        count: 3,
        amount: 1600
    }
]


const CollectionListScreen = (props) => {

    const navigation = useNavigation()
    const [showMore, setShowMore] = useState(null)

    const onLanguage = () => {
        navigation.navigate('OnBoardSwiper')
    }

    const openMore = (index) => {
        setShowMore(prev => !prev)
    }


    return (
        <>
            <CollectionListScreenComponent
                ButtonText1={ButtonText1}
                ButtonText2={ButtonText2}
                showMore={showMore}
                setShowMore={setShowMore}
                onLanguage={onLanguage}
                openMore={openMore}
                customerData={customerData}
            />
        </>
    )

}

export default CollectionListScreen