import React, { useState, useCallback } from 'react'
import { useFocusEffect, useIsFocused } from '@react-navigation/native'
import EditMarkdownScreenComponent from '../../components/Order/EditMarkdownScreenComponent'
import { handleFinalOnSubmit, ERROR_MESSAGES, COMMON_REGEXES, getUpdatedValuesOnly, validateFormControl2 } from '../../components/InnoterraFormComponents/InnoterraReactNativeFormHelper'
import { useMarkdownOrderMutation } from '../../api/OrderServices'
import { mandatoryHeadersOption } from '../../utils/mandatoryHeaders'
import { useLazyGetDeliveryExecutiveDataQuery } from '../../api/MasterServices'
import { errorHandler } from '../../utils/errorHandling'

const EditMarkdownScreen = (props) => {

  const orderDetails = props.route.params.orderDetails
  const skuValue = props.route.params.skuValue

  const [requestMarkDown] = useMarkdownOrderMutation()
  const [getDeliveryExecutiveList] = useLazyGetDeliveryExecutiveDataQuery()

  const [documentList, setDocumentDetails] = useState([])
  const [docError, setDocError] = useState(false)
  const [amount, setAmount] = useState('')
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(false)

  const readOnly = false
  const isFocused = useIsFocused()

  const rawFormData = {
    deliveryExecutive: {
      value: '',
      error: null,
      options: [],
      dbValue: '',
      isDisabled: false
    },
    remark: {
      value: '',
      error: null,
      dbValue: '',
      isDisabled: false,
    }
  }

  useFocusEffect(
    useCallback(() => {
      setDefaultValue()
    }, [isFocused])
  )

  const setDefaultValue = () => {
    setAmount('')
    setDocumentDetails([])
    setError(false)
    setDocError(false)
    fetchDeliveryData()
  }

  const fetchDeliveryData = async () => {
    try {
      setLoading(true)
      const tempFormControls = rawFormData
      const headerOptions = await mandatoryHeadersOption()
      payload = {
        headerOptions: headerOptions
      }
      const response = await getDeliveryExecutiveList(payload).unwrap()
      console.log("Deliver Executive List:-",response)
      if (response.status === 'Success' && response.deliveryExecutive) {
        tempFormControls.deliveryExecutive.options = response.deliveryExecutive
        setFormControls(tempFormControls)
      } else {
        errorHandler(response)
      }
      setLoading(false)
    } catch (error) {
      setLoading(false)
      console.log('error occured while fetching info', error)
      errorHandler(error)
    }
  }

  const sectionArrangement = [
    {
      sectionTitle: 'Delivery Executive',
      uiArrangements: ['deliveryExecutive']
    },
    {
      sectionTitle: 'Remark',
      uiArrangements: ['remark']
    }
  ]

  const uiConfiguration = { // onsubmit functions should come ver here to be handled withing config
    uiControls: {
      deliveryExecutive: {
        label: 'Delivery Executive',
        name: 'deliveryExecutive',
        type: 'single-select',
        text_type: 'string',
        isRequired: true,
        isValidationRequired: true,
        errorMessage: ERROR_MESSAGES.SELECT_OPTION,
        validationRules: {
          regex_test: [
            COMMON_REGEXES.MANDATORY_DROP_DOWN_FIELD_REGEX,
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

  const submitFormData = async (formData) => {
    return { return_code: 1 }
  }

  const [formControls, setFormControls] = useState(rawFormData)

  const onSubmit = async () => {
    try {
      const headerOptions = await mandatoryHeadersOption()
      setLoading(true)

      if (amount === '') {
        setLoading(false)
        setError(true)
        return
      } else {
        setError(false)
      }

      const isValid = validateFormControl2(uiConfiguration, formControls, setFormControls)
      console.log('isValid', isValid)
      if (isValid === false) {
        setLoading(false)
        return
      }

      if (documentList.length != 1) {
        setDocError(true);
        setLoading(false);
        return;
      }

      const formData = getUpdatedValuesOnly(formControls, uiConfiguration)
      console.log('getUpdatedValuesOnly', formData)

      const markdownFormData = new FormData()
      const newdocumentList = documentList.map((fileItem) => {
        const documentName = fileItem.name;
        return {
          uri: fileItem.uri,
          type: fileItem.fileMimeType,
          name: documentName,
        };
      });

      markdownFormData.append("cartId", skuValue.cartId)
      markdownFormData.append("markdownAmount", amount)
      markdownFormData.append("remarks", formData.remark)
      markdownFormData.append("deliveryExecutive", formData.deliveryExecutive)

      for (var i = 0; i < newdocumentList.length; i++) {
        markdownFormData.append("files", newdocumentList[i])
      }
      const payload = {
        body: markdownFormData,
        headerOptions: {
          ...headerOptions,
          "Content-Type": `multipart/form-data`
        },
      };

      console.log("payload:-", payload)
      const response = await requestMarkDown(payload).unwrap()
      //console.log("requestMarkDown response:-",response)
      setLoading(false);
      if (response.status === 'Success') {
        props.navigation.navigate('MarkdownSuccessful', {
          orderDetails: orderDetails,
          skuDetails: skuValue,
          remark: formData.remark,
          documentList: documentList
        })
      } else {
        errorHandler(response)
      }
    } catch (error) {
      setLoading(false)
      console.log('error while requesting', error)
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
      <EditMarkdownScreenComponent
        orderDetails={orderDetails}
        skuDetails={skuValue}
        shareDocumentDetails={shareDocumentDetails}
        onSubmit={onSubmit}
        uiConfiguration={uiConfiguration}
        setFormControls={setFormControls}
        formControls={formControls}
        readOnly={readOnly}
        amount={amount}
        setAmount={setAmount}
        error={error}
        loading={loading}
        docError={docError} />
    </>
  )

}

export default EditMarkdownScreen