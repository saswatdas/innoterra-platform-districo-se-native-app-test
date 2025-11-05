import React, { useState, useCallback } from 'react'

import AddCustomerScreenComponent from '../../components/Profile/AddCustomerScreenComponent'
import { handleFinalOnSubmit, ERROR_MESSAGES, COMMON_REGEXES, getUpdatedValuesOnly, validateFormControl2, collateDataFromServerI } from '../../components/InnoterraFormComponents/InnoterraReactNativeFormHelper'
import { useNavigation, useFocusEffect, useIsFocused } from "@react-navigation/native"
import { useLazyGetCustomerProfileQuery } from '../../api/CustomerServices'

const CustomerScreen = (props) => {

    const {
        screenProps
    } = props

    const [getCustometInfo] = useLazyGetCustomerProfileQuery()
    const [loading, setLoading] = useState(false)
    const [geoLocation, setGeoLocation] = useState(null)
    const navigation = useNavigation()
    const readOnly = false
    const isFocused = useIsFocused()

    const rawFormData = {
        firstName: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false
        },
        lastName: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false
        },
        mobile: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false
        },
        alternativeMobile: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false
        },
        emailId: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false
        },
        address: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false
        },
        landmark: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false
        },
        country: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false,
            options: [{ value: 'India', label: 'India' }]
        },
        state: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false,
            options: [{ value: 'Karnataka', label: 'Karnataka' }, { value: 'Kerala', label: 'Kerala' }]
        },
        city: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false,
            options: [{ value: 'Bangalore', label: 'Bangalore' }, { value: 'Mysore', label: 'Mysore' }]
        },
        pincode: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false,
            options: [{ value: '560029', label: '560029' }, { value: '560076', label: '560076' }]
        },
        businessName: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false
        },
        businessNameCheck: {
            value: false,
            error: null,
            dbValue: '',
            isDisabled: false,
            onSubmitHandler: (fieldLabel, value, _updatedFormControls) => onBusinessNameCheckBoxChange(fieldLabel, value, _updatedFormControls)
        },
        storeName: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false
        },
        businessEstablishmentYear: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false
        },
        businessType: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false,
            options: [{ value: 'Candi', label: 'Candi' }, { value: 'May', label: 'May' }]
        },
        // storeClass: {
        //     value: '',
        //     error: null,
        //     dbValue: '',
        //     isDisabled: false,
        //     options: [{ value: 'Class A', label: 'Class A' }, { value: 'Class B', label: 'Class B' }]
        // },
        businessPhoneCheck: {
            value: false,
            error: null,
            dbValue: '',
            isDisabled: false,
            onSubmitHandler: (fieldLabel, value, _updatedFormControls) => onBusinessPhoneCheckBoxChange(fieldLabel, value, _updatedFormControls)
        },
        businessMobile: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false
        },
        GSTIN: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false
        },
        weeklyOff: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false,
            options: [{ value: 'rayzor pay', label: '560029' }, { value: 'opp', label: '560076' }]
        },
        businessAddress: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false
        },
        businessLandMark: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false
        },
        businessCountry: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false,
            options: [{ value: 'India', label: 'India' }]
        },
        businessState: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false,
            options: [{ value: 'Karnataka', label: 'Karnataka' }, { value: 'Kerala', label: 'Kerala' }]
        },
        businessCity: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false,
            options: [{ value: 'Bangalore', label: 'Bangalore' }, { value: 'Mysore', label: 'Mysore' }]
        },
        businessPinCode: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false,
            options: [{ value: '560029', label: '560029' }, { value: '560076', label: '560076' }]
        },
        centreId: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false,
            options: [{ value: 'Candi', label: 'Candi' }, { value: 'May', label: 'May' }],

        },
        routeId: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false,
            options: [{ value: 'Candi', label: 'Candi' }, { value: 'May', label: 'May' }]
        },
        seId: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false,
            options: [{ value: 'Candi', label: 'Candi' }, { value: 'May', label: 'May' }]
        }
    }

    useFocusEffect(
        useCallback(() => {
            setFormControls({...rawFormData})
            fetchProfileData()
        }, [isFocused])
    )

    const sectionArrangement = [
        {
            sectionTitle: 'Personal Details',
            uiArrangements: ['firstName', 'lastName', 'mobile', 'alternativeMobile', 'emailId']
        },
        {
            sectionTitle: 'Customer Address',
            uiArrangements: ['address', 'landmark', 'country', 'state', 'city', 'pincode']
        },
        {
            sectionTitle: 'Business Details',
            uiArrangements: ['businessName', 'businessNameCheck', 'storeName', 'businessEstablishmentYear', 'businessType', 'businessPhoneCheck', 'businessMobile', 'GSTIN', 'weeklyOff']
        },
        {
            sectionTitle: 'Business Address',
            uiArrangements: ['businessAddress', 'businessLandMark', 'businessCountry', 'businessState', 'businessCity', 'businessPinCode', 'centreId', 'routeId', 'seId']
        }
    ]

    const [uiConfiguration, setUIConfiguration] = useState({ // onsubmit functions should come ver here to be handled withing config
        uiControls: {
            firstName: {
                label: 'First Name',
                name: 'firstName',
                type: 'text-input',
                text_type: 'string',
                //isRequired: true,
                isValidationRequired: true,
                errorMessage: ERROR_MESSAGES.VALID_NAME,
                validationRules: {
                    regex_test: [
                        COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX,
                        COMMON_REGEXES.PERSON_NAME_REGEX
                    ]
                }
            },
            lastName: {
                label: 'Last Name',
                name: 'lastName',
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
            mobile: {
                label: 'Customer Phone',
                name: 'mobile',
                showTeleCode: true,
                type: 'text-input',
                keyboardType: 'phone-pad',
                isRequired: true,
                isValidationRequired: true,
                errorMessage: ERROR_MESSAGES.VALID_MOBILE_NUMBER_MANDATORY,
                validationRules: {
                    regex_test: [
                        COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX,
                        COMMON_REGEXES.MOBILE_NUMBER_REGEX
                    ]
                }
            },
            alternativeMobile: {
                label: 'Alternate Phone',
                name: 'alternativeMobile',
                type: 'text-input',
                keyboardType: 'phone-pad',
                showTeleCode: true,
                isOptional: true
            },
            emailId: {
                label: 'E-Mail',
                name: 'emailId',
                type: 'text-input',
                text_type: 'string',
                isOptional: true
            },
            address: {
                label: 'Address',
                name: 'address',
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
            landmark: {
                label: 'Landmark',
                name: 'landmark',
                type: 'text-input',
                text_type: 'string',
                isOptional: true
            },
            country: {
                label: 'country',
                name: 'permanentCountry',
                type: 'single-select',
                isRequired: true,
                isValidationRequired: true,
                errorMessage: ERROR_MESSAGES.MANDATORY_TEXT_FIELD,
                validationRules: {
                    regex_test: [
                        COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX
                    ]
                }
            },
            state: {
                label: 'State',
                name: 'state',
                type: 'single-select',
                isRequired: true,
                isValidationRequired: true,
                errorMessage: ERROR_MESSAGES.MANDATORY_TEXT_FIELD,
                validationRules: {
                    regex_test: [
                        COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX
                    ]
                }
            },
            city: {
                label: 'City',
                name: 'city',
                type: 'single-select',
                isRequired: true,
                isValidationRequired: true,
                errorMessage: ERROR_MESSAGES.MANDATORY_TEXT_FIELD,
                validationRules: {
                    regex_test: [
                        COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX
                    ]
                }
            },
            pincode: {
                label: 'Pincode',
                name: 'pincode',
                type: 'single-select',
                isRequired: true,
                isValidationRequired: true,
                errorMessage: ERROR_MESSAGES.MANDATORY_TEXT_FIELD,
                validationRules: {
                    regex_test: [
                        COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX
                    ]
                }
            },
            businessName: {
                label: 'Business Name',
                name: 'businessName',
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
            businessNameCheck: {
                label: 'Same as Store Name',
                name: 'businessNameCheck',
                type: 'checkbox-input'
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
            businessEstablishmentYear: {
                label: 'Establishment Year',
                name: 'businessEstablishmentYear',
                type: 'text-input',
                text_type: 'string',
                isOptional: true
            },
            businessType: {
                label: 'Business Type',
                name: 'businessType',
                type: 'single-select',
                isRequired: true,
                isValidationRequired: true,
                errorMessage: ERROR_MESSAGES.MANDATORY_TEXT_FIELD,
                validationRules: {
                    regex_test: [
                        COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX
                    ]
                }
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

            businessPhoneCheck: {
                label: 'Same as Personal Phone Name',
                name: 'businessPhoneCheck',
                type: 'checkbox-input'
            },
            businessMobile: {
                label: 'Business Phone Mobile',
                name: 'businessMobile',
                showTeleCode: true,
                type: 'text-input',
                keyboardType: 'phone-pad',
                isRequired: true,
                isValidationRequired: true,
                errorMessage: ERROR_MESSAGES.VALID_MOBILE_NUMBER_MANDATORY,
                validationRules: {
                    regex_test: [
                        COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX,
                        COMMON_REGEXES.MOBILE_NUMBER_REGEX
                    ]
                }
            },
            GSTIN: {
                label: 'GSTIN',
                name: 'GSTIN',
                type: 'text-input',
                text_type: 'string',
                isOptional: true

            },
            weeklyOff: {
                label: 'weeklyOff',
                name: 'weeklyOff',
                type: 'single-select',
                isRequired: true,
                isValidationRequired: true,
                errorMessage: ERROR_MESSAGES.MANDATORY_TEXT_FIELD,
                validationRules: {
                    regex_test: [
                        COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX
                    ]
                }
            },
            businessAddress: {
                label: 'Address',
                name: 'businessAddress',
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
            businessLandMark: {
                label: 'Landmark',
                name: 'businessLandMark',
                type: 'text-input',
                text_type: 'string',
                isOptional: true
            },
            businessCountry: {
                label: 'Country',
                name: 'businessCountry',
                type: 'single-select',
                isRequired: true,
                isValidationRequired: true,
                errorMessage: ERROR_MESSAGES.MANDATORY_TEXT_FIELD,
                validationRules: {
                    regex_test: [
                        COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX
                    ]
                }
            },
            businessState: {
                label: 'State',
                name: 'businessState',
                type: 'single-select',
                isRequired: true,
                isValidationRequired: true,
                errorMessage: ERROR_MESSAGES.MANDATORY_TEXT_FIELD,
                validationRules: {
                    regex_test: [
                        COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX
                    ]
                }
            },
            businessCity: {
                label: 'City',
                name: 'businessCity',
                type: 'single-select',
                isRequired: true,
                isValidationRequired: true,
                errorMessage: ERROR_MESSAGES.MANDATORY_TEXT_FIELD,
                validationRules: {
                    regex_test: [
                        COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX
                    ]
                }
            },
            businessPinCode: {
                label: 'Pincode',
                name: 'businessPinCode',
                type: 'single-select',
                isRequired: true,
                isValidationRequired: true,
                errorMessage: ERROR_MESSAGES.MANDATORY_TEXT_FIELD,
                validationRules: {
                    regex_test: [
                        COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX
                    ]
                }
            },
            centreId: {
                label: 'Centre Name',
                name: 'centreId',
                type: 'single-select',
                isRequired: true,
                isValidationRequired: true,
                errorMessage: ERROR_MESSAGES.MANDATORY_TEXT_FIELD,
                validationRules: {
                    regex_test: [
                        COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX
                    ]
                }
            },
            routeId: {
                label: 'Route',
                name: 'routeId',
                type: 'single-select',
                isRequired: true,
                isValidationRequired: true,
                errorMessage: ERROR_MESSAGES.MANDATORY_TEXT_FIELD,
                validationRules: {
                    regex_test: [
                        COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX
                    ]
                }
            },
            seId: {
                label: 'Sales Executive',
                name: 'seId',
                type: 'single-select',
                isRequired: true,
                isValidationRequired: true,
                errorMessage: ERROR_MESSAGES.MANDATORY_TEXT_FIELD,
                validationRules: {
                    regex_test: [
                        COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX
                    ]
                }
            },
        },
        sectionArrangements: sectionArrangement,
        onSubmit: async (fieldLabel, value, higherLevelFieldLabel = null) => {
            handleFinalOnSubmit(fieldLabel, value, formControls, uiConfiguration, setFormControls, submitFormData, higherLevelFieldLabel)
        }
    })

    const submitFormData = async (formData) => {
        return { return_code: 1 }
    }

    const [formControls, setFormControls] = useState(rawFormData)

    const fetchProfileData = async () => {
        try {
            setLoading(true)
            const response = await getCustometInfo(screenProps).unwrap()
            const customerInfo = response.customerDetails
            let collatedFormControlsData = collateDataFromServerI(uiConfiguration, formControls, customerInfo, null)
            setFormControls(collatedFormControlsData)
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log('error while fetching profile data:-', error)
        }
    }

    const onBusinessNameCheckBoxChange = (fieldLabel, value, _updatedFormControls) => {
        const tempFormControls = { ..._updatedFormControls }

        tempFormControls[fieldLabel].value = value
        if (value) {
            tempFormControls.storeName.value = tempFormControls.businessName.value
        } else {
            tempFormControls.storeName.value = ''
        }
        console.log('tempFormControls', tempFormControls.storeName)

        setFormControls({ ...tempFormControls })
    }

    const onBusinessPhoneCheckBoxChange = (fieldLabel, value, _updatedFormControls) => {
        const tempFormControls = { ..._updatedFormControls }

        tempFormControls[fieldLabel].value = value
        if (value) {
            tempFormControls.businessMobile.value = tempFormControls.mobile.value
        } else {
            tempFormControls.businessMobile.value = null
        }
        console.log('tempFormControls', tempFormControls.businessMobile)

        setFormControls({ ...tempFormControls })
    }

    const onSave = async () => {
        try {
            const isValid = validateFormControl2(uiConfiguration, formControls, setFormControls)
            console.log('isValid', isValid)
            if (isValid === false) {
                return
            }

            const formData = getUpdatedValuesOnly(formControls, uiConfiguration)
            console.log('getUpdatedValuesOnly', formData)
            //setIsAdding(true)
            const data = {
                farmerName: formData.farmer_name,
                farmerPhone: formData.farmer_phone,
                villageSid: formData.village,
                classification_data: {
                    farmer_source: formData.farmer_source
                }
            }
            navigation.navigate('AddKycDetail')

        } catch (error) {
            //setIsAdding(false)
            console.log('error creating the farmer', error)
        }
    }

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
            <AddCustomerScreenComponent
                uiConfiguration={uiConfiguration}
                setFormControls={setFormControls}
                formControls={formControls}
                readOnly={readOnly}
                onSave={onSave}
                geoLocation={geoLocation}
                saveLocation={saveLocation}
            />

        </>

    )

}


export default CustomerScreen
