import React, { useState, useCallback, useEffect } from 'react'
import { useNavigation, useFocusEffect, useIsFocused, useRoute } from "@react-navigation/native"
import SalesVisitNewLeadScreenComponent from '../../components/SalesVisit/SalesVisitNewLeadScreenComponent'
import { handleFinalOnSubmit, ERROR_MESSAGES, COMMON_REGEXES, getUpdatedValuesOnly, validateFormControl2, collateDataFromServerI } from '../../components/InnoterraFormComponents/InnoterraReactNativeFormHelper'
import { useLazyGetMasterDataQuery, useLazyGetFilterdedMasterDataQuery } from '../../api/MasterServices'
import { useCreateLeadMutation, useLazyGetLeadDetailsQuery, useLazyGetSpecificLeadVisitHistoryQuery } from '../../api/LeadServices'
import { useSelector } from "react-redux"
import { mandatoryHeadersOption, mandatoryHeadersOptionBasedOnRole } from '../../utils/mandatoryHeaders'
import { errorHandler } from '../../utils/errorHandling'

const SalesVisitNewLeadScreen = (props) => {

    const navigation = useNavigation()
    const isFocused = useIsFocused()
    const route = useRoute()
    const leadId = route.params?.leadId || null
    const readOnly = route.params?.readOnly ? route.params.readOnly : false

    const { fromDate, toDate } = useSelector(state => state.dateFilter)




    const [getVisitList] = useLazyGetSpecificLeadVisitHistoryQuery()
    const [getMasterData] = useLazyGetMasterDataQuery()
    const [fetchMasterQuery] = useLazyGetFilterdedMasterDataQuery()
    const [createLead] = useCreateLeadMutation()
    const [getDetails] = useLazyGetLeadDetailsQuery()


    const [tabValue, setTabValue] = useState('Profile')
    const [visitList, setVisitList] = useState([])
    const [loading, setLoading] = useState(false)
    const [documentList, setDocumentDetails] = useState([])
    const [docError, setDocError] = useState(false)
    const [geoLocation, setGeoLocation] = useState({})
    const [buttonLoading, setButtonLoading] = useState(false)
    const [currentPage, setCurrentPage] = useState(1)
    const [moreLoading, setMoreLoading] = useState(false)
    const [listEnd, setListEnd] = useState(false)
    const [locationError, setLocationError] = useState(false)

    const sectionArrangement = [
        {
            sectionTitle: 'Lead Details',
            uiArrangements: ['firstName', 'lastName', 'phoneNumber']
        },
        {
            sectionTitle: 'Store Details',
            uiArrangements: ['storeName', 'businessType']//, 'storeClass']
        },
        {
            sectionTitle: 'Lead Source',
            uiArrangements: ['leadSource']
        },
        {
            sectionTitle: 'Lead Status',
            uiArrangements: ['leadStatus', 'remarks']
        },
        {
            sectionTitle: 'Business Address',
            uiArrangements: ['businessAddress', 'businessLandMark', 'businessCountry', 'businessState', 'businessCity', 'businessPinCode']
        }
    ]

    const uiConfiguration = { // onsubmit functions should come ver here to be handled withing config
        uiControls: {
            firstName: {
                label: "First Name",
                name: "firstName",
                type: "text-input",
                text_type: "string",
                isRequired: true,
                isValidationRequired: true,
                //skipValidationCheckWhileEmpty: true,
                errorMessage: ERROR_MESSAGES.VALID_NAME,
                validationRules: {
                    regex_test: [
                        COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX,
                        COMMON_REGEXES.PERSON_NAME_REGEX,
                    ],
                },
            },
            lastName: {
                label: "Last Name",
                name: "lastName",
                type: "text-input",
                text_type: "string",
                isRequired: true,
                isValidationRequired: true,
                // isOptional: true,
                // skipValidationCheckWhileEmpty: true,
                errorMessage: ERROR_MESSAGES.VALID_NAME,
                validationRules: {
                    regex_test: [
                        COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX,
                        COMMON_REGEXES.PERSON_NAME_REGEX,
                    ],
                },
            },
            phoneNumber: {
                label: "Phone Number",
                name: "phoneNumber",
                showTeleCode: true,
                type: "text-input",
                keyboardType: "phone-pad",
                isRequired: true,
                isValidationRequired: true,
                //skipValidationCheckWhileEmpty: true,
                errorMessage: ERROR_MESSAGES.VALID_MOBILE_NUMBER_MANDATORY,
                validationRules: {
                    regex_test: [
                        COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX,
                        COMMON_REGEXES.MOBILE_NUMBER_REGEX,
                    ],
                },
            },
            storeName: {
                label: 'Store Name',
                name: 'storeName',
                type: 'text-input',
                text_type: 'string',
                isRequired: true,
                isValidationRequired: true,
                errorMessage: ERROR_MESSAGES.VALID_NAME,
                validationRules: {
                    regex_test: [
                        COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX,
                        COMMON_REGEXES.PERSON_NAME_REGEX
                    ]
                }
            },
            businessType: {
                label: "Business Type",
                name: "businessType",
                type: "single-select",
                isRequired: true,
                isValidationRequired: true,
                errorMessage: ERROR_MESSAGES.MANDATORY_TEXT_FIELD,
                validationRules: {
                    regex_test: [COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX],
                },
            },
            // storeClass: {
            //     label: 'Store Class',
            //     name: 'storeClass',
            //     type: 'single-select',
            //     isRequired: true,
            //     isValidationRequired: true,
            //     errorMessage: ERROR_MESSAGES.MANDATORY_TEXT_FIELD,
            //     validationRules: {
            //         regex_test: [
            //             COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX
            //         ]
            //     }
            // },
            leadSource: {
                label: 'Lead Source',
                name: 'leadSource',
                type: 'text-input',
                text_type: 'string',
                isRequired: true,
                isValidationRequired: true,
                errorMessage: ERROR_MESSAGES.VALID_NAME,
                validationRules: {
                    regex_test: [
                        COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX,
                        COMMON_REGEXES.PERSON_NAME_REGEX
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
            },
            businessAddress: {
                label: "Address",
                name: "businessAddress",
                type: "text-input",
                text_type: "string",
                isRequired: true,
                isValidationRequired: true,
                errorMessage: ERROR_MESSAGES.VALID_ADDRESS,
                validationRules: {
                    regex_test: [COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX],
                },
            },
            businessLandMark: {
                label: "Landmark",
                name: "businessLandMark",
                type: "text-input",
                text_type: "string",
                isOptional: true,
            },
            businessCountry: {
                label: "Country",
                name: "businessCountry",
                type: "single-select",
                isRequired: true,
                isValidationRequired: true,
                errorMessage: ERROR_MESSAGES.MANDATORY_TEXT_FIELD,
                validationRules: {
                    regex_test: [COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX],
                },
            },
            businessState: {
                label: "State",
                name: "businessState",
                type: "single-select",
                isRequired: true,
                isValidationRequired: true,
                errorMessage: ERROR_MESSAGES.STATE_MANDATORY,
                validationRules: {
                    regex_test: [COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX],
                },
            },
            businessCity: {
                label: "City",
                name: "businessCity",
                type: "single-select",
                isRequired: true,
                isValidationRequired: true,
                errorMessage: ERROR_MESSAGES.CITY_MANDATORY,
                validationRules: {
                    regex_test: [COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX],
                },
            },
            businessPinCode: {
                label: "Pincode",
                name: "businessPinCode",
                type: "text-input",
                text_type: "string",
                keyboardType: "numeric",
                isRequired: true,
                isValidationRequired: true,
                errorMessage: ERROR_MESSAGES.VALID_PINCODE,
                validationRules: {
                    regex_test: [
                        COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX,
                        COMMON_REGEXES.PIN_CODE_REGEX,
                    ],
                },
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
        firstName: {
            value: "",
            error: null,
            dbValue: "",
            isDisabled: false,
        },
        lastName: {
            value: "",
            error: null,
            dbValue: "",
            isDisabled: false,
        },
        phoneNumber: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false,
        },
        storeName: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false,
        },
        businessType: {
            value: "",
            error: null,
            dbValue: "",
            isDisabled: false,
            options: [],
        },
        // storeClass: {
        //     value: '',
        //     error: null,
        //     dbValue: '',
        //     isDisabled: false,
        //     options: []
        // },
        leadSource: {
            value: 'Sales Team',
            error: null,
            dbValue: '',
            isDisabled: true,
        },
        leadStatus: {
            value: 'Open',
            error: null,
            dbValue: '',
            isDisabled: true,
            options: []
        },
        remarks: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false,
        },
        businessAddress: {
            value: "",
            error: null,
            dbValue: "",
            isDisabled: false,
        },
        businessLandMark: {
            value: "",
            error: null,
            dbValue: "",
            isDisabled: false,
        },
        businessCountry: {
            value: "India",
            error: null,
            dbValue: "",
            isDisabled: true,
            options: [{ label: "India", value: "India" }],
        },
        businessState: {
            value: "",
            error: null,
            dbValue: "",
            isDisabled: false,
            options: [],
            onSubmitHandler: (fieldLabel, value, _updatedFormControls) => onStateChange(fieldLabel, value, _updatedFormControls),
        },
        businessCity: {
            value: "",
            error: null,
            dbValue: "",
            isDisabled: true,
            options: [],
        },
        businessPinCode: {
            value: "",
            error: null,
            dbValue: "",
            isDisabled: false,
        }
    }

    const [formControls, setFormControls] = useState({ ...rawFormControls })


    useFocusEffect(
        useCallback(() => {
            setTabValue('Profile')
            setFormControls({ ...rawFormControls })
            setGeoLocation({})
            setDocumentDetails({})
            setCurrentPage(1)
            setMoreLoading(false)
            setListEnd(false)
            setDocError(false)
            if (leadId) {
                fetchLeadDetails()
            } else {
                fetchMasterData()
            }
        }, [isFocused])
    )


    useEffect(() => {
        if (leadId && tabValue === 'Profile') {
            fetchLeadDetails()
        } else if (leadId && tabValue === 'Visits') {
            fetchVisitListData()
        } else {
            setFormControls({ ...rawFormControls })
            fetchMasterData()
        }
    }, [tabValue])

    useEffect(() => {
        if (leadId && tabValue === 'Visits') {
            fetchVisitListData()
        }
    }, [toDate, fromDate])



    const saveLocation = (coords) => {
        try {
            console.log("lcod", coords)
            setGeoLocation(coords)
            setLocationError(false)
        } catch (error) {
            console.log("Error While Saving Location")
        }
    }

    const switchTab = (value) => {
        setTabValue(value)
    }

    const fetchMasterData = async () => {
        try {
            setLoading(true)
            const headerOptions = await mandatoryHeadersOption()
            const tempFormControls = { ...rawFormControls }
            const masterDataParams = {
                queryId: "states,businessTypes,leadStatus",
                headerOptions: headerOptions
            }
            const response = await getMasterData(masterDataParams).unwrap()
            // console.log("useLazyGetMasterDataQuery response:-", response)

            tempFormControls.businessState.options = response?.states || []
            //tempFormControls.storeClass.options = response?.storeClass || []
            tempFormControls.businessType.options = response?.businessTypes || []
            tempFormControls.leadStatus.options = response?.leadStatus || []
            console.log("tempFormControls:-", tempFormControls)
            setFormControls({ ...tempFormControls })
            setDocumentDetails([])
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log("error while fetching master data:-", error)
            errorHandler(error)
        }
    }

    const fetchLeadDetails = async () => {
        try {
            setLoading(true)
            const headerOptions = await mandatoryHeadersOption()
            const payload = {
                leadId: leadId,
                headerOptions: headerOptions
            }
            const response = await getDetails(payload).unwrap()
            //console.log("useLazyGetLeadDetailsQuery response:-", response)
            if (response.status === 'Success' && response.leadDetails) {
                let collatedFormControlsData = collateDataFromServerI(uiConfiguration, formControls, response.leadDetails, null)
                console.log("fetchLeadDetails collatedFormControlsData:-", collatedFormControlsData)
                setFormControls(collatedFormControlsData)
                setGeoLocation(response.leadDetails.location)
                setDocumentDetails([])
            } else {
                errorHandler(response)
            }
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log("error while fetching lead data:-", error)
            errorHandler(error)
        }
    }

    const fetchVisitListData = async () => {
        try {
            setLoading(true)
            const headerOptions = await mandatoryHeadersOption()
            const reqbody = {
                leadId,
                fromDate,
                toDate,
                pageNo: 1,
                pageSize: 10
            }
            const payload = {
                body: reqbody,
                headerOptions: headerOptions
            }
            console.log('getVisitList payload', payload)
            const response = await getVisitList(payload).unwrap()
            console.log('getVisitList res', response)
            setVisitList(response.visitData || [])
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log('error while VisitHistory:-', error)
            errorHandler(error)
        }
    }

    const fetchMoreHistory = async () => {
        try {
            if (moreLoading) return
            if (!listEnd && visitList && visitList.length) {
                const headerOptions = await mandatoryHeadersOption()
                const nextPage = currentPage + 1
                const reqbody = {
                    leadId,
                    fromDate,
                    toDate,
                    pageNo: nextPage,
                    pageSize: 10
                }
                const payload = {
                    body: reqbody,
                    headerOptions: headerOptions
                }
                console.log('route is reqbody', reqbody, listEnd)
                setMoreLoading(true)
                const response = await getVisitList(payload).unwrap()
                console.log('getVisitHistory res', response)
                setVisitList(prevData => [...prevData, ...response.visitData])
                if (response.visitData && response.visitData.length) {
                    setCurrentPage(nextPage)
                } else {
                    setListEnd(true)
                }
                setMoreLoading(false)
            }
        } catch (error) {
            console.log('fetchMoreHistory', error)
            errorHandler(error)
        }
    }



    const onSubmitReport = async () => {
        try {
            const headerOptions = await mandatoryHeadersOptionBasedOnRole()
            const isValid = validateFormControl2(uiConfiguration, formControls, setFormControls)
            console.log('isValid', isValid)
            if (isValid === false) {
                return
            }

            const hasLocation = geoLocation && Object.keys(geoLocation).length > 0 ? true : false

            if (!hasLocation) {
                setLocationError(true)
                return
            }

            if (documentList.length === 0) {
                setDocError(true)
                return
            }

            setButtonLoading(true)

            const formData = getUpdatedValuesOnly(formControls, uiConfiguration)
            console.log('getUpdatedValuesOnly', formData)
            const leadFormData = new FormData();
            const newdocumentList = documentList.map((fileItem) => {
                const documentName = fileItem.name;

                return {
                    uri: fileItem.uri,
                    type: fileItem.fileMimeType,
                    name: documentName,
                };
            });

            leadFormData.append("firstName", formData.firstName)
            leadFormData.append("phoneNumber", formData.phoneNumber)
            leadFormData.append("storeName", formData.storeName)
            leadFormData.append("businessType", formData.businessType)
            leadFormData.append("storeClass", "Class A")
            leadFormData.append("leadSource", formData.leadSource)
            leadFormData.append("leadStatus", formData.leadStatus)
            leadFormData.append("businessAddress", formData.businessAddress)
            leadFormData.append("businessCountry", formData.businessCountry)
            leadFormData.append("businessState", formData.businessState)
            leadFormData.append("businessCity", formData.businessCity)
            leadFormData.append("businessPinCode", formData.businessPinCode)
            if (formData.lastName) {
                leadFormData.append("lastName", formData.lastName)
            }
            if (formData.remarks) {
                leadFormData.append("remarks", formData.remarks)
            }
            if (formData.businessLandMark) {
                leadFormData.append("businessLandMark", formData.businessLandMark)
            }

            if (Object.keys(geoLocation).length) {
                leadFormData.append(`location[latitude]`, geoLocation.latitude)
                leadFormData.append(`location[longitude]`, geoLocation.longitude)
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

            const response = await createLead(payload).unwrap()
            //console.log("createLead response:-", response)
            setButtonLoading(false)

            if (response.status === 'Success') {
                navigation.navigate('CreateLeadSuccessful')
            } else {
                errorHandler(response)
            }
        } catch (error) {
            setButtonLoading(false)
            console.log('error creating the request', error)
            errorHandler(error)
        }
    }

    const onStateChange = async (fieldLabel, value, _updatedFormControls) => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            const tempFormControls = { ..._updatedFormControls }
            const params = {
                queryId: "cities",
                filter: `[{"state":"${value}", "queryId": "cities"}]`,
                headerOptions: headerOptions
            }
            const onStateChangeResponse = await fetchMasterQuery(params).unwrap()
            //console.log("Master city data response:-", onStateChangeResponse)
            if (onStateChangeResponse?.cities) {
                tempFormControls.businessCity.isDisabled = false
                tempFormControls.businessCity.options = onStateChangeResponse?.cities || []
                tempFormControls.businessCity.value = ''
                setFormControls(tempFormControls)
            }
        } catch (error) {
            console.log("error while fetching city data:-", error)
            errorHandler(error)
        }
    }

    const shareDocumentDetails = (documentArray) => {
        console.log("Document Array:-", documentArray)
        setDocError(false)
        setDocumentDetails(documentArray)
    }

    return (

        <>
            <SalesVisitNewLeadScreenComponent
                geoLocationDetails={geoLocation}
                saveLocation={saveLocation}
                onSubmitReport={onSubmitReport}
                leadId={leadId}
                tabValue={tabValue}
                visitList={visitList}
                switchTab={switchTab}
                uiConfiguration={uiConfiguration}
                setFormControls={setFormControls}
                formControls={formControls}
                readOnly={readOnly}
                loading={loading}
                documentList={documentList}
                docError={docError}
                buttonLoading={buttonLoading}
                shareDocumentDetails={shareDocumentDetails}
                fetchMoreHistory={fetchMoreHistory}
                moreLoading={moreLoading}
                locationError={locationError}
            />
        </>

    )

}

export default SalesVisitNewLeadScreen