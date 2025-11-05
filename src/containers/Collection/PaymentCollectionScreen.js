import React, { useState, useCallback, useEffect } from 'react'
import { useFocusEffect, useIsFocused } from '@react-navigation/native'
import PaymentCollectionScreenComponent from '../../components/Collection/PaymentCollectionScreenComponent'
import { handleFinalOnSubmit, ERROR_MESSAGES, COMMON_REGEXES, getUpdatedValuesOnly, validateFormControl2 } from '../../components/InnoterraFormComponents/InnoterraReactNativeFormHelper'
import { useCollectOutstandingAmountMutation, useLazyGetOutstandingDetailsQuery } from '../../api/payments'
import { useLazyGetMasterDataQuery } from '../../api/MasterServices'
import { mandatoryHeadersOption } from '../../utils/mandatoryHeaders'
import { errorHandler } from '../../utils/errorHandling'

const PaymentCollectionScreen = (props) => {


    const isFocused = useIsFocused()

    const amount = props.route.params.amount
    const readOnly = false

    const [outStandingOrderDetails, setOutStandingOrderDetails] = useState()
    const [selectedCustomer, setSelectedCustomer] = useState(props.route.params?.customer || null)
    const [loading, setLoading] = useState(false)
    const [documentList, setDocumentDetails] = useState([])
    const [docError, setDocError] = useState(false)
    const [buttonLoading, setButtonLoading] = useState(false)

    const [getOutstandingDetails] = useLazyGetOutstandingDetailsQuery()
    const [collectOutstanding] = useCollectOutstandingAmountMutation()
    const [getMasterData] = useLazyGetMasterDataQuery()

    const rawFormData = {
        collectedAmount: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false,
        },
        paymentMode: {
            value: '',
            error: null,
            options: [],
            dbValue: '',
            isDisabled: false
        },
        remarks: {
            value: '',
            error: null,
            dbValue: '',
            isDisabled: false,
        }
    }

    const sectionArrangement = [
        {
            sectionTitle: 'Enter Amount Customer Wants to Pay',
            uiArrangements: ['collectedAmount']
        },
        {
            sectionTitle: 'Payment Mode',
            uiArrangements: ['paymentMode']
        },
        {
            sectionTitle: 'Remark',
            uiArrangements: ['remarks']
        }
    ]

    const uiConfiguration = { // onsubmit functions should come ver here to be handled withing config
        uiControls: {
            collectedAmount: {
                label: 'Amount',
                name: 'collectedAmount',
                type: 'text-input-float',
                text_type: 'string',
                isRequired: true,
                isValidationRequired: true,
                errorMessage: ERROR_MESSAGES.FLOAT_TWO_DECIMALS_ONLY,
                validationRules: {
                    regex_test: [
                        COMMON_REGEXES.MANDATORY_TEXT_FIELD_REGEX,
                        COMMON_REGEXES.DECIMAL_UPTO_2_REGEX
                    ]
                }
            },
            paymentMode: {
                label: 'Payment Mode',
                name: 'paymentMode',
                type: 'single-select',
                text_type: 'string',
                isRequired: true,
                isValidationRequired: true,
                errorMessage: ERROR_MESSAGES.MANDATORY_PAYMENT_MODE,
                validationRules: {
                    regex_test: [
                        COMMON_REGEXES.MANDATORY_DROP_DOWN_FIELD_REGEX,
                    ]
                }
            },
            remarks: {
                label: 'Remark',
                name: 'remarks',
                type: 'text-input',
                text_type: 'string',
                multiline: true,
                isRequired: true,
                isValidationRequired: true,
                errorMessage: ERROR_MESSAGES.MANDATORY_PAYMENT_MODE,
                validationRules: {
                    regex_test: [
                        COMMON_REGEXES.MANDATORY_DROP_DOWN_FIELD_REGEX,
                    ]
                }
            }
        },
        sectionArrangements: sectionArrangement,
        onSubmit: async (fieldLabel, value, higherLevelFieldLabel = null) => {
            handleFinalOnSubmit(fieldLabel, value, formControls, uiConfiguration, setFormControls, submitFormData, higherLevelFieldLabel)
        }
    }
    const [formControls, setFormControls] = useState(rawFormData)

    const submitFormData = async (formData) => {
        return { return_code: 1 }
    }

    useFocusEffect(
        useCallback(() => {
            setSelectedCustomer(props.route.params.customer)
            setOutStandingOrderDetails()
            setFormControls({ ...rawFormData })
            setDocumentDetails([])
            fetchMastersAndOutstandingDetails()
        }, [isFocused])
    )

    const fetchMastersAndOutstandingDetails = async () => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            setLoading(true)
            const tempFormControls = { ...formControls }
            const masterDataParams = {
                queryId: "paymentModes",
                headerOptions: headerOptions
            }
            const response = await getMasterData(masterDataParams).unwrap()
            tempFormControls.paymentMode.options = response?.paymentModes || []
            const outstandingResponse = await getOutstandingDetails({ customerId: selectedCustomer.customerId, headerOptions: headerOptions }).unwrap()
            console.log('outstandingResponse', outstandingResponse)
            if (outstandingResponse.status === 'Success') {
                setOutStandingOrderDetails(outstandingResponse)
            } else {
                errorHandler(outstandingResponse)
            }
            setFormControls({ ...tempFormControls })
            setDocumentDetails([])
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log('fetchMastersAndOutstandingDetails', error)
            errorHandler(error)
        }
    }



    const onSubmitPayment = async () => {
        try {
            const headerOptions = await mandatoryHeadersOption()
            const isValid = validateFormControl2(uiConfiguration, formControls, setFormControls)
            console.log('isValid', isValid)
            if (isValid === false) {
                return
            }
            console.log('documentList', documentList)
            if (formControls.paymentMode.value === 'UPI' && documentList.length === 0) {
                setDocError(true)
                return
            }
            setButtonLoading(true)
            const formData = getUpdatedValuesOnly(formControls, uiConfiguration)
            console.log('getUpdatedValuesOnly', formData)

            const documentFormData = new FormData()
            console.log("documentList:-", documentList)
            const newdocumentList = documentList.map((fileItem) => {
                return {
                    uri: fileItem.uri,
                    type: fileItem.fileMimeType,
                    name: fileItem.name
                }
            })
            documentFormData.append("customerId", selectedCustomer.customerId)
            documentFormData.append("collectedAmount", Number(formData.collectedAmount))
            documentFormData.append("remarks", formData.remarks)
            documentFormData.append("paymentMode", formData.paymentMode)
            for (var i = 0; i < newdocumentList.length; i++) {
                documentFormData.append("files", newdocumentList[i])
            }
            const payload = {
                body: documentFormData,
                headerOptions: {
                    ...headerOptions,
                    "Content-Type": `multipart/form-data`
                },
            }
            const uploadCustomerDocumentsRes = await collectOutstanding(payload).unwrap()
            if (uploadCustomerDocumentsRes.status === "Success") {
                navigateToPaymentSuccessfull(formData)
            } else {
                errorHandler(uploadCustomerDocumentsRes)
            }
            setButtonLoading(false)
        } catch (error) {
            setButtonLoading(false)
            console.log('error creating the onSubmitPayment', error)
            errorHandler(error)
        }
    }

    const navigateToPaymentSuccessfull = (paymentData) => {
        props.navigation.navigate('PaymentSubmittedScreen', {
            paymentAmount: paymentData.collectedAmount,
            customerName: selectedCustomer.storeName,
            outstandingAmount: outStandingOrderDetails.totalOutstanding
        })
    }

    const shareDocumentDetails = (documentArray) => {
        console.log("Document Array:-", documentArray)
        setDocumentDetails(documentArray)
        setDocError(false)
    }

    return (
        <>
            <PaymentCollectionScreenComponent
                amount={amount}
                customerName={selectedCustomer?.storeName}
                outStandingOrderDetails={outStandingOrderDetails}
                onSubmitPayment={onSubmitPayment}
                uiConfiguration={uiConfiguration}
                setFormControls={setFormControls}
                formControls={formControls}
                readOnly={readOnly}
                loading={loading}
                shareDocumentDetails={shareDocumentDetails}
                docError={docError}
                buttonLoading={buttonLoading}
            />
        </>
    )

}

export default PaymentCollectionScreen