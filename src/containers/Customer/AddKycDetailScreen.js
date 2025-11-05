import React, { useState, useCallback } from "react"
import {
  useFocusEffect,
  useNavigation,
  useIsFocused,
} from "@react-navigation/native"
import {
  handleFinalOnSubmit,
  ERROR_MESSAGES,
  COMMON_REGEXES,
  getUpdatedValuesOnly,
  validateFormControl2,
} from "../../components/InnoterraFormComponents/InnoterraReactNativeFormHelper"

import AddKycDetailScreenComponent from "../../components/Customer/AddKycDetailsScreenComponent"
import { useUploadCustomerKycDocumentsMutation } from "../../api/CustomerServices"
import { useLazyGetMasterDataQuery } from "../../api/MasterServices"
import { mandatoryHeadersOption, mandatoryHeadersOptionBasedOnRole } from "../../utils/mandatoryHeaders"
import { errorHandler } from "../../utils/errorHandling"

const AddKycDetailScreen = (props) => {
  const { customer } = props;

  const isFocused = useIsFocused();
  const [getMasterData] = useLazyGetMasterDataQuery()

  const storeName = props.route.params.storeName;
  const customerId = props.route.params.customerId;
  const isAddCustomer = props.route.params?.isAddCustomer || false

  const [personalKyc, setPersonalKyc] = useState(false)
  const [documentType, setDocumentType] = useState("Personal");
  const [identityDocumentDetails, setIdentityDocumentDetails] = useState([]);
  const [addressDocumentDetails, setAddressDocumentDetails] = useState([]);
  const [bussinessDocumentDetails, setBussinessDocumentDetails] = useState([]);
  const [loading, setLoading] = useState(false);

  const navigation = useNavigation();
  const [uploadCustomerKycDocuments] = useUploadCustomerKycDocumentsMutation();
  const [docError, setDocError] = useState(false);
  const [addDocError, setAddDocError] = useState(false);
  const [businessDocError, setBusinessDocError] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);

  const documentUIConfiguration = {
    // onsubmit functions should come ver here to be handled withing config
    uiControls: {
      type_of_document: {
        label: "Select Picture Title",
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
      );
    },
  };

  const addressDocumentUIConfiguration = {
    // onsubmit functions should come ver here to be handled withing config
    uiControls: {
      type_of_document: {
        label: "Select Picture Title",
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
        addressDocumentFormControls,
        addressDocumentUIConfiguration,
        setAddressDocumentFormControls,
        submitDocumentFormData,
        higherLevelFieldLabel
      );
    },
  };

  const businessDocumentUIConfiguration = {
    // onsubmit functions should come ver here to be handled withing config
    uiControls: {
      type_of_document: {
        label: "Select Picture Title",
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
        businessDocumentFormControls,
        businessDocumentUIConfiguration,
        setBusinessDocumentFormControls,
        submitDocumentFormData,
        higherLevelFieldLabel
      );
    },
  };

  const submitDocumentFormData = async (formData) => {
    return { return_code: 1 };
  };

  const rawFormDataDoc = {
    type_of_document: {
      value: null,
      options: [],
      error: null,
      dbValue: "",
    },
  };

  const rawAddressFormDataDoc = {
    type_of_document: {
      value: null,
      options: [],
      error: null,
      dbValue: "",
    },
  };

  const rawBusinessFormDataDoc = {
    type_of_document: {
      value: null,
      options: [],
      error: null,
      dbValue: "",
    },
  };

  const [documentFormControls, setDocumentFormControls] = useState(rawFormDataDoc)
  const [addressDocumentFormControls, setAddressDocumentFormControls] = useState(rawAddressFormDataDoc)
  const [businessDocumentFormControls, setBusinessDocumentFormControls] = useState(rawBusinessFormDataDoc)

  useFocusEffect(
    useCallback(() => {
      setDocumentType("Personal");
      setPersonalKyc(false)
      setIdentityDocumentDetails([]);
      setAddressDocumentDetails([]);
      setBussinessDocumentDetails([]);
      setDocError(false);
      setAddDocError(false);
      setBusinessDocError(false);
      fetchMasterData();
    }, [isFocused])
  );

  const fetchMasterData = async () => {
    try {
      const headerOptions = await mandatoryHeadersOption()
      setLoading(true);
      const tempFormControlsdoc = rawFormDataDoc;
      const tempAddressDocumentFormControls = rawAddressFormDataDoc
      const tempBusinessDocumentFormControls = rawBusinessFormDataDoc
      const masterDataParams = {
        queryId: "personalDocumentTypes,documentProofForAddress,businessDocumentTypes",
        headerOptions: headerOptions
      }
      const response = await getMasterData(masterDataParams).unwrap()
      //console.log("useLazyGetMasterDataQuery response:-", response)

      tempFormControlsdoc.type_of_document.options = response?.personalDocumentTypes || []
      tempAddressDocumentFormControls.type_of_document.options = response?.documentProofForAddress || []
      tempBusinessDocumentFormControls.type_of_document.options = response?.businessDocumentTypes || []

      setDocumentFormControls(tempFormControlsdoc)
      setAddressDocumentFormControls(tempAddressDocumentFormControls)
      setBusinessDocumentFormControls(tempBusinessDocumentFormControls)
      setLoading(false)
    } catch (error) {
      setLoading(false)
      console.log("error while fetching master data:-", error)
      errorHandler(error)
    }
  };

  const OnSave = async () => {
    try {

      const headerOptions = await mandatoryHeadersOptionBasedOnRole()

      if (documentType === "Personal") {
        const isValidIdentityDoc = validateFormControl2(
          documentUIConfiguration,
          documentFormControls,
          setDocumentFormControls
        );
        const isValidAddressDoc = validateFormControl2(
          addressDocumentUIConfiguration,
          addressDocumentFormControls,
          setAddressDocumentFormControls
        );
        console.log("isValidIdentityDoc", isValidIdentityDoc);
        console.log("isValidAddressDoc", isValidAddressDoc);

        if (isValidIdentityDoc === false || isValidAddressDoc === false) {
          return;
        }
        console.log("Doc", identityDocumentDetails, addressDocumentDetails);

        if (identityDocumentDetails.length === 0) {
          setDocError(true);
          return;
        }

        if (addressDocumentDetails.length === 0) {
          setAddDocError(true);
          return;
        }

        setButtonLoading(true);
        const documentFormData = new FormData();
        const newIdentityDocumentDetails = identityDocumentDetails.map(
          (fileItem) => {
            const documentName = "customer_identity_proof" + "_div_" + fileItem.type_of_document + "_div_" + fileItem.name;
            return {
              uri: fileItem.uri,
              type: fileItem.fileMimeType,
              name: documentName,
            };
          }
        );

        const newAddressDocumentDetails = addressDocumentDetails.map(
          (fileItem) => {
            const documentName = "customer_address_proof" + "_div_" + fileItem.type_of_document + "_div_" + fileItem.name;
            return {
              uri: fileItem.uri,
              type: fileItem.fileMimeType,
              name: documentName,
            };
          }
        );
        const newdocumentList = newIdentityDocumentDetails.concat(newAddressDocumentDetails);

        documentFormData.append("customerId", customerId);
        for (var i = 0; i < newdocumentList.length; i++) {
          documentFormData.append("files", newdocumentList[i]);
        }
        const payload = {
          body: documentFormData,
          headerOptions: {
            //headers: {
              ...headerOptions,
              "Content-Type": `multipart/form-data`,
           // },
          },
        };
        console.log("payload:-", payload)
        const uploadCustomerDocumentsRes = await uploadCustomerKycDocuments(payload).unwrap()

        setButtonLoading(false);
        if (uploadCustomerDocumentsRes.status === "Success") {
          setPersonalKyc(true)
          setDocumentType("Business");
        } else {
          errorHandler(uploadCustomerDocumentsRes)
        }
      } else {
        const isValidDoc = validateFormControl2(
          businessDocumentUIConfiguration,
          businessDocumentFormControls,
          setBusinessDocumentFormControls
        );
        console.log("isValidDoc", isValidDoc);

        if (isValidDoc === false) {
          return;
        }

        if (bussinessDocumentDetails.length === 0) {
          setBusinessDocError(true);
          return;
        }
        setButtonLoading(true);
        const documentFormData = new FormData();
        documentFormData.append("customerId", customerId);

        const newdocumentList = bussinessDocumentDetails.map((fileItem) => {
          const documentName = "customer_business_document" + "_div_" + fileItem.type_of_document + "_div_" + fileItem.name;
          return {
            uri: fileItem.uri,
            type: fileItem.fileMimeType,
            name: documentName,
          };
        });

        for (var i = 0; i < newdocumentList.length; i++) {
          documentFormData.append("files", newdocumentList[i]);
        }

        const payload = {
          body: documentFormData,
          headerOptions: {
            //headers: {
              ...headerOptions,
              "Content-Type": `multipart/form-data`,
            //},
          },
        };

        const uploadCustomerDocumentsRes = await uploadCustomerKycDocuments(payload).unwrap()
        console.log("uploadCustomerDocumentsRes", uploadCustomerDocumentsRes)
        setButtonLoading(false);
        if (uploadCustomerDocumentsRes.status === "Success") {
          props.navigation.navigate("AddCustomerSuccess", {
            storeName: storeName,
            personalKyc: personalKyc,
            bussinessKyc: true,
            isAddCustomer: isAddCustomer
          })
        } else {
          errorHandler(uploadCustomerDocumentsRes)
        }
      }
    } catch (error) {
      setButtonLoading(false)
      console.log("errror", error)
      errorHandler(error)
    }
  };

  const onSkip = () => {
    if (documentType === 'Personal') {
      setDocumentType("Business")
    } else if (personalKyc) {
      props.navigation.navigate("AddCustomerSuccess", {
        storeName: storeName,
        personalKyc: personalKyc,
        bussinessKyc: false,
        isAddCustomer: isAddCustomer
      })
    } else if (isAddCustomer && !personalKyc) {
      props.navigation.navigate("AddCustomerSuccess", {
        storeName: storeName,
        personalKyc: false,
        bussinessKyc: false,
        isAddCustomer: isAddCustomer
      })
    } else {
      props.navigation.navigate('HomeContainer', { screen: 'Home' })
    }
  };

  const setIdentityProof = (documentArray) => {
    console.log("setIdentityProof:-", documentArray);
    setIdentityDocumentDetails(documentArray);
    setDocError(false);
  };

  const setAddressProof = (documentArray) => {
    console.log("setAddressProof:-", documentArray);
    setAddressDocumentDetails(documentArray);
    setAddDocError(false);
  };

  const setBussinessProof = (documentArray) => {
    console.log("setBussinessProof:-", documentArray);
    setBussinessDocumentDetails(documentArray);
    setBusinessDocError(false);
  };

  return (
    <>
      <AddKycDetailScreenComponent
        documentType={documentType}
        setIdentityProof={setIdentityProof}
        setAddressProof={setAddressProof}
        setBussinessProof={setBussinessProof}
        OnSave={OnSave}
        onSkip={onSkip}
        setDocumentType={setDocumentType}
        documentUIConfiguration={documentUIConfiguration}
        setDocumentFormControls={setDocumentFormControls}
        documentFormControls={documentFormControls}
        addressDocumentUIConfiguration={addressDocumentUIConfiguration}
        setAddressDocumentFormControls={setAddressDocumentFormControls}
        addressDocumentFormControls={addressDocumentFormControls}
        businessDocumentUIConfiguration={businessDocumentUIConfiguration}
        setBusinessDocumentFormControls={setBusinessDocumentFormControls}
        businessDocumentFormControls={businessDocumentFormControls}
        docError={docError}
        addDocError={addDocError}
        businessDocError={businessDocError}
        buttonLoading={buttonLoading}
        loading={loading}
        isAddCustomer={isAddCustomer}
      />
    </>
  );
};

export default AddKycDetailScreen;
