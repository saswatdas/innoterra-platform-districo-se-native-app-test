import React, { useState, useEffect, useCallback } from 'react'
import { useFocusEffect, useIsFocused } from '@react-navigation/native'


import OutstandingScreenComponent from '../../components/Outstanding/OutstandingScreenComponent'

const OutstandingScreen = (props) => {
    const isFocused = useIsFocused()
    const [tabValue, setTabValue] = useState(props.route.params?.previewTab || 'Outstanding') 


    useFocusEffect(
        useCallback(() => {
            setTabValue(props.route.params?.previewTab || 'Outstanding')
        }, [isFocused])
      )


    return (
        <>
            <OutstandingScreenComponent
                tabValue={tabValue}
                setTabValue={setTabValue} />
        </>
    )

}

export default OutstandingScreen