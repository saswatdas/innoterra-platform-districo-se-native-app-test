import React, { useState } from 'react'
import { useNavigation } from "@react-navigation/native"
import { handleFinalOnSubmit, ERROR_MESSAGES, COMMON_REGEXES, getUpdatedValuesOnly, validateFormControl2 } from '../../components/InnoterraFormComponents/InnoterraReactNativeFormHelper'
import MarkdownSuccessfulScreenComponent from '../../components/Order/MarkdownSuccessfulScreenComponent'
import { navigateToHome } from '../../utils/service'

const MarkdownSuccessfulScreen = (props) => {

    const orderDetails = props.route.params.orderDetails
    const skuDetails = props.route.params.skuDetails
    const remark = props.route.params.remark
    const documentList = props.route.params.documentList
    const readOnly = true

    const navigation = useNavigation()

    const sectionArrangement = [
        {
            uiArrangements: ['remark']
        }
    ]

    const uiConfiguration = { // onsubmit functions should come ver here to be handled withing config
        uiControls: {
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

    const [formControls, setFormControls] = useState({
        remark: {
            value: remark,
            error: null,
            dbValue: remark,
            isDisabled: true,
        }
    })

    const initiateNewRequest = () => {
        navigation.navigate('RequestMarkdown', {
            order: orderDetails
        })
    }

    // const navigateToHome = () => {
    //     props.navigation.navigate('HomeContainer', { screen: 'Home' })
    // }

    return (
        <>
            <MarkdownSuccessfulScreenComponent
                orderDetails={orderDetails}
                skuDetails={skuDetails}
                initiateNewRequest={initiateNewRequest}
                navigateToHome={navigateToHome}
                documentList={documentList}
                uiConfiguration={uiConfiguration}
                setFormControls={setFormControls}
                formControls={formControls}
                readOnly={readOnly} />
        </>
    )

}


export default MarkdownSuccessfulScreen
