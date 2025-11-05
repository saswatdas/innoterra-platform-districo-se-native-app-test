import React, { useState, useCallback } from 'react'
import { useFocusEffect, useIsFocused, useNavigation } from '@react-navigation/native'

import SalesVisitNewCustomerScreenComponent from '../../components/SalesVisit/SalesVisitNewCustomerScreenComponent';
import { handleFinalOnSubmit, ERROR_MESSAGES, COMMON_REGEXES, getUpdatedValuesOnly, validateFormControl2 } from '../../components/InnoterraFormComponents/InnoterraReactNativeFormHelper'
import { useLazyGetMasterDataQuery } from '../../api/MasterServices'
import { useLazySearchLeadQuery } from '../../api/LeadServices'
import { useCreateVisitMutation } from '../../api/VisitServices'
import { toastAndroid } from '../../utils/general'
import { mandatoryHeadersOption } from '../../utils/mandatoryHeaders'
import { errorHandler } from '../../utils/errorHandling'

const SalesVisitNewCustomerScreen = (props) => {

    const customerDetails = props?.screenProps || null

    const [getMasterData] = useLazyGetMasterDataQuery()
    const [getSearchResult] = useLazySearchLeadQuery()
    const [createVisit] = useCreateVisitMutation()

    const readOnly = false
    const navigation = useNavigation()
    const isFocused = useIsFocused()

    const ButtonText = 'Search for Lead'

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

    const sectionArrangement = [
        {
            uiArrangements: ['purposeOfVisit', 'reasonNotListed', 'myReason']
        },
        {
            sectionTitle: 'Lead Status',
            uiArrangements: ['leadStatus', 'remarks']
        }
    ]

    const uiConfiguration = { // onsubmit functions should come ver here to be handled withing config
        uiControls: {
            // customer_name: {
            //     label: 'Customer Name',
            //     name: 'customer_name',
            //     type: 'text-input',
            //     text_type: 'string',
            //     isRequired: true,
            //     isValidationRequired: true,
            //     errorMessage: ERROR_MESSAGES.VALID_NAME,
            //     validationRules: {
            //         regex_test: [
            //             COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX,
            //             COMMON_REGEXES.PERSON_NAME_REGEX
            //         ]
            //     }
            // },
            // contact_person_mobile: {
            //     label: 'Contact Person Mobile',
            //     name: 'contact_person_mobile',
            //     flag: true,
            //     type: 'text-input',
            //     keyboardType: 'phone-pad',
            //     isRequired: true,
            //     isValidationRequired: true,
            //     errorMessage: ERROR_MESSAGES.VALID_MOBILE_NUMBER_MANDATORY,
            //     validationRules: {
            //         regex_test: [
            //             COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX,
            //             COMMON_REGEXES.MOBILE_NUMBER_REGEX
            //         ]
            //     }
            // },
            // customer_address: {
            //     label: 'Customer Address',
            //     name: 'customer_address',
            //     type: 'text-input',
            //     text_type: 'string',
            //     isRequired: true,
            //     multiline: true,
            //     isValidationRequired: true,
            //     errorMessage: ERROR_MESSAGES.MANDATORY_TEXT_FIELD,
            //     validationRules: {
            //         regex_test: [
            //             COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX,
            //         ]
            //     }
            // },
            purposeOfVisit: {
                label: 'Choose purpose of visit',
                name: 'purposeOfVisit',
                type: 'multi-chip'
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
            leadStatus: {
                label: 'Lead Status',
                name: 'leadStatus',
                type: 'single-select',
                isRequired: true,
                isValidationRequired: true,
                errorMessage: ERROR_MESSAGES.SELECT_OPTION,
                validationRules: {
                    regex_test: [
                        COMMON_REGEXES.MANDATORY_DROP_DOWN_FIELD_REGEX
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
        sectionArrangements: sectionArrangement,
        onSubmit: async (fieldLabel, value, higherLevelFieldLabel = null) => {
            handleFinalOnSubmit(fieldLabel, value, formControls, uiConfiguration, setFormControls, submitFormData, higherLevelFieldLabel)
        }
    }

    const submitFormData = async (formData) => {
        return { return_code: 1 }
    }

    const rawFormControls = {
        // customer_name: {
        //     value: '',
        //     error: null,
        //     dbValue: '',
        //     isDisabled: false,
        // },
        // contact_person_mobile: {
        //     value: '',
        //     error: null,
        //     dbValue: '',
        //     isDisabled: false,
        // },
        // customer_address: {
        //     value: '',
        //     error: null,
        //     dbValue: '',
        //     isDisabled: false,
        // },
        purposeOfVisit: {
            value: [],
            options: [],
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
        leadStatus: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false,
            options: []
        },
        remarks: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false,
        }
    }

    const [formControls, setFormControls] = useState(rawFormControls)

    useFocusEffect(
        useCallback(() => {
            setUserInfo(customerDetails)
            setIsCustomerSelected(false)
            setSearchData([])
            setGeoLocation({})
            fetchMasterData()
        }, [isFocused])
    )

    const fetchMasterData = async () => {
        try {
            setLoading(true)
            const headerOptions = await mandatoryHeadersOption()
            const tempFormControls = rawFormControls
            const masterDataParams = {
                queryId: "purposeOfVisitForLead,leadStatus",
                headerOptions: headerOptions
            }
            const response = await getMasterData(masterDataParams).unwrap()
            // console.log("useLazyGetMasterDataQuery response:-", response)
            if (response.purposeOfVisitForLead && response.leadStatus) {
                tempFormControls.purposeOfVisit.options = response.purposeOfVisitForLead
                tempFormControls.leadStatus.options = response.leadStatus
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
            const headerOptions = await mandatoryHeadersOption()
            setSearchLoading(true)
            const payload = {
                searchLead: value,
                headerOptions: headerOptions
            }
            const response = await getSearchResult(payload).unwrap()
            //console.log("useLazySearchLeadQuery response:-", response)
            if (response.status === 'Success') {
                setSearchData(response?.leads)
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
            const headerOptions = await mandatoryHeadersOption()
            console.log('userInfo------------------------------>', userInfo)

            if (!userInfo) {
                setIsCustomerSelected(true)
                toastAndroid('Please select the Lead')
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

            setButtonLoading(true)

            const leadFormData = new FormData();
            const newdocumentList = documentList.map((fileItem) => {
                const documentName = fileItem.name;

                return {
                    uri: fileItem.uri,
                    type: fileItem.fileMimeType,
                    name: documentName,
                };
            });

            leadFormData.append("visitType", "Lead")
            leadFormData.append("id", userInfo.leadId)
            leadFormData.append("leadStatus", formData.leadStatus)
            if (formData.purposeOfVisit.length) {
                formData.purposeOfVisit.forEach((item) => leadFormData.append("purposeOfVisit[]", item))
            }
            if (Object.keys(geoLocation).length) {
                leadFormData.append(`location[latitude]`, geoLocation.latitude)
                leadFormData.append(`location[longitude]`, geoLocation.longitude)
            }

            leadFormData.append("remarks", formData.remarks)
            leadFormData.append("reasonNotListed", formData.reasonNotListed)
            if (formData.myReason) {
                leadFormData.append("myReason", formData.myReason)
            }

            for (var i = 0; i < newdocumentList.length; i++) {
                leadFormData.append("files", newdocumentList[i])
            }
            const payload = {
                body: leadFormData,
                headerOptions: {
                        ...headerOptions,
                        "Content-Type": `multipart/form-data`,
                },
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
        setUserInfo({...result})
        setIsCustomerSelected(false)
    }

    const shareDocumentDetails = (documentArray) => {
        console.log("Document Array:-", documentArray)
        setDocError(false)
        setDocumentDetails(documentArray)
    }

    return (

        <>
            <SalesVisitNewCustomerScreenComponent
                geoLocationDetails={geoLocation}
                saveLocation={saveLocation}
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
                ButtonText={ButtonText}
                userInfo={userInfo}
                buttonLoading={buttonLoading}
                isCustomerSelected={isCustomerSelected}
                locationError={locationError} />
        </>

    )

}

export default SalesVisitNewCustomerScreen