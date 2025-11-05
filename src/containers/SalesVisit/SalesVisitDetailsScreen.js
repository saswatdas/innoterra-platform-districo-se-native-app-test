import React, { useState, useCallback } from 'react'
import { useFocusEffect, useIsFocused } from '@react-navigation/native'
import SalesVisitDetailsScreenComponent from '../../components/SalesVisit/SalesVisitDetailsScreenComponent'
import { collateDataFromServerI } from '../../components/InnoterraFormComponents/InnoterraReactNativeFormHelper'
import { useLazyGetVisitDetailsQuery } from '../../api/VisitServices'
import { mandatoryHeadersOption } from '../../utils/mandatoryHeaders'
import { errorHandler } from '../../utils/errorHandling'

const SalesVisitDetailsScreen = (props) => {

    const visitId = props.route.params.visitId
    const readOnly = false
    const isFocused = useIsFocused()

    const [getVisitDetails] = useLazyGetVisitDetailsQuery()

    const [loading, setLoading] = useState(false)
    const [visitDetails, setVisitDetails] = useState({})
    const [puropseReason, setPuropseReason] = useState([])
    const [geoLocation, setGeoLocation] = useState({})

    const sectionArrangement = [
        {
            uiArrangements: ['leadStatus']
        }
    ]

    const uiConfiguration = { // onsubmit functions should come ver here to be handled withing config
        uiControls: {
            leadStatus: {
                label: 'Lead Status',
                name: 'leadStatus',
                type: 'single-select',
                text_type: 'string'
            }
        },
        sectionArrangements: sectionArrangement,
        onSubmit: async (fieldLabel, value, higherLevelFieldLabel = null) => {
        }
    }

    const rawFormdata = {
        leadStatus: {
            value: '',
            error: null,
            options: [],
            dbValue: '',
            isDisabled: true,
        }
    }

    const [formControls, setFormControls] = useState(rawFormdata)

    useFocusEffect(
        useCallback(() => {
            setPuropseReason([])
            fetchVisitDetails()
        }, [isFocused])
    )

    const fetchVisitDetails = async () => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            setLoading(true)
            const reqbody = {
                visitId: visitId
            }
            
            const payload = {
                body: reqbody,
                headerOptions: headerOptions
            }
            const response = await getVisitDetails(payload).unwrap()
            console.log('useLazyGetVisitDetailsQuery:-', response)
            if (response.status === 'Success') {
                const visitInfo = response.visitDetails
                setVisitDetails(visitInfo)
                setPuropseReason(visitInfo.purposeOfVisit.value)
                if (visitInfo.myReasonNotListed === 1 && visitInfo.myReason) {
                    setPuropseReason([...visitInfo.purposeOfVisit.value, visitInfo.myReason])
                } else {
                    setPuropseReason(visitInfo.purposeOfVisit.value)
                }
                setGeoLocation(visitInfo.location)
                if (visitInfo?.leadStatus) {
                    let collatedFormControlsData = collateDataFromServerI(uiConfiguration, formControls, visitInfo, null)
                    setFormControls(collatedFormControlsData)
                }
            } else {
                errorHandler(response)
            }
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log("Error occured while fetching data:-", error)
            errorHandler(error)
        }
    }

    return (
        <>
            <SalesVisitDetailsScreenComponent
                visitDetails={visitDetails}
                geoLocationDetails={geoLocation}
                puropseReason={puropseReason}
                uiConfiguration={uiConfiguration}
                setFormControls={setFormControls}
                formControls={formControls}
                readOnly={readOnly}
                loading={loading} />
        </>
    )
}
export default SalesVisitDetailsScreen