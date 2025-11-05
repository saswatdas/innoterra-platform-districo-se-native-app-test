const toFloatString = (value) => {
  return !isNaN(parseFloat(value)) ? parseFloat(value).toFixed(2) : null
}

const requiredDuplicateValidator = (value) => {
  return !!value
}

const requiredValidator = (value) => {
  return !!value
}

const enableNonMandatoryFields = (formControls, uiNonMandatoryList) => {
  const tempFormControls = { ...formControls }

  if (uiNonMandatoryList.length > 0) {
    uiNonMandatoryList.map(field => {
      tempFormControls[field].isDisabled = false
    })
  }
  return tempFormControls
}

const COMMON_REGEXES = {
  FIELD_NOT_NULL_REGEX: /^(null)$/,
  MANDATORY_TEXT_FIELD_REGEX: /(.)/,
  MANDATORY_FIELD: /(.|\s)*\S(.|\s)*/,
  MANDATORY_DROP_DOWN_FIELD_REGEX: /(.)/,
  EMAIL_REGEX: /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
  SAMAARU_EMAIL_REGEX: /^\w+([\.-]?\w+)*@samaaru.com$/,
  MOBILE_NUMBER_REGEX: /^$|^([6-9][0-9]{9})$/,
  TEST_PERSON_NAME_REGEX: /^$|^[a-zA-Z0-9 ]+$/,
  PERSON_NAME_REGEX: /^$|^[a-zA-Z ]+$/,
  ALPHABETS_WITH_SPACE_REGEX: /^$|^[a-zA-Z ]+$/,
  ALPHABETS_WITH_SPACE_AND_COMMAS_REGEX: /^$|^[a-zA-Z, ]+$/,
  ALPHABETS_WITH_SPACE_AND_COMMAS__AND_NUMBERS_REGEX: /^$|^[a-zA-Z0-9, ]+$/,
  ALPHA_NUMERIC_REGEX: /^$|^[a-zA-Z0-9]+$/,
  ALPHA_NUMERIC_WITH_SPACE_REGEX: /^$|^[a-zA-Z0-9 ]+$/,
  POSITIVE_INTEGER_REGEX: /^$|^[1-9]\d*$/,
  ZERO_OR_POSITIVE_INTEGER_REGEX: /^$|^[0-9]\d*$/,
  DECIMAL_NON_ZERO_UPTO_4_REGEX: /^$|^\s*(?=.*[1-9])\d*(?:\.\d{1,4})?\s*$/,
  NON_ZERO_NUMERIC_WITH_SPECIAL_CHARACTER: /[^0a-zA-z]+$/,
  DECIMAL_UPTO_2_REGEX: /^\d{0,10}(\.\d{1,2})?$/,
  PAN_REGEX: /^$|^([A-Z]){5}([0-9]){4}([A-Z]){1}$/,
  AADHAAR_REGEX: /^$|^([2-9]{1}[0-9]{11})$/,
  STRING_REGEX: /^$|^[a-zA-Z ]+$/,
  NOT_SAMAARU_EMAIL_REGEX: /^$|^\w+([\.-]?\w+)@(?!samaaru.com)\w+([\.-]?\w+)(\.\w{2,3})+$/,
  BANK_ACCOUNT_REGEX: /^$|^\d{9,18}$/,
  BANK_NAME_REGEX: /^$|^[a-zA-Z. ]+$/,
  IFSC_CODE_REGEX: /^$|[A-Za-z]{4}0[a-zA-Z0-9]{6}$/,
  PIN_CODE_REGEX: /^(?=[0-9]*$)(?:.{4}|.{6})$/,
  MAX_10_LENGTH: /^(?:[1-9]|0[1-9]|10)$/,
  POSITIVE_DECIMAL_UPTO_2_REGEX: /^$|^\s*(?=.*[1-9])\d*(?:\.\d{1,2})?\s*$/,
  NAGATIVE_OR_POSITIVE_DECIMAL_UPTO_2_REGEX: /^$|^₹?-?[0-9]\d*(\.\d{0,2})?$/,
  YEAR_REGEX: /^(19[5-9]\d|20[0-4]\d|2050)$/
}

const ERROR_MESSAGES = {
  ALPHA_NUMERIC_CHARACTERS_ONLY: 'Enter only alpha-numeric characters',
  PRICE_FIELD: 'Positive number, upto 2 decimal',
  POSITIVE_DECIMAL_UPTO_TWO: 'Positive non-zero number, upto 2 decimal',
  POSITIVE_INT_NUMBER_ONLY: 'Positive number, no decimal',
  FLOAT_TWO_DECIMALS_ONLY: 'Positive number, upto 2 decimal',
  PAN: 'Enter Valid PAN',
  AADHAR: 'Enter Valid Aadhaar, no spaces',
  VALID_NAME: 'Enter Valid Name',
  VALID_NAME_MANDATORY: 'A Valid Name Is Mandatory',
  VALID_BANK_NAME_MANDATORY: 'A Valid Bank Name Is Mandatory',
  VALID_VLA_HUB: 'Enter a valid Hub Name',
  VALID_TEXT: 'Enter an appropriate text',
  VALID_INSURANCE_TAG: 'Enter a valid Insurance tag',
  SELECT_ANIMAL: 'Select an animal',
  VALID_BREED: 'Valid breeds only please',
  VALID_MOBILE_NUMBER: 'Enter a valid mobile number',
  VALID_MOBILE_NUMBER_MANDATORY: 'A valid mobile number is mandatory',
  BREED_OF_ANIMAL_MANDATORY: 'Breed of Animal Selection is Mandatory',
  INSURANCE_TAG_OF_ANIMAL_MANDATORY: 'Insurance Tag is Mandatory and should be alpha-numeric',
  TYPE_OF_ANIMAL_MANDATORY: 'Type of Animal Selection Is Mandatory',
  VALID_IFSC: 'Enter In IFSC Code Format',
  VALID_BANK_ACC: 'Please Enter A Valid Bank Account Number',
  CUSTOMER_ADDRESS_MANDATORY: 'Customer\'s Complete Address Is Mandatory',
  GENDER_MANDATORY: 'Selecting Gender Is Mandatory',
  DAIRY_NAME_MANDATORY: 'Selecting Dairy Is Mandatory',
  MILK_SOCIETY_NAME_MANDATORY: 'Selecting Society Is Mandatory',
  HOUSE_OWNED_BY_MANDATORY: 'Selecting House Owned By Is Mandatory',
  TYPE_OF_DWELLING_MANDATORY: 'Selecting Type of House Is Mandatory',
  REASON_OF_REMOVAL_MANDATORY: 'Selecting Reason For Removal Is Mandatory',
  MANDATORY_TEXT_FIELD: 'Mandatory Field',
  VALID_PINCODE: 'Enter Valid Pin Code',
  ACC_NO_NOT_MATCHING: 'Account Numbers are not matching',
  MANDATORY_REASON_FIELD: 'Reason is Mandatory',
  MANDATORY_PAYMENT_MODE: 'Payment Mode is Mandatory',
  SELECT_OPTION: 'Select an option',
  VALID_ADDRESS: 'Enter Valid Adress',
  VALID_EMAIL_ADDRESS: 'Enter Valid E-Mail Adress',
  VALID_GSTIN_NUMBER: 'Enter Valid GSTIN Number',
  VALID_YEAR: 'Enter Valid Year',
  TYPE_OF_DOCUMENT: 'This is Mandatory',
  STATE_MANDATORY: 'Select valid State',
  CITY_MANDATORY: 'Select valid City',
  CENTRE_MANDATORY: 'Select Valid Centre',
  ROUTE_MANDATORY: 'Select Valid Route'
}

const collateDataFromServerI = (uiConfiguration, formControls, serverData, mapperObj, skip = false) => {
  try {
    console.log('receive: collateDataFromServerI: formControls: serverData:', formControls, serverData, )
    let updatedFormControls = {
      ...formControls
    }
    const uiControls = uiConfiguration.uiControls
    if (uiConfiguration.uiArrangements) {
      uiConfiguration.uiArrangements.forEach((fieldName) => {
        updatedFormControls = updateFormdata(updatedFormControls, uiControls, formControls, serverData, mapperObj, fieldName, skip)
      })
    } else {
      uiConfiguration.sectionArrangements.map((section, index) => {
        section.uiArrangements.forEach((fieldName) => {
          updatedFormControls = updateFormdata(updatedFormControls, uiControls, formControls, serverData, mapperObj, fieldName, skip)
        })
      })
    }
    console.log('send: collateDataFromServerI: updatedFormControls: ', updatedFormControls)
    return updatedFormControls
  } catch (error) {
    console.log('error in collateDataFromServerI: ', error)
  }
}

const updateFormdata = (updatedFormControls, uiControls, formControls, serverData, mapperObj, fieldName, skip = false) => {
  if (uiControls[fieldName].type === 'text-input') {
    updatedFormControls[fieldName] = { ...formControls[fieldName] }
    if (uiControls[fieldName].isMapped && typeof mapperObj === 'object') {
      updatedFormControls[fieldName].value = serverData[mapperObj[fieldName]]

      updatedFormControls[fieldName].dbValue = serverData[mapperObj[fieldName]]
    } else {
      updatedFormControls[fieldName].value = serverData[fieldName]
      if (skip) {
        updatedFormControls[fieldName].dbValue = null
      } else {
        updatedFormControls[fieldName].dbValue = serverData[fieldName]
      }

    }
  } else if (uiControls[fieldName].type === 'text-input-integer') {
    updatedFormControls[fieldName] = { ...formControls[fieldName] }
    if (uiControls[fieldName].isMapped && typeof mapperObj === 'object') {
      updatedFormControls[fieldName].value = serverData[mapperObj[fieldName]]
      updatedFormControls[fieldName].dbValue = serverData[mapperObj[fieldName]]
    } else {
      updatedFormControls[fieldName].value = serverData[fieldName]
      if (skip) {
        updatedFormControls[fieldName].dbValue = null
      } else {
        updatedFormControls[fieldName].dbValue = serverData[fieldName]
      }
    }
  } else if (uiControls[fieldName].type === 'text-input-float') {
    updatedFormControls[fieldName] = { ...formControls[fieldName] }
    if (uiControls[fieldName].isMapped && typeof mapperObj === 'object') {
      updatedFormControls[fieldName].value = toFloatString(serverData[mapperObj[fieldName]])
      updatedFormControls[fieldName].dbValue = toFloatString(serverData[mapperObj[fieldName]])
    } else {
      updatedFormControls[fieldName].value = toFloatString(serverData[fieldName])
      if (skip) {
        updatedFormControls[fieldName].dbValue = null
      } else {
        updatedFormControls[fieldName].dbValue = toFloatString(serverData[fieldName])
      }
    }
  } else if (uiControls[fieldName].type === 'single-select') {
    updatedFormControls[fieldName] = { ...formControls[fieldName] }
    if (uiControls[fieldName].isMapped && typeof mapperObj === 'object') {
      updatedFormControls[fieldName].value = serverData[mapperObj[fieldName]]?.value || ''
      updatedFormControls[fieldName].dbValue = serverData[mapperObj[fieldName]]?.value || ''
      updatedFormControls[fieldName].options = serverData[mapperObj[fieldName]]?.options || []
    } else {
      updatedFormControls[fieldName].value = serverData[fieldName] ? serverData[fieldName]?.value || '' : ''
      updatedFormControls[fieldName].options = serverData[fieldName]?.options || []
      if (skip) {
        updatedFormControls[fieldName].dbValue = null
      } else {
        updatedFormControls[fieldName].dbValue = serverData[fieldName]?.value || ''
      }
    }
  } else if (uiControls[fieldName].type === 'multi-select') {
    updatedFormControls[fieldName] = { ...formControls[fieldName] }
    if (uiControls[fieldName].isMapped && typeof mapperObj === 'object') {
      if (Array.isArray(serverData[mapperObj[fieldName]].options)) {
        updatedFormControls[fieldName].value = serverData[mapperObj[fieldName]].value
        updatedFormControls[fieldName].dbValue = serverData[mapperObj[fieldName]].value[0]
      } else {
        updatedFormControls[fieldName].value = serverData[mapperObj[fieldName]].value || []
        updatedFormControls[fieldName].dbValue = serverData[mapperObj[fieldName]].value || []
      }
      updatedFormControls[fieldName].options = serverData[mapperObj[fieldName]].options || []
    } else {
      if (Array.isArray(serverData[fieldName].options)) {
        updatedFormControls[fieldName].value = serverData[fieldName] ? serverData[fieldName].value || [] : []
        updatedFormControls[fieldName].dbValue = serverData[fieldName].value || []
        if (skip) {
          updatedFormControls[fieldName].dbValue = null
        } else {
          updatedFormControls[fieldName].dbValue = serverData[fieldName].value || []
        }
      } else {
        updatedFormControls[fieldName].value = []
        updatedFormControls[fieldName].dbValue = []
      }
      updatedFormControls[fieldName].options = serverData[fieldName].options || []
    }
  } else if (uiControls[fieldName].type === 'date') {
    updatedFormControls[fieldName] = { ...formControls[fieldName] }
    if (uiControls[fieldName].isMapped && typeof mapperObj === 'object') {
      updatedFormControls[fieldName].value = serverData[mapperObj[fieldName]] ? new Date(serverData[mapperObj[fieldName]]) : null
      updatedFormControls[fieldName].dbValue = serverData[mapperObj[fieldName]] ? new Date(serverData[mapperObj[fieldName]]) : null
    } else {
      updatedFormControls[fieldName].value = serverData[fieldName] ? new Date(serverData[fieldName]) : null
      if (skip) {
        updatedFormControls[fieldName].dbValue = null
      } else {
        updatedFormControls[fieldName].dbValue = serverData[fieldName] ? new Date(serverData[fieldName]) : null
      }
    }
  } else if (uiControls[fieldName].type === 'checkbox-input') {
    updatedFormControls[fieldName] = { ...formControls[fieldName] }
    if (uiControls[fieldName].isMapped && typeof mapperObj === 'object') {
      updatedFormControls[fieldName].value = serverData[mapperObj[fieldName]] ? serverData[mapperObj[fieldName]] : false
      updatedFormControls[fieldName].dbValue = serverData[mapperObj[fieldName]] ? serverData[mapperObj[fieldName]] : false
    } else {
      updatedFormControls[fieldName].value = serverData[fieldName] ? serverData[fieldName] : false
      if (skip) {
        updatedFormControls[fieldName].dbValue = null
      } else {
        updatedFormControls[fieldName].dbValue = serverData[fieldName] ? serverData[fieldName] : false
      }
    }
  } else if (uiControls[fieldName].type === 'single-select-with-other') {
    updatedFormControls[fieldName] = { ...formControls[fieldName] }
    if (uiControls[fieldName].isMapped && typeof mapperObj === 'object') {
      updatedFormControls[fieldName].value = serverData[mapperObj[fieldName]]?.value || ''
      updatedFormControls[fieldName].dbValue = serverData[mapperObj[fieldName]]?.value || ''
      updatedFormControls[fieldName].options = serverData[mapperObj[fieldName]]?.options || []
    } else {
      updatedFormControls[fieldName].value = serverData[fieldName] ? serverData[fieldName]?.value || '' : ''
      updatedFormControls[fieldName].options = serverData[fieldName]?.options || []
      if (skip) {
        updatedFormControls[fieldName].dbValue = null
      } else {
        updatedFormControls[fieldName].dbValue = serverData[fieldName]?.value || ''
      }
    }

    if (updatedFormControls[fieldName].value && updatedFormControls[fieldName].value === uiControls[fieldName].otherValue) {
      if (updatedFormControls[fieldName].children) {
        Object.keys(updatedFormControls[fieldName].children).map((childElem, childIndex) => {
          if (uiControls[fieldName].children[childElem].isMapped && typeof mapperObj === 'object') {
            console.log('in mapping of child', serverData[mapperObj[childElem]])
            updatedFormControls[fieldName].children[childElem].isDisabled = false
            updatedFormControls[fieldName].children[childElem].value = serverData[mapperObj[childElem]] || ''
            updatedFormControls[fieldName].children[childElem].dbValue = serverData[mapperObj[childElem]] || ''
          } else {
            updatedFormControls[fieldName].children[childElem].isDisabled = false
            updatedFormControls[fieldName].children[childElem].value = serverData[childElem] || ''
            if (skip) {
              updatedFormControls[fieldName].dbValue = null
            } else {
              updatedFormControls[fieldName].children[childElem].dbValue = serverData[childElem] || ''
            }
          }
        })
      }
    }
  } else if (uiControls[fieldName].type === 'text-input-with-checkbox') {
    updatedFormControls[fieldName] = { ...formControls[fieldName] }
    if (uiControls[fieldName].isMapped && typeof mapperObj === 'object') {
      updatedFormControls[fieldName].value = serverData[mapperObj[fieldName]]
      updatedFormControls[fieldName].dbValue = serverData[mapperObj[fieldName]]
    } else {
      updatedFormControls[fieldName].value = serverData[fieldName]
      if (skip) {
        updatedFormControls[fieldName].children[childElem].dbValue = null
      } else {
        updatedFormControls[fieldName].dbValue = serverData[fieldName]
      }
    }

    if (updatedFormControls[fieldName].children) {
      Object.keys(updatedFormControls[fieldName].children).map((childElem, childIndex) => {
        if (uiControls[fieldName].children[childElem].isMapped && typeof mapperObj === 'object') {
          console.log('in mapping of child', serverData[mapperObj[childElem]])
          updatedFormControls[fieldName].children[childElem].isDisabled = false
          updatedFormControls[fieldName].children[childElem].value = serverData[mapperObj[childElem]] || ''
          updatedFormControls[fieldName].children[childElem].dbValue = serverData[mapperObj[childElem]] || ''
        } else {
          updatedFormControls[fieldName].children[childElem].isDisabled = false
          updatedFormControls[fieldName].children[childElem].value = serverData[childElem] || ''


          if (skip) {
            updatedFormControls[fieldName].children[childElem].dbValue = null
          } else {
            updatedFormControls[fieldName].children[childElem].dbValue = serverData[childElem] || ''
          }
        }
      })
    }
  } else if (uiControls[fieldName].type === 'radio-input') {
    updatedFormControls[fieldName] = { ...formControls[fieldName] }
    if (uiControls[fieldName].isMapped && typeof mapperObj === 'object') {
      updatedFormControls[fieldName].value = serverData[mapperObj[fieldName]]?.value || ''
      updatedFormControls[fieldName].dbValue = serverData[mapperObj[fieldName]]?.value || ''
    } else {
      updatedFormControls[fieldName].value = serverData[fieldName] ? serverData[fieldName] || '' : ''



      if (skip) {
        updatedFormControls[fieldName].dbValue = null
      } else {
        updatedFormControls[fieldName].dbValue = serverData[fieldName] || ''
      }

    }
  } else if (uiControls[fieldName].type === 'text-input-rupee-float') {
    updatedFormControls[fieldName] = { ...formControls[fieldName] }
    if (uiControls[fieldName].isMapped && typeof mapperObj === 'object') {
      updatedFormControls[fieldName].value = toFloatString(serverData[mapperObj[fieldName]])
      updatedFormControls[fieldName].dbValue = toFloatString(serverData[mapperObj[fieldName]])
    } else {
      updatedFormControls[fieldName].value = toFloatString(serverData[fieldName])


      if (skip) {
        updatedFormControls[fieldName].dbValue = null
      } else {
        updatedFormControls[fieldName].dbValue = toFloatString(serverData[fieldName])
      }
    }
  } else {
    console.log('specified type not found while connating data for ' + fieldName)
  }
  return updatedFormControls
}

const validateFormControl = (value, uiControlElement) => {
  try {
    const rules = uiControlElement.validationRules
    let isValid = true
    let errorMessage = ''
    //console.log('value to be validated', value, uiControlElement)




    for (const rule in rules) {
      switch (rule) {
        case 'regex_test': {
          let result
          const regexArray = rules[rule]
          for (const regexIndex in regexArray) {
            const regex = regexArray[regexIndex]
            //console.log('value to be validated 0', value, uiControlElement.skipValidationCheckWhileEmpty)
            // if (uiControlElement.isPriceField) {
            //   result = regex.test((value === null || value === undefined) ? '' : value.split(',').join(''))
            // } else
            if (uiControlElement.type === 'text-input') {
              //if (typeof value === 'string') {
              // result = regex.test((value === null || value === undefined) ? '' : value.trim())
              if (uiControlElement.skipValidationCheckWhileEmpty) {
                //console.log('value to be validated', value, uiControlElement.skipValidationCheckWhileEmpty)
                if (!value) {
                  result = true
                } else {
                  result = regex.test((value === null || value === undefined) ? '' : value.trim())
                }
              } else {
                result = regex.test((value === null || value === undefined) ? '' : value.trim())
              }
              //}
            } else {
              result = regex.test((value === null || value === undefined) ? '' : value)
            }
            if (!result) {
              isValid = false
              if (uiControlElement.errorMessage && uiControlElement.errorMessage !== '') {
                errorMessage = uiControlElement.errorMessage
              } else {
                errorMessage = 'Field does not match required format'
              }
              break
            }
          }
          break
        }
        case 'isDuplicate': {
          isValid = isValid && requiredDuplicateValidator(value)
          if (!isValid) {
            errorMessage = 'This Field is required'
          } else {
            errorMessage = ''
          }
          break
        }
        case 'isRequired': {
          isValid = isValid && requiredValidator(value)
          if (!isValid) {
            errorMessage = 'This Field is required'
          } else {
            errorMessage = ''
          }
          break
        }
        // case 'regex_match': {
        //   const regexArray = rules[rule]
        //   for (const regexIndex in regexArray) {
        //     const regex = regexArray[regexIndex]
        //     const result = value.match(regex)
        //     if (result === null) {
        //       isValid = false
        //       if (uiControlElement.errorMessage && uiControlElement.errorMessage !== '') {
        //         errorMessage = uiControlElement.errorMessage
        //       } else {
        //         errorMessage = 'Field does not match required format'
        //       }
        //       break
        //     }
        //   }
        //   break
        // }
        // case 'exactLength': {
        //   isValid = isValid && exactLengthValidator(value, rules[rule])
        //   if (!isValid) {
        //     errorMessage = `Exact length of ${rules[rule]} is required`
        //   } else {
        //     errorMessage = ''
        //   }
        //   break
        // }
        // case 'minLength': {
        //   isValid = isValid && minLengthValidator(value, rules[rule])
        //   if (!isValid) {
        //     errorMessage = `Minimum length of ${rules[rule]} is required`
        //   } else {
        //     errorMessage = ''
        //   }
        //   break
        // }
        // case 'maxLength': {
        //   isValid = isValid && maxLengthValidator(value, rules[rule])
        //   if (!isValid) {
        //     errorMessage = `Maximum length of ${rules[rule]} is required`
        //   } else {
        //     errorMessage = ''
        //   }
        //   break
        // }
        // case 'isRequired': {
        //   isValid = isValid && requiredValidator(value)
        //   if (!isValid) {
        //     errorMessage = 'This Field is required'
        //   } else {
        //     errorMessage = ''
        //   }
        //   break
        // }
        // case 'isName': {
        //   isValid = isValid && nameValidator(value)
        //   if (!isValid) {
        //     errorMessage = 'Invalid Name'
        //   } else {
        //     errorMessage = ''
        //   }
        //   break
        // }
        // case 'mandatoryDate': {
        //   isValid = isValid && isValidDate(value)
        //   if (!isValid) {
        //     errorMessage = 'Date is Mandatory'
        //   } else {
        //     errorMessage = ''
        //   }
        //   break
        // }
        // case 'customValidator': {
        //   const { valid, error } = rules[rule](value)
        //   isValid = isValid && valid
        //   errorMessage = error
        //   break
        // }
        default: isValid = true
      }
    }

    return {
      isValid,
      errorMessage
    }
  } catch (error) {
    console.log('error in validateFormControl: ', error)
  }
}

const getUpdatedValuesOnly = (_formDataToSend, { uiControls, uiArrangements, sectionArrangements }) => {
  try {
    //console.log('getUpdatedValuesOnly: sectionArrangements: ', sectionArrangements, uiArrangements)

    if (uiArrangements) {
      return uiArrangements.reduce((acc, field) => {
        // console.log('getUpdatedValuesOnly: ', field, uiControls[field].type, _formDataToSend[field])
        if (!_formDataToSend[field].error) {
          if (uiControls[field].type === 'date') {
            if (+_formDataToSend[field].value !== +_formDataToSend[field].dbValue) {
              acc[field] = _formDataToSend[field].value
            }
          } else if (uiControls[field].type === 'single-select-with-other') {
            if (uiControls[field].otherValue && uiControls[field].otherValue === _formDataToSend[field].value) {
              if (_formDataToSend[field].children) {
                Object.keys(_formDataToSend[field].children).map((childElem, childIndex) => {
                  if (!_formDataToSend[field].children[childElem].error) {
                    if (_formDataToSend[field].children[childElem].value !== _formDataToSend[field].children[childElem].dbValue) {
                      acc[childElem] = _formDataToSend[field].children[childElem].value
                      if (_formDataToSend[field].value !== _formDataToSend[field].dbValue) {
                        acc[field] = _formDataToSend[field].value
                      }
                    }
                  }
                })
              }
            } else {
              if (_formDataToSend[field].value !== _formDataToSend[field].dbValue) {
                acc[field] = _formDataToSend[field].value

                if (_formDataToSend[field].children) {
                  Object.keys(_formDataToSend[field].children).map((childElem, childIndex) => {
                    if (!_formDataToSend[field].children[childElem].error) {
                      if (_formDataToSend[field].children[childElem].value !== _formDataToSend[field].children[childElem].dbValue) {
                        acc[childElem] = _formDataToSend[field].children[childElem].value
                        if (_formDataToSend[field].value !== _formDataToSend[field].dbValue) {
                          acc[field] = _formDataToSend[field].value
                        }
                      }
                    }
                  })
                }
              }
            }
          } else {
            if (_formDataToSend[field].value !== _formDataToSend[field].dbValue) {
              acc[field] = _formDataToSend[field].value
            }
          }
        }
        return acc
      }, {})
    } else {
      let formData = {}
      sectionArrangements.map((item, index) => {
        const sectionFormData = item.uiArrangements.reduce((acc, field) => {
          //console.log('getUpdatedValuesOnly: ', field, uiControls[field].type, _formDataToSend[field])
          if (!_formDataToSend[field].error) {
            if (uiControls[field].type === 'date') {
              if (+_formDataToSend[field].value !== +_formDataToSend[field].dbValue) {
                acc[field] = _formDataToSend[field].value
              }
            } else if (uiControls[field].type === 'single-select-with-other') {
              if (uiControls[field].otherValue && uiControls[field].otherValue === _formDataToSend[field].value) {
                if (_formDataToSend[field].children) {
                  Object.keys(_formDataToSend[field].children).map((childElem, childIndex) => {
                    if (!_formDataToSend[field].children[childElem].error) {
                      if (_formDataToSend[field].children[childElem].value !== _formDataToSend[field].children[childElem].dbValue) {
                        acc[childElem] = _formDataToSend[field].children[childElem].value
                        if (_formDataToSend[field].value !== _formDataToSend[field].dbValue) {
                          acc[field] = _formDataToSend[field].value
                        }
                      }
                    }
                  })
                }
              } else {
                if (_formDataToSend[field].value !== _formDataToSend[field].dbValue) {
                  acc[field] = _formDataToSend[field].value

                  if (_formDataToSend[field].children) {
                    Object.keys(_formDataToSend[field].children).map((childElem, childIndex) => {
                      if (!_formDataToSend[field].children[childElem].error) {
                        if (_formDataToSend[field].children[childElem].value !== _formDataToSend[field].children[childElem].dbValue) {
                          acc[childElem] = _formDataToSend[field].children[childElem].value
                          if (_formDataToSend[field].value !== _formDataToSend[field].dbValue) {
                            acc[field] = _formDataToSend[field].value
                          }
                        }
                      }
                    })
                  }
                }
              }
            } else {
              if (_formDataToSend[field].value !== _formDataToSend[field].dbValue) {
                acc[field] = _formDataToSend[field].value
              }
            }
          }
          return acc
        }, {})

        formData = { ...formData, ...sectionFormData }
      })

      return formData
    }


  } catch (error) {
    console.log('error in getUpdatedValuesOnly: ', error)
  }
}

const handleFinalOnSubmit = async (fieldLabel, value, formControls, uiConfiguration, setFormControls, submitFormData, higherLevelFieldLabel = null) => {
  try {
    //console.log('Samaroo@formControls:', formControls, higherLevelFieldLabel, fieldLabel)
    //console.log('Samaroo@uiConfiguration:', uiConfiguration)

    const tempFormControls = { ...formControls }
    // console.log('onSubmit: individual submit handler for farmer_name with value', value)
    let formDataToSend = { [fieldLabel]: value }
    console.log('formData', formDataToSend)
    if (higherLevelFieldLabel && formControls[higherLevelFieldLabel].children) {
      if (formControls[higherLevelFieldLabel].children[fieldLabel].dbValue !== value) {
        // console.log('onSubmit: saving data to server')
        const uiControlElement = uiConfiguration.uiControls[higherLevelFieldLabel].children[fieldLabel]
        //console.log('Samaroo@uiControlElement:', uiControlElement)
        if (uiControlElement.isValidationRequired) {
          const { isValid, errorMessage } = validateFormControl(value, uiControlElement)
          console.log('Samaroo@isValid:', isValid)
          if (!isValid) {
            const tempFormControls = { ...formControls }
            tempFormControls[higherLevelFieldLabel].children[fieldLabel].error = errorMessage
            setFormControls({ ...tempFormControls })
            return
          }
        }
        // console.log('onSubmit: formDataToSend not cleaned', formDataToSend)
        formDataToSend = getUpdatedValuesOnly(formControls, uiConfiguration)
        //console.log('onSubmit: formDataToSend cleaned', formDataToSend)
        if (Object.keys(formDataToSend).length) {
          const submitResult = await submitFormData(formDataToSend)
          //console.log('onSubmit: submitResult saved', submitResult)
          if (submitResult && submitResult.return_code === 0) {
            tempFormControls[higherLevelFieldLabel].children[fieldLabel].dbValue = formControls[higherLevelFieldLabel].children[fieldLabel].value

            // console.log('onSubmit: tempFormControls saved', tempFormControls)
            if (tempFormControls) {
              setFormControls({ ...tempFormControls })
            } else {
              throw new Error('Invalid Form Data')
            }
          } else if (submitResult && submitResult.return_code === 1) {
            console.log('auto is not disabled')
          } else {
            throw new Error('Invalid Response from submitFormData')
          }
        } else {
          console.log('nothing to update')
        }
      } else {
        console.log('no change in value')
      }
    } else {
      if (formControls[fieldLabel].dbValue !== value) {
        // console.log('onSubmit: saving data to server')
        const uiControlElement = uiConfiguration.uiControls[fieldLabel]
        //console.log('Samaroo@uiControlElement:', uiControlElement)
        let newValue = value

        if (uiControlElement.onBlurPreProcessors && Array.isArray(uiControlElement.onBlurPreProcessors) && uiControlElement.onBlurPreProcessors.length > 0) {
          uiControlElement.onBlurPreProcessors.forEach(onBlurPreProcessor => {
            if (onBlurPreProcessor === 'FORCE_UPPER_CASE') {
              const tempFormControls = { ...formControls }
              tempFormControls[fieldLabel].value = newValue ? newValue.toUpperCase() : newValue
              newValue = newValue ? newValue.toUpperCase() : newValue
              setFormControls({ ...tempFormControls })
            }
          })
        }

        if (uiControlElement.isValidationRequired) {
          //console.log('Samaroo@isValidationRequired:', newValue)
          const { isValid, errorMessage } = validateFormControl(newValue, uiControlElement)
          //console.log('Samaroo@isValid:', isValid)
          if (!isValid) {
            setFormControls({ ...formControls, [fieldLabel]: { ...formControls[fieldLabel], error: errorMessage } })
            return
          }
        }

        if (typeof formControls[fieldLabel].onSubmitHandler === 'function') {
          // console.log('onSubmit: formDataToSend onSubmitHandler', formDataToSend)
          formDataToSend = await formControls[fieldLabel].onSubmitHandler(fieldLabel, newValue, formControls)
          if (!formDataToSend) {
            formDataToSend = { [fieldLabel]: newValue }
          }
        }
        // console.log('onSubmit: formDataToSend before dns', formDataToSend)

        if (typeof uiControlElement.do_not_submit === 'boolean' && uiControlElement.do_not_submit) {
          setFormControls({ ...tempFormControls, ...formDataToSend })
          return
        }

        if (Array.isArray(uiControlElement.do_not_submit) && uiControlElement.do_not_submit.includes(newValue)) {
          setFormControls({ ...tempFormControls, ...formDataToSend })
          return
        }

        if (uiControlElement.otherValue && uiControlElement.otherValue === newValue) {
          return
        }

        // console.log('onSubmit: formDataToSend not cleaned', formDataToSend)
        formDataToSend = getUpdatedValuesOnly(formControls, uiConfiguration)
        //console.log('onSubmit: formDataToSend cleaned', formDataToSend)
        if (Object.keys(formDataToSend).length) {
          const submitResult = await submitFormData(formDataToSend)
          //console.log('onSubmit: submitResult saved', submitResult)
          if (submitResult && submitResult.return_code === 0) {
            tempFormControls[fieldLabel].dbValue = formControls[fieldLabel].value
            // console.log('onSubmit: tempFormControls saved', tempFormControls)
            if (tempFormControls) {
              setFormControls({ ...tempFormControls })
            } else {
              throw new Error('Invalid Form Data')
            }
          } else if (submitResult && submitResult.return_code === 1) {
            console.log('auto is disabled')
            return
          } else {
            throw new Error('Invalid Response from submitFormData')
          }
        } else {
          console.log('nothing to update')
        }
      } else {
        if (typeof formControls[fieldLabel].onSubmitHandler === 'function') {
          await formControls[fieldLabel].onSubmitHandler(fieldLabel, value, formControls)
          return
        }

        console.log('no change in value')
      }
    }
  } catch (error) {
    console.log('error in handleFinalOnSubmit: ', error)
  }
}

const handleAutoPopulateSumbit = async (formControls, setFormControls, uiConfiguration, submitFormData) => {
  const formDataToSend = getUpdatedValuesOnly(formControls, uiConfiguration)
  //console.log('onSubmit: formDataToSend cleaned', formDataToSend)
  if (Object.keys(formDataToSend).length) {
    const submitResult = await submitFormData(formDataToSend)
    //console.log('onSubmit: submitResult saved', submitResult)
    if (submitResult && submitResult.return_code === 0) {
      const tempFormControls = { ...formControls }
      Object.keys(formDataToSend).map((fieldLabel) => {
        tempFormControls[fieldLabel].dbValue = formControls[fieldLabel].value
        if (tempFormControls) {
          setFormControls({ ...tempFormControls })
        } else {
          throw new Error('Invalid Form Data')
        }
      })
      return true
    } else {
      throw new Error('Invalid Response from submitFormData')
      // return false
    }
  } else {
    return true
    console.log('nothing to update')
  }
}

const validateFormControl2 = (uiConfiguration, formControls, setFormControls) => {
  try {
    const isValidCheck = []

    if (uiConfiguration.uiArrangements) {
      uiConfiguration.uiArrangements.map((fieldLabel, index) => {
        const uiControlElement = uiConfiguration.uiControls[fieldLabel]
        const formControlElement = formControls[fieldLabel]
        if (uiControlElement.isValidationRequired && ((typeof (formControlElement.isVisible) === 'undefined') ? true : formControlElement.isVisible)) {
          const { isValid, errorMessage } = validateFormControl(formControlElement.value, uiControlElement)
          console.log('Samaroo@isValid: ', fieldLabel, isValid)
          if (!isValid) {
            isValidCheck.push(fieldLabel)
            const tempFormControls = { ...formControls }
            tempFormControls[fieldLabel].error = errorMessage
            setFormControls({ ...tempFormControls })
          }
        }
      })
    } else {
      uiConfiguration.sectionArrangements.map((section, index) => {
        section.uiArrangements.map((fieldLabel, index) => {
          const uiControlElement = uiConfiguration.uiControls[fieldLabel]
          const formControlElement = formControls[fieldLabel]
          if (uiControlElement.isValidationRequired && ((typeof (formControlElement.isVisible) === 'undefined') ? true : formControlElement.isVisible)) {
            const formControlElement = formControls[fieldLabel]
            const { isValid, errorMessage } = validateFormControl(formControlElement.value, uiControlElement)
            console.log('Samaroo@isValid: ', fieldLabel, isValid)
            if (!isValid) {
              isValidCheck.push(fieldLabel)
              const tempFormControls = { ...formControls }
              tempFormControls[fieldLabel].error = errorMessage
              setFormControls({ ...tempFormControls })
            }
          }
        })
      })
    }

    const isValid = !isValidCheck.length
    return isValid
  } catch (error) {
    console.log('error in validateFormControl: ', error)
  }
}

module.exports = {
  collateDataFromServerI,
  COMMON_REGEXES,
  ERROR_MESSAGES,
  validateFormControl,
  getUpdatedValuesOnly,
  handleFinalOnSubmit,
  handleAutoPopulateSumbit,
  enableNonMandatoryFields,
  validateFormControl2
}
