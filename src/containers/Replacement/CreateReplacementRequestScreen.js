import React, { useState, useCallback } from 'react'
import { useFocusEffect, useIsFocused } from "@react-navigation/native"

import CreateReplacementRequestScreenComponent from '../../components/Replacement/CreateReplacementrequestScreenComponent'
import { handleFinalOnSubmit, ERROR_MESSAGES, COMMON_REGEXES, getUpdatedValuesOnly, validateFormControl2 } from '../../components/InnoterraFormComponents/InnoterraReactNativeFormHelper'
import { useCreateReturnRequestMutation } from '../../api/OrderServices'
import { useLazyGetMasterDataQuery } from '../../api/MasterServices'
import { mandatoryHeadersOption } from '../../utils/mandatoryHeaders'
import { errorHandler } from '../../utils/errorHandling'

const CreateReplacementRequestScreen = (props) => {

    const orderDetails = props.route.params.orderDetails
    const productDetails = props.route.params.selectedProduct
    // const typeOfRequest = props.route.params.typeOfRequest

    const isFocused = useIsFocused()
    const [createReturnRequest] = useCreateReturnRequestMutation()
    const [getMasterData] = useLazyGetMasterDataQuery()

    const [documentList, setDocumentDetails] = useState([])
    const [docError, setDocError] = useState(false);
    const [quantity, setQuantity] = useState('')
    const [error, setError] = useState(false)
    const [buttonLoading, setButtonLoading] = useState(false);
    const [loading, setLoading] = useState(false)
    const readOnly = false

    useFocusEffect(
        useCallback(() => {
            fetchMasterData()
        }, [isFocused])
    )

    const sectionArrangement = [
        {
            uiArrangements: ['reason', 'remark']
        }
    ]

    const uiConfiguration = { // onsubmit functions should come ver here to be handled withing config
        uiControls: {
            reason: {
                label: 'Reason',
                name: 'reason',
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
            remark: {
                label: 'Remark',
                name: 'remark',
                type: 'text-input',
                text_type: 'string',
                isRequired: true,
                multiline: true,
                isValidationRequired: true,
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

    const rawFormData = {
        reason: {
            value: '',
            error: null,
            dbValue: '',
            options: [],
            isDisabled: false,
        },
        remark: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false,
        }
    }

    const [formControls, setFormControls] = useState(rawFormData)

    const fetchMasterData = async () => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            setLoading(true)
            const tempFromData = rawFormData
            const masterDataParams = {
                queryId: "returnReplacementReasons",
                headerOptions: headerOptions
            }
            const response = await getMasterData(masterDataParams).unwrap()
            // console.log("useLazyGetMasterDataQuery response:-", response)
            if (response.returnReplacementReasons) {
                tempFromData.reason.options = response.returnReplacementReasons
            }
            setFormControls(tempFromData)
            setDocumentDetails([])
            setDocError(false)
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log("Error occured while fetching")
            errorHandler(error)
        }
    }

    const submitFormData = async (formData) => {
        return { return_code: 1 }
    }

    const shareDocumentDetails = (documentArray) => {
        console.log("Document Array:-", documentArray);
        setDocumentDetails(documentArray);
        setDocError(false);
    };


    const AddToRequest = async () => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            setButtonLoading(true);
            const isValid = validateFormControl2(uiConfiguration, formControls, setFormControls)
            console.log('isValid', isValid)
            if (isValid === false) {
                setButtonLoading(false);
                return
            }
            if (documentList.length === 0) {
                setDocError(true);
                setButtonLoading(false);
                return;
            }
            // if (typeOfRequest === 'Replacement' && quantity === '') {
            //     setError(true)
            //     return
            // }

            const formData = getUpdatedValuesOnly(formControls, uiConfiguration)
            console.log('getUpdatedValuesOnly', formData)

            const returnFormData = new FormData();
            console.log("documentList:-", documentList)
            const newdocumentList = documentList.map((fileItem) => {
                const documentName = fileItem.name;
                return {
                    uri: fileItem.uri,
                    type: fileItem.fileMimeType,
                    name: documentName,
                    // documentType: fileItem.type_of_document,
                };
            });

            returnFormData.append("orderId", orderDetails.orderId);
            returnFormData.append("cartId", productDetails.cartId);
            returnFormData.append("reasonForReturn", formData.reason);
            returnFormData.append("remarks", formData.remark);

            for (var i = 0; i < newdocumentList.length; i++) {
                returnFormData.append("files", newdocumentList[i]);
            }
            const payload = {
                body: returnFormData,
                headerOptions: {
                    ...headerOptions,
                    "Content-Type": `multipart/form-data`,
                },
            };

            console.log("payload:-", payload)
            const response = await createReturnRequest(payload).unwrap()
            console.log("resopnse:-", response)
            setButtonLoading(false);
            if (response.status === 'Success') {
                props.navigation.navigate('RequestReplacementSuccessFull', {
                    orderData: orderDetails,
                    productDetails: productDetails,
                    documentList: documentList,
                    // typeOfRequest: typeOfRequest,
                })
            } else {
                errorHandler(response)
            }

            // if (typeOfRequest === 'Replacement') {
            //     requestData.quantity= quantity
            // }
        } catch (error) {
            setButtonLoading(false);
            console.log('error creating the request', error)
            errorHandler(error)
        }
    }

    return (
        <>
            <CreateReplacementRequestScreenComponent
                orderDetails={orderDetails}
                // typeOfRequest={typeOfRequest}
                productDetails={productDetails}
                error={error}
                shareDocumentDetails={shareDocumentDetails}
                AddToRequest={AddToRequest}
                uiConfiguration={uiConfiguration}
                setFormControls={setFormControls}
                formControls={formControls}
                readOnly={readOnly}
                quantity={quantity}
                setQuantity={setQuantity}
                docError={docError}
                buttonLoading={buttonLoading}
                loading={loading}
            />
        </>
    )

}


export default CreateReplacementRequestScreen
