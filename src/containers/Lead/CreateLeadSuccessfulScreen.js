import React, {useState} from 'react'
import { useNavigation, StackActions } from "@react-navigation/native"
import CreateLeadSuccessfulScreenComponent from '../../components/Lead/CreateLeadSuccessfulScreenComponent'
import { navigateToHome } from '../../utils/service'

const CreateLeadSuccessfulScreen = (props) => {

    const navigation = useNavigation()

    const initiateNewReport = () => {
        navigation.navigate('SalesVisitNewLead', { leadFlow: true })
    }
    
    return (
        <>
            <CreateLeadSuccessfulScreenComponent
            initiateNewReport={initiateNewReport}
            navigateToHome={navigateToHome} />
        </>
    )

}

export default CreateLeadSuccessfulScreen
