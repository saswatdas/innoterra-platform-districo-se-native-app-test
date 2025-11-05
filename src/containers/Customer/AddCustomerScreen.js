import React, { useState, useCallback } from "react"
import { useSelector } from 'react-redux'

import AddCustomerScreenComponent from "../../components/Customer/AddCustomerScreenComponent"
import {
  handleFinalOnSubmit,
  ERROR_MESSAGES,
  COMMON_REGEXES,
  collateDataFromServerI,
  getUpdatedValuesOnly,
  validateFormControl2,
} from "../../components/InnoterraFormComponents/InnoterraReactNativeFormHelper"
import {
  useNavigation,
  useFocusEffect,
  useIsFocused,
} from "@react-navigation/native"
import {
  useLazyGetMasterDataQuery,
  useLazyGetFilterdedMasterDataQuery,
} from "../../api/MasterServices"
import {
  useCreateCustomerMutation,
  useUploadCustomerDocumentsMutation,
  useLazyGetCustomerProfileQuery,
  useUpdateCustomerMutation
} from "../../api/CustomerServices"
import { mandatoryHeadersOption, getUserCenter, mandatoryHeadersOptionBasedOnRole } from "../../utils/mandatoryHeaders"
import { useLazyGetLeadDetailsQuery } from '../../api/LeadServices'
import { errorHandler } from "../../utils/errorHandling"
import { navigateToHome } from "../../utils/service"
import { toastAndroid } from "../../utils/general"



const AddCustomerScreen = (props) => {

  const customerDetails = props?.screenProps ? props.screenProps : props?.route?.params?.screenProps || null
  console.log("customerDetails:-", customerDetails)
  const { marketPlaceSettings } = useSelector(state => state.user)

  const [getMasterData] = useLazyGetMasterDataQuery()
  const [getCustometInfo] = useLazyGetCustomerProfileQuery()

  const [fetchMasterQuery] = useLazyGetFilterdedMasterDataQuery()
  const [createCustomer] = useCreateCustomerMutation()
  const [updateCustomer] = useUpdateCustomerMutation()
  const [uploadCustomerDocuments] = useUploadCustomerDocumentsMutation()
  const [getDetails] = useLazyGetLeadDetailsQuery()

  const [documentList, setDocumentDetails] = useState([])
  const [geoLocation, setGeoLocation] = useState({})
  const [loading, setLoading] = useState(false)
  const [docError, setDocError] = useState(false)
  const [docErrorMgs, setDocErrorMgs] = useState(null)
  const [updateFlag, setUpdateFlag] = useState(customerDetails?.customerId ? true : false)
  const [buttonLoading, setButtonLoading] = useState(false)
  const [locationError, setLocationError] = useState(false)
  const [alertMsg, setAlertMsg] = useState(false)
  const [customerId, setcustomerId] = useState(null)
  const [retryCount, setRetryCount] = useState(0)
  const [retryButtonLoading, setRetryButtonLoading] = useState(false)
  const [storeName, setStoreName] = useState(null)

  const navigation = useNavigation()
  const isFocused = useIsFocused()
  const readOnly = customerDetails?.customerId ? true : false

  const stateCityMapper = {
    state: "city",
    businessState: "businessCity",
  }

  const businessAddressArray = [
    "businessAddress",
    "businessLandMark",
    "businessState",
    "businessCity",
    "businessPinCode"
  ]

  const businessAddressMapper = {
    businessAddress: "address",
    businessLandMark: "landmark",
    businessState: "state",
    businessCity: "city",
    businessPinCode: "pincode"
  }

  const differentAddressRawData = {
    businessAddress: {
      value: "",
      isDisabled: false,
    },
    businessLandMark: {
      value: "",
      isDisabled: false,
    },
    businessState: {
      value: "",
      isDisabled: false,
    },
    businessCity: {
      value: "",
      isDisabled: true,
    },
    businessPinCode: {
      value: "",
      isDisabled: false,
    }
  }

  const sectionArrangement = [
    {
      sectionTitle: "Personal Details",
      uiArrangements: [
        "firstName",
        "lastName",
        "phoneNumber",
        "alternatePhoneNumber",
        "emailId",
      ],
    },
    {
      sectionTitle: "Customer Address",
      uiArrangements: [
        "address",
        "landmark",
        "country",
        "state",
        "city",
        "pincode",
      ],
    },
    {
      sectionTitle: "Business Details",
      uiArrangements: [
        "businessName",
        "storeNameSameAsBusinessName",
        "storeName",
        "businessEstablishmentYear",
        "businessType",
        //"storeClass",
        "businessNoSameAsPersonalNo",
        "businessPhoneNumber",
        "GSTIN",
        "weeklyOff",
      ],
    },
    {
      sectionTitle: "Business Address",
      uiArrangements: [
        "businessAddressSameAsCustomerAddress",
        "businessAddress",
        "businessLandMark",
        "businessCountry",
        "businessState",
        "businessCity",
        "businessPinCode",
        "centreId",
        "routeId",
      ], //, 'seId']
    },
  ]

  const rawFormData = {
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
      value: "",
      error: null,
      dbValue: "",
      isDisabled: false,
    },
    alternatePhoneNumber: {
      value: "",
      error: null,
      dbValue: "",
      isDisabled: false,
    },
    emailId: {
      value: "",
      error: null,
      dbValue: "",
      isDisabled: false,
    },
    address: {
      value: "",
      error: null,
      dbValue: "",
      isDisabled: false,
      onSubmitHandler: (fieldLabel, value, _updatedFormControls) => sameAddressChecker(_updatedFormControls)
    },
    landmark: {
      value: "",
      error: null,
      dbValue: "",
      isDisabled: false,
      onSubmitHandler: (fieldLabel, value, _updatedFormControls) => sameAddressChecker(_updatedFormControls)
    },
    country: {
      value: "India",
      error: null,
      dbValue: "",
      isDisabled: true,
      options: [{ label: "India", value: "India" }],
    },
    state: {
      value: "",
      error: null,
      dbValue: "",
      isDisabled: false,
      options: [],
      onSubmitHandler: (fieldLabel, value, _updatedFormControls) => onStateChange(fieldLabel, value, _updatedFormControls)
    },
    city: {
      value: "",
      error: null,
      dbValue: "",
      isDisabled: true,
      options: [],
      onSubmitHandler: (fieldLabel, value, _updatedFormControls) => sameAddressChecker(_updatedFormControls)
    },
    pincode: {
      value: "",
      error: null,
      dbValue: "",
      isDisabled: false,
      onSubmitHandler: (fieldLabel, value, _updatedFormControls) => sameAddressChecker(_updatedFormControls)
    },
    businessName: {
      value: "",
      error: null,
      dbValue: "",
      isDisabled: false,
    },
    storeNameSameAsBusinessName: {
      value: false,
      error: null,
      dbValue: "",
      isDisabled: false,
      onSubmitHandler: (fieldLabel, value, _updatedFormControls) => onBusinessNameCheckBoxChange(fieldLabel, value, _updatedFormControls),
    },
    storeName: {
      value: "",
      error: null,
      dbValue: "",
      isDisabled: false,
    },
    businessEstablishmentYear: {
      value: "",
      error: null,
      dbValue: "",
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
    //   value: "",
    //   error: null,
    //   dbValue: "",
    //   isDisabled: false,
    //   options: [],
    // },
    businessNoSameAsPersonalNo: {
      value: false,
      error: null,
      dbValue: "",
      isDisabled: false,
      onSubmitHandler: (fieldLabel, value, _updatedFormControls) => onbusinessNoSameAsPersonalNoBoxChange(fieldLabel, value, _updatedFormControls),
    },
    businessPhoneNumber: {
      value: "",
      error: null,
      dbValue: "",
      isDisabled: false,
    },
    GSTIN: {
      value: "",
      error: null,
      dbValue: "",
      isDisabled: false,
    },
    weeklyOff: {
      value: "",
      error: null,
      dbValue: "",
      isDisabled: false,
      options: [],
    },
    businessAddressSameAsCustomerAddress: {
      value: false,
      error: null,
      dbValue: "",
      isDisabled: false,
      onSubmitHandler: (fieldLabel, value, _updatedFormControls) => onbusinessAddressSameAsCustomerAddressNoBoxChange(fieldLabel, value, _updatedFormControls),
    },
    businessAddress: {
      value: "",
      error: null,
      dbValue: "",
      isDisabled: false,
      onSubmitHandler: (fieldLabel, value, _updatedFormControls) => sameAddressChecker(_updatedFormControls)
    },
    businessLandMark: {
      value: "",
      error: null,
      dbValue: "",
      isDisabled: false,
      onSubmitHandler: (fieldLabel, value, _updatedFormControls) => sameAddressChecker(_updatedFormControls)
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
      onSubmitHandler: (fieldLabel, value, _updatedFormControls) => sameAddressChecker(_updatedFormControls)
    },
    businessPinCode: {
      value: "",
      error: null,
      dbValue: "",
      isDisabled: false,
      onSubmitHandler: (fieldLabel, value, _updatedFormControls) => sameAddressChecker(_updatedFormControls)
    },
    centreId: {
      value: "",
      error: null,
      dbValue: "",
      isDisabled: false,
      options: [],
      onSubmitHandler: (fieldLabel, value, _updatedFormControls) => onCenterIdChange(fieldLabel, value, _updatedFormControls),
    },
    routeId: {
      value: "",
      error: null,
      dbValue: "",
      isDisabled: true,
      options: [],
    },
    // seId: {
    //     value: '',
    //     error: null,
    //     dbValue: '',
    //     isDisabled: false,
    //     options: []
    // }
  }





  const [formControls, setFormControls] = useState(rawFormData)


  const uiConfiguration = {
    // onsubmit functions should come ver here to be handled withing config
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
        label: "Customer Phone",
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
      alternatePhoneNumber: {
        label: "Alternate Phone",
        name: "alternatePhoneNumber",
        type: "text-input",
        keyboardType: "phone-pad",
        showTeleCode: true,
        isOptional: true,
        isValidationRequired: true,
        //skipValidationCheckWhileEmpty: true,
        errorMessage: ERROR_MESSAGES.VALID_MOBILE_NUMBER,
        validationRules: {
          regex_test: [COMMON_REGEXES.MOBILE_NUMBER_REGEX],
        },
      },
      emailId: {
        label: "E-Mail",
        name: "emailId",
        type: "text-input",
        text_type: "string",
        isOptional: true,
        isValidationRequired: true,
        skipValidationCheckWhileEmpty: true,
        errorMessage: ERROR_MESSAGES.VALID_EMAIL_ADDRESS,
        validationRules: {
          regex_test: [COMMON_REGEXES.EMAIL_REGEX],
        },
      },
      address: {
        label: "Address",
        name: "address",
        type: "text-input",
        text_type: "string",
        isRequired: true,
        isValidationRequired: true,
        ///skipValidationCheckWhileEmpty: true,
        errorMessage: ERROR_MESSAGES.VALID_ADDRESS,
        validationRules: {
          regex_test: [COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX],
        },
      },
      landmark: {
        label: "Landmark",
        name: "landmark",
        type: "text-input",
        text_type: "string",
        isOptional: true,
      },
      country: {
        label: "Country",
        name: "country",
        type: "single-select",
        isRequired: true,
        isValidationRequired: true,
        errorMessage: ERROR_MESSAGES.MANDATORY_TEXT_FIELD,
        validationRules: {
          regex_test: [COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX],
        },
      },
      state: {
        label: "State",
        name: "state",
        type: "single-select",
        isRequired: true,
        isValidationRequired: true,
        errorMessage: ERROR_MESSAGES.STATE_MANDATORY,
        validationRules: {
          regex_test: [COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX],
        },
      },
      city: {
        label: "City",
        name: "city",
        type: "single-select",
        isRequired: true,
        isValidationRequired: true,
        errorMessage: ERROR_MESSAGES.CITY_MANDATORY,
        validationRules: {
          regex_test: [COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX],
        },
      },
      pincode: {
        label: "Pincode",
        name: "pincode",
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
      },
      businessName: {
        label: "Business Name",
        name: "businessName",
        type: "text-input",
        text_type: "string",
        isRequired: true,
        isValidationRequired: true,
        errorMessage: ERROR_MESSAGES.MANDATORY_TEXT_FIELD,
        validationRules: {
          regex_test: [
            COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX,
          ],
        },
      },
      storeNameSameAsBusinessName: {
        label: "Same as Business Name",
        name: "storeNameSameAsBusinessName",
        type: "checkbox-input",
      },
      storeName: {
        label: "Store Name",
        name: "storeName",
        type: "text-input",
        text_type: "string",
        isRequired: true,
        isValidationRequired: true,
        errorMessage: ERROR_MESSAGES.MANDATORY_TEXT_FIELD,
        validationRules: {
          regex_test: [
            COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX
          ],
        },
      },
      businessEstablishmentYear: {
        label: "Establishment Year",
        name: "businessEstablishmentYear",
        type: "text-input",
        text_type: "string",
        isOptional: true,
        isValidationRequired: true,
        keyboardType: "numeric",
        skipValidationCheckWhileEmpty: true,
        errorMessage: ERROR_MESSAGES.VALID_YEAR,
        validationRules: {
          regex_test: [COMMON_REGEXES.YEAR_REGEX],
        },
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
      //   label: "Store Class",
      //   name: "storeClass",
      //   type: "single-select",
      //   isRequired: true,
      //   isValidationRequired: true,
      //   errorMessage: ERROR_MESSAGES.MANDATORY_TEXT_FIELD,
      //   validationRules: {
      //     regex_test: [COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX],
      //   },
      // },
      businessNoSameAsPersonalNo: {
        label: "Same as Personal Phone Number",
        name: "businessNoSameAsPersonalNo",
        type: "checkbox-input",
      },
      businessPhoneNumber: {
        label: "Business Phone Number",
        name: "businessPhoneNumber",
        showTeleCode: true,
        type: "text-input",
        keyboardType: "phone-pad",
        isRequired: true,
        isValidationRequired: true,
        errorMessage: ERROR_MESSAGES.VALID_MOBILE_NUMBER_MANDATORY,
        validationRules: {
          regex_test: [
            COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX,
            COMMON_REGEXES.MOBILE_NUMBER_REGEX,
          ],
        },
      },
      GSTIN: {
        label: "GSTIN",
        name: "GSTIN",
        type: "text-input",
        text_type: "string",
        //skipValidationCheckWhileEmpty: true,
        isOptional: true,
        isValidationRequired: true,
        errorMessage: ERROR_MESSAGES.VALID_GSTIN_NUMBER,
        validationRules: {
          regex_test: [COMMON_REGEXES.ALPHA_NUMERIC_REGEX],
        },
      },
      weeklyOff: {
        label: "weeklyOff",
        name: "weeklyOff",
        type: "single-select",
      },
      businessAddressSameAsCustomerAddress: {
        label: "Same as Customer Address",
        name: "businessAddressSameAsCustomerAddress",
        type: "checkbox-input",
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
      },
      centreId: {
        label: "Centre",
        name: "centreId",
        type: "single-select",
        isRequired: true,
        isValidationRequired: true,
        errorMessage: ERROR_MESSAGES.CENTRE_MANDATORY,
        validationRules: {
          regex_test: [COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX],
        },
      },
      routeId: {
        label: "Route",
        name: "routeId",
        type: "single-select",
        isRequired: true,
        isValidationRequired: true,
        errorMessage: ERROR_MESSAGES.ROUTE_MANDATORY,
        validationRules: {
          regex_test: [COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX],
        },
      },
    },
    sectionArrangements: sectionArrangement,
    onSubmit: async (fieldLabel, value, higherLevelFieldLabel = null) => {
      handleFinalOnSubmit(fieldLabel, value, formControls, uiConfiguration, setFormControls, submitFormData, higherLevelFieldLabel)
    },
  }

  const submitFormData = async (formData) => {
    return { return_code: 1 }
  }


  const [documentUIConfiguration, setDocumentUIConfiguration] = useState({
    // onsubmit functions should come ver here to be handled withing config
    uiControls: {
      type_of_document: {
        label: "Picture Title",
        name: "type_of_document",
        type: "single-select",
        isRequired: true,
        isValidationRequired: true,
        errorMessage: ERROR_MESSAGES.TYPE_OF_DOCUMENT,
        validationRules: {
          regex_test: [COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX],
        },
      },
    },
    uiArrangements: ["type_of_document"],
    onSubmit: async (fieldLabel, value, higherLevelFieldLabel = null) => {
      handleFinalOnSubmit(
        fieldLabel,
        value,
        documentFormControls,
        documentUIConfiguration,
        setDocumentFormControls,
        submitDocumentFormData,
        higherLevelFieldLabel
      )
    },
  })

  const submitDocumentFormData = async (formData) => {
    return { return_code: 1 }
  }

  const rawFormDataDoc = {
    type_of_document: {
      value: null,
      options: [],
      error: null,
      dbValue: "",
    },
  }

  const [documentFormControls, setDocumentFormControls] = useState(rawFormDataDoc)


  const fetchMasterDataAndRoute = async () => {
    try {
      await fetchMasterData()
      await fetchRouteBasedOnCenter()
    } catch (error) {

    }
  }

  useFocusEffect(
    useCallback(() => {
      setFormControls({ ...rawFormData })
      setGeoLocation({})
      setDocumentDetails([])
      if (customerDetails) {
        fetchMasterData()
        fetchProfileData()
      } else {
        setDocumentFormControls({ ...rawFormDataDoc })
        setDocError(false)
        setAlertMsg(false)
        setRetryButtonLoading(false)
        setStoreName(null)
        setRetryCount(0)
        fetchMasterDataAndRoute()
      }
    }, [isFocused])
  )

  const onBusinessNameCheckBoxChange = (fieldLabel, value, _updatedFormControls) => {
    const tempFormControls = { ..._updatedFormControls }

    tempFormControls[fieldLabel].value = value
    if (value) {
      tempFormControls.storeName.value = tempFormControls.businessName.value
      if (tempFormControls.storeName.error) {
        tempFormControls.storeName.error = ""
      }
    } else {
      tempFormControls.storeName.value = ""
    }
    console.log("tempFormControls", tempFormControls.storeName)

    setFormControls({ ...tempFormControls })
  }

  const onbusinessNoSameAsPersonalNoBoxChange = (
    fieldLabel,
    value,
    _updatedFormControls
  ) => {
    const tempFormControls = { ..._updatedFormControls }

    tempFormControls[fieldLabel].value = value
    if (value) {
      tempFormControls.businessPhoneNumber.value =
        tempFormControls.phoneNumber.value
      if (tempFormControls.businessPhoneNumber.error) {
        tempFormControls.businessPhoneNumber.error = ""
      }
    } else {
      tempFormControls.businessPhoneNumber.value = null
    }
    console.log("tempFormControls", tempFormControls.businessPhoneNumber)

    setFormControls({ ...tempFormControls })
  }

  const onSave = async () => {
    try {
      const headerOptions = await mandatoryHeadersOptionBasedOnRole()

      const isValid = validateFormControl2(uiConfiguration, formControls, setFormControls)
      console.log("isValid", isValid)

      const isValidDoc = validateFormControl2(documentUIConfiguration, documentFormControls, setDocumentFormControls)
      console.log("isValidDoc", isValidDoc)

      const hasLocation = geoLocation && Object.keys(geoLocation).length > 0 ? true : false

      if (!hasLocation) {
        setLocationError(true)
        return
      }

      if (isValid === false || isValidDoc === false || hasLocation === false) {
        return
      }

      if (documentList.length < 3) {
        setDocErrorMgs('Please upload documents of the all the document type')
        setDocError(true)
        return
      }

      const typeOfSelectedDocument = documentList.map((fileItem) => fileItem.type_of_document)

      if (!typeOfSelectedDocument.includes('store_front_image')) {
        setDocErrorMgs('Store Front Image document type is missing')
        setDocError(true)
        return
      }
      if (!typeOfSelectedDocument.includes('store_closeup_image')) {
        setDocErrorMgs('Store Closeup Image document type is missing')
        setDocError(true)
        return
      }
      if (!typeOfSelectedDocument.includes('store_operator_image')) {
        setDocErrorMgs('Store Operator Image document type is missing')
        setDocError(true)
        return
      }

      setButtonLoading(true)

      const formData = getUpdatedValuesOnly(formControls, uiConfiguration)

      if (formData.businessEstablishmentYear) {
        formData["businessEstablishmentYear"] = parseInt(formData.businessEstablishmentYear)
      }
      formData["location"] = {
        latitude: geoLocation.latitude,
        longitude: geoLocation.longitude,
        accuracy: geoLocation.accuracy,
      }

      if (formData.businessNoSameAsPersonalNo) {
        formData["businessNoSameAsPersonalNo"] = Boolean(formData.businessNoSameAsPersonalNo)
      }

      formData["storeClass"] = "Class A"

      const payload = {
        body: formData,
        headerOptions: headerOptions
      }

      console.log("customer payload:-", payload)
      const createCustomerResponse = await createCustomer(payload).unwrap()
      console.log("customer created successfully", createCustomerResponse)

      if (createCustomerResponse.status === "Success") {
        setcustomerId(createCustomerResponse.customerId)
        setStoreName(formData.storeName)
        const documentFormData = new FormData()
        //console.log("documentList:-", documentList)
        const newdocumentList = documentList.map((fileItem) => {
          const documentName = fileItem.type_of_document + "_div_" + fileItem.name
          return {
            uri: fileItem.uri,
            type: fileItem.fileMimeType,
            name: documentName,
            documentType: fileItem.type_of_document,
          }
        })
        documentFormData.append("customerId", createCustomerResponse.customerId)
        for (var i = 0; i < newdocumentList.length; i++) {
          documentFormData.append("files", newdocumentList[i])
        }
        const payload = {
          body: documentFormData,
          headerOptions: {
            ...headerOptions,
            "Content-Type": `multipart/form-data`
          }
        }
        const uploadCustomerDocumentsRes = await uploadCustomerDocuments(payload).unwrap()
        console.log("customer doc uploaded successfully:", uploadCustomerDocumentsRes)
        if (uploadCustomerDocumentsRes.status === "Success") {
          navigation.navigate("AddKycDetail", {
            storeName: formData.storeName,
            customerId: createCustomerResponse.customerId,
            isAddCustomer: true
          })
        } else {
          setAlertMsg(true)
        }
      } else {
        errorHandler(createCustomerResponse)
      }
      setButtonLoading(false)
    } catch (error) {
      setButtonLoading(false)
      errorHandler(error)
      console.log("error while creating a customer", JSON.stringify(error))
    }
  }

  const retryDocumentUpload = async () => {
    try {
      setRetryButtonLoading(true)
      const headerOptions = await mandatoryHeadersOptionBasedOnRole()
      const documentFormData = new FormData()
      console.log("documentList:-", documentList, customerId)
      const newdocumentList = documentList.map((fileItem) => {
        const documentName = fileItem.type_of_document + "_div_" + fileItem.name
        return {
          uri: fileItem.uri,
          type: fileItem.fileMimeType,
          name: documentName,
          documentType: fileItem.type_of_document,
        }
      })
      documentFormData.append("customerId", customerId)
      for (var i = 0; i < newdocumentList.length; i++) {
        documentFormData.append("files", newdocumentList[i])
      }
      const payload = {
        body: documentFormData,
        headerOptions: {
          ...headerOptions,
          "Content-Type": `multipart/form-data`
        }
      }
      const uploadCustomerDocumentsRes = await uploadCustomerDocuments(payload).unwrap()
      setRetryButtonLoading(false)
      if (uploadCustomerDocumentsRes.status === "Success") {
        setAlertMsg(false)
        navigation.navigate("AddKycDetail", {
          storeName: storeName,
          customerId: customerId,
          isAddCustomer: true
        })
      } else {
        const count = retryCount + 1
        setRetryCount(count)
      }
    } catch (error) {
      setRetryButtonLoading(false)
      errorHandler(error)
      console.log("error uploading doc", JSON.stringify(error))
    }
  }

  const saveLocation = (coords) => {
    try {
      console.log("lcod", coords)
      setGeoLocation(coords)
      setLocationError(false)
    } catch (error) {
      console.log("Error While Saving Location")
    }
  }

  const fetchMasterData = async () => {
    try {
      const headerOptions = await mandatoryHeadersOption()
      setLoading(true)
      const tempFormControls = rawFormData
      const masterDataParams = {
        queryId: "states,centres,weeklyOff,businessTypes,storeImages", //storeClass
        headerOptions: headerOptions
      }
      const response = await getMasterData(masterDataParams).unwrap()
      // console.log("useLazyGetMasterDataQuery response:-", response)

      // tempFormControls.country.options = masterData?.data?.countries || []
      // tempFormControls.businessCountry.options = masterData?.data?.countries || []
      tempFormControls.state.options = response?.states || []
      tempFormControls.businessState.options = response?.states || []
      tempFormControls.centreId.options = response?.centres || []
      tempFormControls.weeklyOff.options = response?.weeklyOff || []
      // tempFormControls.storeClass.options = response?.storeClass || []
      tempFormControls.businessType.options = response?.businessTypes || []
      console.log("tempFormControls:-", tempFormControls)

      setFormControls(tempFormControls)
      const tempFormControlsdoc = { ...rawFormDataDoc }
      tempFormControlsdoc.type_of_document.options =
        response?.storeImages || []
      setDocumentFormControls(tempFormControlsdoc)
      setLoading(false)
    } catch (error) {
      setLoading(false)
      console.log("error while fetching master data:-", error)
      errorHandler(error)
    }
  }

  const fetchRouteBasedOnCenter = async () => {
    try {
      const headerOptions = await mandatoryHeadersOption()
      const userCentre = await getUserCenter()
      setLoading(true)
      const tempFormControls = { ...rawFormData }
      let centers = tempFormControls.centreId.options
      let indexValue = centers.findIndex(elem => elem.value === userCentre)
      if (indexValue >= 0) {
        tempFormControls.centreId.value = userCentre
        tempFormControls.centreId.isDisabled = true
        onCenterIdChange("Centre", userCentre, tempFormControls)
      }
      setFormControls(tempFormControls)
      setLoading(false)
    } catch (error) {
      setLoading(false)
      console.log("error while fetching master data:-", error)
      errorHandler(error)
    }
  }

  const fetchProfileData = async () => {
    try {
      setLoading(true)
      const headerOptions = await mandatoryHeadersOption()
      if (customerDetails.customerId) {

        const payLoad = {
          customerId: customerDetails.customerId,
          headerOptions: headerOptions
        }
        const response = await getCustometInfo(payLoad).unwrap()
        //console.log("useLazyGetCustomerProfileQuery response:-", response)
        if (response.status === 'Success' && response.customerDetails) {
          const customerInfo = response.customerDetails
          console.log('customerInfo -------------------------------------->', JSON.stringify(customerInfo))
          setGeoLocation(customerInfo.location)
          let collatedFormControlsData = collateDataFromServerI(uiConfiguration, formControls, customerInfo, null)
          setFormControls(collatedFormControlsData)
        } else {
          errorHandler(response)
        }
      } else {
        const payload = {
          leadId: customerDetails.leadId,
          headerOptions: headerOptions
        }
        const response = await getDetails(payload).unwrap()
        //console.log("useLazyGetLeadDetailsQuery response:-", response)
        if (response.status === 'Success' && response.leadDetails) {
          const collatedFormControlsData = collateDataFromServerI(uiConfiguration, formControls, response.leadDetails, null, skip = true)
          console.log("fetchLeadDetails collatedFormControlsData:-", collatedFormControlsData)
          collatedFormControlsData.routeId.isDisabled = false
          setFormControls({ ...collatedFormControlsData })
          setGeoLocation(response.leadDetails.location)
        } else {
          errorHandler(response)
        }
      }

      setLoading(false)
    } catch (error) {
      setLoading(false)
      console.log("error while fetching profile data:-", error)
      errorHandler(error)
    }
  }

  const onStateChange = async (fieldLabel, value, _updatedFormControls) => {
    try {
      const headerOptions = await mandatoryHeadersOption()
      const tempFormControls = { ..._updatedFormControls }
      const payLoad = {
        queryId: "cities",
        filter: `[{"state":"${value}", "queryId": "cities"}]`,
        headerOptions: headerOptions
      }
      const onStateChangeResponse = await fetchMasterQuery(payLoad).unwrap()
      //console.log("Master city data response:-", onStateChangeResponse)
      if (onStateChangeResponse?.cities) {
        tempFormControls[stateCityMapper[fieldLabel]].isDisabled = false
        tempFormControls[stateCityMapper[fieldLabel]].options = onStateChangeResponse?.cities || []
        tempFormControls[stateCityMapper[fieldLabel]].value = ''

        if (tempFormControls.address.value === tempFormControls.businessAddress.value &&
          tempFormControls.landmark.value === tempFormControls.businessLandMark.value &&
          tempFormControls.state.value === tempFormControls.businessState.value &&
          tempFormControls.city.value === tempFormControls.businessCity.value &&
          tempFormControls.pincode.value === tempFormControls.businessPinCode.value) {
          tempFormControls.businessAddressSameAsCustomerAddress.value = true
          businessAddressArray.map((item) => {
            tempFormControls[item].isDisabled = true
          })
        } else {
          tempFormControls.businessAddressSameAsCustomerAddress.value = false
          businessAddressArray.map((item) => {
            tempFormControls[item].isDisabled = false
          })
          if (tempFormControls.businessCity.value === '') {
            tempFormControls.businessCity.isDisabled = false
          }
        }

        setFormControls(tempFormControls)
      }
    } catch (error) {
      console.log("error while fetching city data:-", error)
      errorHandler(error)
    }
  }

  const onCenterIdChange = async (fieldLabel, value, _updatedFormControls) => {
    try {
      const headerOptions = await mandatoryHeadersOption()
      const tempFormControls = { ..._updatedFormControls }

      const payLoad = {
        queryId: "routes",
        filter: `[{"centre":"${value}", "queryId": "routes"}]`,
        headerOptions: headerOptions
      }

      const onCenterIdChangeResponse = await fetchMasterQuery(payLoad).unwrap()
      //console.log("Master route data response:-", onCenterIdChangeResponse)
      if (onCenterIdChangeResponse?.routes) {
        tempFormControls.routeId.isDisabled = false
        tempFormControls.routeId.options = onCenterIdChangeResponse?.routes || []
        tempFormControls.routeId.value = ''
        setFormControls(tempFormControls)
      }
    } catch (error) {
      console.log("error while fetching city data:-", error)
      errorHandler(error)
    }
  }

  const shareDocumentDetails = (documentArray) => {
    console.log("Document Array:-", documentArray)
    setDocumentDetails(documentArray)
    setDocError(false)
    setDocErrorMgs(null)
  }


  const onUpdate = async () => {
    try {
      const headerOptions = await mandatoryHeadersOptionBasedOnRole()


      const isValidDoc = validateFormControl2(documentUIConfiguration, documentFormControls, setDocumentFormControls)
      console.log("isValidDoc", isValidDoc)

      const hasLocation = geoLocation && Object.keys(geoLocation).length > 0 && geoLocation?.latitude && geoLocation?.longitude ? true : false

      if (!hasLocation) {
        setLocationError(true)
        return
      }

      if (isValidDoc === false || hasLocation === false) {
        return
      }

      if (documentList.length < 3) {
        setDocErrorMgs('Please upload documents of the all the document type')
        setDocError(true)
        return
      }

      const typeOfSelectedDocument = documentList.map((fileItem) => fileItem.type_of_document)

      if (!typeOfSelectedDocument.includes('store_front_image')) {
        setDocErrorMgs('Store Front Image document type is missing')
        setDocError(true)
        return
      }
      if (!typeOfSelectedDocument.includes('store_closeup_image')) {
        setDocErrorMgs('Store Closeup Image document type is missing')
        setDocError(true)
        return
      }
      if (!typeOfSelectedDocument.includes('store_operator_image')) {
        setDocErrorMgs('Store Operator Image document type is missing')
        setDocError(true)
        return
      }

      setButtonLoading(true)


      const documentFormData = new FormData()
      const newdocumentList = documentList.map((fileItem) => {
        const documentName = fileItem.type_of_document + "_div_" + fileItem.name
        return {
          uri: fileItem.uri,
          type: fileItem.fileMimeType,
          name: documentName,
          documentType: fileItem.type_of_document,
        }
      })
      //documentFormData.append("customerId", customerDetails.customerId)
      for (var i = 0; i < newdocumentList.length; i++) {
        documentFormData.append("files", newdocumentList[i])
      }

      if (Object.keys(geoLocation).length) {
        documentFormData.append(`location[latitude]`, geoLocation.latitude)
        documentFormData.append(`location[longitude]`, geoLocation.longitude)
        documentFormData.append(`location[accuracy]`, geoLocation.accuracy)
      }

      // const formData = {
      //   location: {
      //     latitude: Number(geoLocation.latitude),
      //     longitude: Number(geoLocation.longitude),
      //     accuracy: Number(geoLocation.accuracy)
      //   }
      // }

      const payLoad = {
        body: documentFormData,
        headerOptions: {
          ...headerOptions,
          "Content-Type": `multipart/form-data`
        },
        customerId: customerDetails.customerId
      }

      console.log("onUpdate payload:-", payLoad)

      const createCustomerResponse = await updateCustomer(payLoad).unwrap()
      console.log("onUpdate customer details", createCustomerResponse)

      if (createCustomerResponse.status === "Success") {
        toastAndroid("Customer profile update request has been submitted for approval")
        navigateToHome()
      } else {
        errorHandler(createCustomerResponse)
      }
      setButtonLoading(false)
    } catch (error) {
      setButtonLoading(false)
      console.log("error while updating customer location", JSON.stringify(error))
      errorHandler(error)
    }
  }

  const AlertAction = () => {
    setAlertMsg(false)
    props.navigation.navigate('HomeContainer', { screen: 'Home' })
  }

  const onbusinessAddressSameAsCustomerAddressNoBoxChange = (fieldLabel, value, _updatedFormControls) => {
    const tempFormControls = { ..._updatedFormControls }

    tempFormControls[fieldLabel].value = value
    tempFormControls.businessCity.options = value ? tempFormControls.city.options : []

    businessAddressArray.map((item) => {
      tempFormControls[item].value = value ? tempFormControls[businessAddressMapper[item]].value : differentAddressRawData[item].value
      tempFormControls[item].isDisabled = value ? value : differentAddressRawData[item].isDisabled
      tempFormControls[item].error = false
    })
    setFormControls({ ...tempFormControls })
  }

  const sameAddressChecker = (_updatedFormControls) => {
    const tempFormControls = { ..._updatedFormControls }
    if (tempFormControls.address.value === tempFormControls.businessAddress.value &&
      tempFormControls.landmark.value === tempFormControls.businessLandMark.value &&
      tempFormControls.state.value === tempFormControls.businessState.value &&
      tempFormControls.city.value === tempFormControls.businessCity.value &&
      tempFormControls.pincode.value === tempFormControls.businessPinCode.value) {
      tempFormControls.businessAddressSameAsCustomerAddress.value = true
      businessAddressArray.map((item) => {
        tempFormControls[item].isDisabled = true
      })
    } else {
      tempFormControls.businessAddressSameAsCustomerAddress.value = false
      businessAddressArray.map((item) => {
        tempFormControls[item].isDisabled = false
      })
      if (tempFormControls.businessCity.value === '') {
        tempFormControls.businessCity.isDisabled = false
      }
    }
    setFormControls(tempFormControls)
  }

  return (
    <>
      {
        // masterDataResponse?.isSuccess &&
        <AddCustomerScreenComponent
          uiConfiguration={uiConfiguration}
          setFormControls={setFormControls}
          formControls={formControls}
          documentUIConfiguration={documentUIConfiguration}
          setDocumentFormControls={setDocumentFormControls}
          documentFormControls={documentFormControls}
          readOnly={readOnly}
          onSave={onSave}
          geoLocation={geoLocation}
          saveLocation={saveLocation}
          loading={loading}
          shareDocumentDetails={shareDocumentDetails}
          docError={docError}
          updateFlag={updateFlag}
          buttonLoading={buttonLoading}
          onUpdate={onUpdate}
          locationError={locationError}
          docErrorMgs={docErrorMgs}
          alertMsg={alertMsg}
          customerId={customerId}
          AlertAction={AlertAction}
          retryDocumentUpload={retryDocumentUpload}
          retryCount={retryCount}
          retryButtonLoading={retryButtonLoading}
          marketPlaceSettings={marketPlaceSettings}
          fieldForceApp={(Object.keys(marketPlaceSettings).length > 0 && marketPlaceSettings.fieldForceApp === 1) ? true : false}
        />
      }
    </>
  )
}

export default AddCustomerScreen
