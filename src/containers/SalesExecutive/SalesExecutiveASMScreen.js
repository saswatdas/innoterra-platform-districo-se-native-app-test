import React, { useState, useCallback, useEffect } from 'react'
import { useFocusEffect, useIsFocused } from '@react-navigation/native'
import SalesExecutiveASMScreenComponent from '../../components/SalesExecutive/SalesExecutiveASMScreenComponent'
import { useNavigation } from "@react-navigation/native"
import { useSelector } from 'react-redux'
import { useLazyGetSalesExecutiveRoutesQuery, useLazyGetSalesExecutiveItemWiseReportQuery } from '../../api/CommonServices'
import { mandatoryHeadersOptionBasedOnRole, mandatoryHeadersOption } from '../../utils/mandatoryHeaders'
import { navigateToHome } from '../../utils/service'
import { errorHandler } from '../../utils/errorHandling'
import { exportItemWiseReportToExcel } from '../../utils/xlxs_export'
import { handleFinalOnSubmit, ERROR_MESSAGES, COMMON_REGEXES, getUpdatedValuesOnly, validateFormControl2 } from '../../components/InnoterraFormComponents/InnoterraReactNativeFormHelper'

const SalesExecutiveASMScreen = (props) => {

    const isFocused = useIsFocused()
    const navigation = useNavigation()
    const { userDetails } = useSelector(state => state.user)
    const [isMain, setIsMain] = useState(props.route.params?.isMain || false)

    return (
        <>
            <SalesExecutiveASMScreenComponent
                navigation={navigation}
                userDetails={userDetails}
                isMain={isMain}
            />
        </>
    )

}

export default SalesExecutiveASMScreen