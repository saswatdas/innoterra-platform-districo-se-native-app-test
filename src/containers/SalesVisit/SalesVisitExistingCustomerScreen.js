import React, { useState, useCallback } from 'react'
import { useFocusEffect, useIsFocused, useNavigation } from '@react-navigation/native'
import { useSelector } from 'react-redux'

import SalesVisitExistingCustomerScreenComponent from '../../components/SalesVisit/SalesVisitExistingCustomerScreenComponent';
import { handleFinalOnSubmit, ERROR_MESSAGES, COMMON_REGEXES, getUpdatedValuesOnly, validateFormControl2 } from '../../components/InnoterraFormComponents/InnoterraReactNativeFormHelper'
import { useLazyGetMasterDataQuery } from '../../api/MasterServices'
import { useLazySearchCustomerQuery } from '../../api/CustomerServices'
import { useCreateVisitMutation } from '../../api/VisitServices'
import { toastAndroid, validateVisitGeoCoordinates } from '../../utils/general'
import { mandatoryHeadersOption, mandatoryHeadersOptionBasedOnRole } from '../../utils/mandatoryHeaders'
import { errorHandler } from '../../utils/errorHandling'

const SalesVisitExistingCustomerScreen = (props) => {

    const customerDetails = props?.screenProps || null
    const { marketPlaceSettings } = useSelector(state => state.user)

    const [getMasterData] = useLazyGetMasterDataQuery()
    const [getSearchResult] = useLazySearchCustomerQuery()
    const [createVisit] = useCreateVisitMutation()

    const readOnly = false
    const navigation = useNavigation()
    const isFocused = useIsFocused()

    const [userInfo, setUserInfo] = useState(null)
    const [geoLocation, setGeoLocation] = useState({})
    const [loading, setLoading] = useState(false)
    const [searchData, setSearchData] = useState([])
    const [searchLoading, setSearchLoading] = useState(false)
    const [docError, setDocError] = useState(false)
    const [documentList, setDocumentDetails] = useState([])
    const [buttonLoading, setButtonLoading] = useState(false)
    const [isCustomerSelected, setIsCustomerSelected] = useState(false)
    const [locationError, setLocationError] = useState(false)

    console.log('customerDetails ----->', customerDetails)


    const saveLocation = (coords) => {
        try {
            console.log("lcod", coords)
            setGeoLocation(coords)
            setLocationError(false)
        } catch (error) {
            console.log("Error While Saving Location")
        }
    }

    const ButtonText = 'Search for customer'

    const uiArrangements = ['purposeOfVisit', 'reasonNotListed', 'myReason', 'remarks']

    const uiConfiguration = { // onsubmit functions should come ver here to be handled withing config
        uiControls: {
            purposeOfVisit: {
                label: 'Choose purpose of visit',
                name: 'purposeOfVisit',
                type: 'multi-chip',
                isRequired: true,
            },
            reasonNotListed: {
                label: 'My reason is not in the list',
                name: 'reasonNotListed',
                type: 'checkbox-input'
            },
            myReason: {
                label: 'Your reason here',
                name: 'myReason',
                type: 'text-input',
                isRequired: true,
                isValidationRequired: true,
                errorMessage: ERROR_MESSAGES.MANDATORY_REASON_FIELD,
                validationRules: {
                    regex_test: [
                        COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX,
                    ]
                }
            },
            remarks: {
                label: 'Remark',
                name: 'remarks',
                type: 'text-input',
                text_type: 'string',
                multiline: true,
                isRequired: false,
                isValidationRequired: true,
                isOptional: true,
                skipValidationCheckWhileEmpty: true,
                errorMessage: ERROR_MESSAGES.MANDATORY_TEXT_FIELD,
                validationRules: {
                    regex_test: [
                        COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX,
                    ]
                }
            }
        },
        uiArrangements: uiArrangements,
        onSubmit: async (fieldLabel, value, higherLevelFieldLabel = null) => {
            console.log('value', value)
            handleFinalOnSubmit(fieldLabel, value, formControls, uiConfiguration, setFormControls, submitFormData, higherLevelFieldLabel)
        }
    }

    const rawFormControls = {
        purposeOfVisit: {
            value: [],
            options: '',
            error: null,
            dbValue: '',
            isDisabled: false,
            onSubmitHandler: (fieldLabel, value, _updatedFormControls) => restPurposeError(fieldLabel, value, _updatedFormControls)
        },
        reasonNotListed: {
            value: false,
            error: null,
            dbValue: '',
            isDisabled: false,
            onSubmitHandler: (fieldLabel, value, _updatedFormControls) => onReasonMissingChange(fieldLabel, value, _updatedFormControls)
        },
        myReason: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false,
            isVisible: false
        },
        remarks: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false
        }
    }

    const submitFormData = async (formData) => {
        return { return_code: 1 }
    }

    const [formControls, setFormControls] = useState({ ...rawFormControls })

    useFocusEffect(
        useCallback(() => {
            setUserInfo(customerDetails)
            setGeoLocation({})
            setSearchData([])
            setFormControls({ ...rawFormControls })
            fetchMasterData()
        }, [isFocused])
    )

    const fetchMasterData = async () => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            setLoading(true)
            const tempFormControls = { ...formControls }
            const masterDataParams = {
                queryId: "purposeOfVisitForCustomer",
                headerOptions: headerOptions
            }
            const response = await getMasterData(masterDataParams).unwrap()
            // console.log("useLazyGetMasterDataQuery response:-", response)
            if (response.purposeOfVisitForCustomer && response.purposeOfVisitForCustomer.length) {
                tempFormControls.purposeOfVisit.options = response.purposeOfVisitForCustomer
            }
            setFormControls(tempFormControls)
            setDocumentDetails([])
            setDocError(false)
            setLocationError(false)
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log("error while fetching master data:-", error)
            errorHandler(error)
        }
    }

    const searchCustomer = async (value) => {
        try {
            setSearchLoading(true)
            const headerOptions = await mandatoryHeadersOption()
            const customerPayload = {
                headerOptions: headerOptions,
                searchCustomer: value
            }
            const response = await getSearchResult(customerPayload).unwrap()
            //console.log("useLazySearchCustomerQuery response:-", response)
            if (response.status === 'Success') {
                setSearchData(response?.customers)
            } else {
                errorHandler(response)
            }
            setSearchLoading(false)
        } catch (error) {
            setSearchLoading(false)
            console.log('error while searching:-', error)
            errorHandler(error)
        }
    }

    const onReasonMissingChange = async (fieldLabel, fieldValue, _updatedFormControls) => {
        console.log('fieldValue ------------------->', fieldValue)
        const tempFormControls = { ..._updatedFormControls }
        tempFormControls[fieldLabel].value = fieldValue
        tempFormControls[fieldLabel].error = ''

        if (fieldValue) {
            tempFormControls.myReason.isVisible = true
            tempFormControls.purposeOfVisit.error = null
        } else {
            tempFormControls.myReason.isVisible = false
            tempFormControls.myReason.value = ''
        }

        console.log('tempFormControls.myReason.isVisible --------------------------->', tempFormControls.myReason.isVisible)

        setFormControls(tempFormControls)
    }

    const restPurposeError = async (fieldLabel, fieldValue, _updatedFormControls) => {
        const tempFormControls = { ..._updatedFormControls }
        tempFormControls[fieldLabel].error = null
        setFormControls(tempFormControls)
    }

    const onSubmitReport = async () => {
        try {
            const tempFormControls = { ...formControls }
            const headerOptions = await mandatoryHeadersOptionBasedOnRole()
            console.log('userInfo------------------------------>', userInfo)

            if (!userInfo) {
                setIsCustomerSelected(true)
                toastAndroid('Please select the Customer')
                return
            }

            const isValid = validateFormControl2(uiConfiguration, formControls, setFormControls)
            console.log('isValid', isValid)
            if (isValid === false) {
                return
            }



            const formData = getUpdatedValuesOnly(formControls, uiConfiguration)
            console.log('getUpdatedValuesOnly', formData)

            if (formData.purposeOfVisit.length === 0 && !formData.reasonNotListed) {
                tempFormControls.purposeOfVisit.error = "Purpose of Visit is Mandatory"
                setFormControls(tempFormControls)
                return
            }

            if (!Object.keys(geoLocation).length) {
                setLocationError(true)
                return
            }

            if (documentList.length === 0) {
                setDocError(true)
                return
            }

            isGeoValid = validateVisitGeoCoordinates(userInfo,marketPlaceSettings,geoLocation)

            if (isGeoValid === 0){
                return
            }

            setButtonLoading(true)

            const customerFormData = new FormData();
            const newdocumentList = documentList.map((fileItem) => {
                const documentName = fileItem.name;
                return {
                    uri: fileItem.uri,
                    type: fileItem.fileMimeType,
                    name: documentName,
                };
            });

            customerFormData.append("visitType", "Customer")
            customerFormData.append("id", userInfo.customerId)
            if (formData.purposeOfVisit.length) {
                formData.purposeOfVisit.forEach((item) => customerFormData.append("purposeOfVisit[]", item))
            }
            //customerFormData.append("location", geoLocation)


            if (Object.keys(geoLocation).length) {
                customerFormData.append(`location[latitude]`, geoLocation.latitude)
                customerFormData.append(`location[longitude]`, geoLocation.longitude)
            }


            if (formData.remarks) {
                customerFormData.append("remarks", formData.remarks)
            } else {
                customerFormData.append("remarks", "")
            }

            // customerFormData.append("remarks", formData.remarks)
            customerFormData.append("reasonNotListed", formData.reasonNotListed)
            if (formData.myReason) {
                customerFormData.append("myReason", formData.myReason)
            }

            for (var i = 0; i < newdocumentList.length; i++) {
                customerFormData.append("files", newdocumentList[i])
            }
            const payload = {
                body: customerFormData,
                headerOptions: {
                    ...headerOptions,
                    "Content-Type": `multipart/form-data`
                }
            };

            console.log("payload------------------------->", payload)
            const response = await createVisit(payload).unwrap()
            //console.log("useCreateVisitMutation response:-", response)
            setButtonLoading(false);
            if (response.status === 'Success') {
                navigation.navigate('SalesVisitReportSubmit', { reportData: { ...formData, ...userInfo } })
            } else {
                errorHandler(response)
            }
        } catch (error) {
            setButtonLoading(false)
            console.log('error creating the request', error)
            errorHandler(error)
        }
    }

    const setSearchResult = (result) => {
        const userInfo = {
            user: result.storeName,
            address: result.businessAddress
        }
        //setGeoLocation(result.location)
        setUserInfo({ ...result, ...userInfo })
        setIsCustomerSelected(false)
    }

    const shareDocumentDetails = (documentArray) => {
        console.log("Document Array:-", documentArray)
        setDocError(false)
        setDocumentDetails(documentArray)
    }

    return (

        <>
            <SalesVisitExistingCustomerScreenComponent
                ButtonText={ButtonText}
                geoLocationDetails={geoLocation}
                saveLocation={saveLocation}
                userInfo={userInfo}
                onSubmitReport={onSubmitReport}
                uiConfiguration={uiConfiguration}
                setFormControls={setFormControls}
                formControls={formControls}
                readOnly={readOnly}
                loading={loading}
                searchData={searchData}
                setSearchData={setSearchData}
                searchLoading={searchLoading}
                searchCustomer={searchCustomer}
                setSearchResult={setSearchResult}
                shareDocumentDetails={shareDocumentDetails}
                docError={docError}
                buttonLoading={buttonLoading}
                isCustomerSelected={isCustomerSelected}
                locationError={locationError}
            />
        </>

    )

}

export default SalesVisitExistingCustomerScreen