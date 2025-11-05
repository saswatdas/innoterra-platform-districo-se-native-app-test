import React, {useState} from 'react'
import { useNavigation, StackActions } from "@react-navigation/native"
import SalesVisitReportSubmitScreenComponent from '../../components/SalesVisit/SalesVisitReportSubmitScreenComponent'
import { navigateToHome } from '../../utils/service'

const SalesVisitReportSubmitScreen = (props) => {

    const leadFlow = props.route.params.leadFlow

    const navigation = useNavigation()

    const initiateNewReport = () => {
        if (leadFlow) {
            props.navigation.navigate('HomeContainer', { screen: 'Lead'})
        } else {
            props.navigation.navigate('SalesVisit')
        }
    }
    
    return (
        <>
            <SalesVisitReportSubmitScreenComponent
            initiateNewReport={initiateNewReport}
            navigateToHome={navigateToHome} />
        </>
    )

}

export default SalesVisitReportSubmitScreen
