import React, { useState } from 'react'
import { useNavigation } from "@react-navigation/native"

import GeoTagScreenComponent from '../../components/GeoTag/GeoTagScreenComponent'




const GeoTagScreen = (props) => {

    const navigation = useNavigation();

    //const [userInfo, setUserInfo] = useState(null)
    const [userInfo, setUserInfo] = useState({ user: 'More fruits store', address: 'Rohan Heights, Block no. 23-24, Plot 40, Sector 22, Sundar bag, MG Road, Noida - 400 009' })
    const [geoLocation, setGeoLocation] = useState(null)
    const [showModal, setShowModal] = useState(false)


    const saveLocation = (coords) => {
        try {
            console.log('lcod', coords)
            setGeoLocation(coords)
        } catch (error) {
            console.log('Error While Saving Location')
        }
    }

    return (
        <>
            <GeoTagScreenComponent
                userInfo={userInfo}
                geoLocation={geoLocation}
                saveLocation={saveLocation}
            />
        </>
    )

}

export default GeoTagScreen