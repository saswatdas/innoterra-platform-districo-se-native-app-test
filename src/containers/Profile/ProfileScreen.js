import React, { useState, useCallback } from 'react'
import { useFocusEffect, useNavigation, useIsFocused } from '@react-navigation/native'
import { fetchUserProfile } from '../../api/CommonServices'
import ProfileScreenComponent from '../../components/Profile/ProfileScreenComponent'
import { mandatoryHeadersOption } from '../../utils/mandatoryHeaders'
import { errorHandler } from '../../utils/errorHandling'

import { useLazyGetUserProfileQuery } from '../../api/CommonServices'

const ProfileScreen = (props) => {

    const [getUserInfo] = useLazyGetUserProfileQuery()

    const [userInfo, setUserInfo] = useState(null)
    const [loading, setLoading] = useState(false)

    const navigation = useNavigation()
    const isFocused = useIsFocused()

    useFocusEffect(
        useCallback(() => {
            fetchProfileData()
        }, [isFocused])
    )

    const fetchProfileData = async () => {
        try {
            setLoading(true)
            const headerOptions = await mandatoryHeadersOption()
            const payload = {
                headerOptions: headerOptions
            }
            const response = await getUserInfo(payload).unwrap()
            console.log('result', response)
            if (response.status === 'Success') {
                setUserInfo(response.userProfile)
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

    return (

        <>
            <ProfileScreenComponent
                userInfo={userInfo}
                loading={loading}
            />
        </>

    )

}

export default ProfileScreen