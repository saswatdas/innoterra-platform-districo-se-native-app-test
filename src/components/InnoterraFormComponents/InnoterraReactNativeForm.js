import React, { useCallback } from 'react'
import { ScrollView, View, Text } from 'react-native'
import { styles, commonStyles, genericStyles } from '../../config/styles'
import { Colors } from '../../config/constants'
import { Select } from './NewSelect'
import { NewSelect } from './MultiSelect'
import { DatePicker } from './DatePicker'
import { CheckBox } from './CheckBox'
import { RadioButton } from './RadioButton'
import NewInput from './TextInput'
import Chip from './Chip'
// import NewSelect from '../sub_components/Select'
import { TextInput, useTheme } from 'react-native-paper'
import RadioForm from 'react-native-simple-radio-button'
import { FontFamily } from '../../config/constants'
import CustomTextInput from './CustomTextInput'

const SamaaruReactNativeForm = (props) => {
  try {
    const { uiConfiguration, setFormControls, formControls, readOnly } = props
    const colors = useTheme().colors

    const handleTextFieldChange = useCallback((fieldLabel, value, type) => {
      const tempFormControls = { ...formControls }
      if (tempFormControls[fieldLabel].error) {
        tempFormControls[fieldLabel].error = ''
      }
      if (type === 'text-input-integer') {
        tempFormControls[fieldLabel].value = isNaN(parseInt(value)) ? null : parseInt(value)
      } else if (type === 'text-input-float') {
        tempFormControls[fieldLabel].value = isNaN(parseFloat(value)) ? null : parseFloat(value)
      } else {
        tempFormControls[fieldLabel].value = value
      }
      setFormControls({ ...tempFormControls })
    }, [formControls])

    const handleTextFieldWithOtherChange = useCallback((parentFieldLabel, childFieldLabel, value, type) => {
      const tempFormControls = { ...formControls }

      if (tempFormControls[parentFieldLabel].children) {
        if (tempFormControls[parentFieldLabel].children[childFieldLabel].error) {
          tempFormControls[parentFieldLabel].children[childFieldLabel].error = ''
        }
        tempFormControls[parentFieldLabel].children[childFieldLabel].value = value
      }
      setFormControls({ ...tempFormControls })
    }, [formControls])

    const handleSingeSelectChange = useCallback((fieldLabel, value) => {
      const tempFormControls = { ...formControls }
      tempFormControls[fieldLabel].value = value

      if (tempFormControls[fieldLabel].error) {
        tempFormControls[fieldLabel].error = ''
      }
      // console.log('select change handler called with value ', value)
      // if (typeof formControls[fieldLabel].onChange === 'function') {
      //   formControls[fieldLabel].onChange(fieldLabel, value, tempFormControls)
      //   return
      // }
      setFormControls({ ...tempFormControls })
    }, [formControls])

    const handleSingeSelectWithOtherChange = useCallback((fieldLabel, value) => {
      const tempFormControls = { ...formControls }
      if (uiConfiguration.uiControls[fieldLabel].otherValue && uiConfiguration.uiControls[fieldLabel].otherValue === value) {
        Object.keys(tempFormControls[fieldLabel].children).map((elem, index) => {
          tempFormControls[fieldLabel].children[elem].isDisabled = false
        })
      } else {
        Object.keys(tempFormControls[fieldLabel].children).map((elem, index) => {
          tempFormControls[fieldLabel].children[elem].isDisabled = true
          tempFormControls[fieldLabel].children[elem].value = null
        })
      }
      tempFormControls[fieldLabel].value = value
      setFormControls({ ...tempFormControls })
    }, [formControls])

    const handleMultiSelectChange = useCallback((fieldLabel, value) => {
      const tempFormControls = { ...formControls }
      tempFormControls[fieldLabel].value = value
      // console.log('select change handler called with value ', value)
      // if (typeof formControls[fieldLabel].onChange === 'function') {
      //   formControls[fieldLabel].onChange(fieldLabel, value, tempFormControls)
      //   return
      // }
      setFormControls({ ...tempFormControls })
    }, [formControls])

    const handleFieldsWithCheckboxChange = useCallback((fieldLabel, value, parentFieldLabel) => {
      const tempFormControls = { ...formControls }

      if (tempFormControls[parentFieldLabel].error) {
        tempFormControls[parentFieldLabel].error = ''
      }

      // tempFormControls[parentFieldLabel].children[fieldLabel].value = value

      console.log('check tempFormControls[parentFieldLabel].children[fieldLabel].value', tempFormControls[parentFieldLabel].children[fieldLabel].value)

      if (tempFormControls[parentFieldLabel].children[fieldLabel].value === 'checked') {
        tempFormControls[parentFieldLabel].children[fieldLabel].value = 'unchecked'
        tempFormControls[parentFieldLabel].isDisabled = true
      } else {
        tempFormControls[parentFieldLabel].children[fieldLabel].value = 'checked'
        tempFormControls[parentFieldLabel].isDisabled = false
      }

      console.log('check tempFormControls[parentFieldLabel]', tempFormControls[parentFieldLabel])

      setFormControls({ ...tempFormControls })
    }, [formControls])


    const handleMultiChipSelect = useCallback((fieldLabel, value) => {
      const tempFormControls = { ...formControls }
      tempFormControls[fieldLabel].value = value
      // console.log('select change handler called with value ', value)
      // if (typeof formControls[fieldLabel].onChange === 'function') {
      //   formControls[fieldLabel].onChange(fieldLabel, value, tempFormControls)
      //   return
      // }
      setFormControls({ ...tempFormControls })
    }, [formControls])






    const renderFormUiArrangemnet = uiArrangements => {
      return uiArrangements.map((fieldLabel, index) => {
        const uiControlElement = uiConfiguration.uiControls[fieldLabel]
        const formControlElement = formControls[fieldLabel]
        // console.log('srnf: formControls: ', formControls)
        // console.log('srnf: formControlElement: ', formControlElement)
        // console.log('srnf: fieldLabel: ', fieldLabel)
        if (!(typeof (formControlElement.isVisible) === 'undefined') && !formControlElement.isVisible) {
          return
        }
        if (uiControlElement.type === 'text-input') {
          // console.log('srnf: options for text')
          return (
            <CustomTextInput
              key={fieldLabel}
              label={uiControlElement.label}
              onValueChange={value => handleTextFieldChange(fieldLabel, value)}
              onSubmitEditing={(value) => uiConfiguration.onSubmit(fieldLabel, value)}
              value={formControlElement.value || null}
              error={formControlElement.error || null}
              keyboardType={uiControlElement.keyboardType}
              disabled={formControlElement.isDisabled || readOnly}
              showLeftIcon={uiControlElement.showLeftIcon || null}
              showRightIcon={uiControlElement.showRightIcon || null}
              iconOrAffixLeftCallback={uiControlElement.iconOrAffixLeftCallback || null}
              iconOrAffixRightCallback={uiControlElement.iconOrAffixRightCallback || null}
              onBlurPreProcessors={uiControlElement.onBlurPreProcessors || null}
              skipPlaceHolderPrefix={uiControlElement.skipPlaceHolderPrefix || false}
              isOptional={uiControlElement.isOptional || false}
              showTeleCode={uiControlElement.showTeleCode || false}
              // valueType={uiControlElement.valueType}
              // contextMenuHidden={formControlElement.contextMenuHidden}
              multiline={uiControlElement.multiline || false}
              secureTextEntry={uiControlElement.secureTextEntry}
              autoFocus={uiControlElement.autoFocus || false}
            />)
        } else if (uiControlElement.type === 'text-input-integer') {
          // console.log('srnf: options for text')
          return (
            <NewInput
              key={fieldLabel}
              label={uiControlElement.label}
              onValueChange={value => handleTextFieldChange(fieldLabel, value, uiControlElement.type)}
              onSubmitEditing={(value) => uiConfiguration.onSubmit(fieldLabel, value)}
              value={formControlElement.value || null}
              error={formControlElement.error || null}
              keyboardType='numeric'
              disabled={formControlElement.isDisabled || readOnly}
              valueType='integer'
              skipPlaceHolderPrefix={uiControlElement.skipPlaceHolderPrefix || false}
            />)
        } else if (uiControlElement.type === 'text-input-float') {
          // console.log('srnf: float: formControlElement.value', fieldLabel, formControlElement.value)
          return (
            <CustomTextInput
              key={fieldLabel}
              label={uiControlElement.label}
              onValueChange={value => handleTextFieldChange(fieldLabel, value)}
              onSubmitEditing={(value) => uiConfiguration.onSubmit(fieldLabel, value)/* , uiControlElement.type) */}
              value={formControlElement.value || null}
              error={formControlElement.error || null}
              keyboardType='numeric'
              disabled={formControlElement.isDisabled || readOnly}
              showLeftIcon={uiControlElement.showLeftIcon || null}
              showRightIcon={uiControlElement.showRightIcon || null}
              iconOrAffixLeftCallback={uiControlElement.iconOrAffixLeftCallback || null}
              iconOrAffixRightCallback={uiControlElement.iconOrAffixRightCallback || null}
              valueType='float'
              skipPlaceHolderPrefix={uiControlElement.skipPlaceHolderPrefix || false}
            />)
        } else if (uiControlElement.type === 'single-select') {
          // console.log('bi: oprions for singleselect')
          return (
            <Select
              key={fieldLabel}
              // theme={uiControlElement.theme}
              label={uiControlElement.label}
              labelKey='label'
              valueKey='value'
              options={formControlElement.options || []}
              onValueChange={value => handleSingeSelectChange(fieldLabel, value)}
              onSubmitEditing={(value) => uiConfiguration.onSubmit(fieldLabel, value)}
              value={formControlElement.value || ''}
              error={formControlElement.error || null}
              disabled={formControlElement.isDisabled || readOnly}
              skipPlaceHolderPrefix={uiControlElement.skipPlaceHolderPrefix || false}
            //selectBoxWrapperStyle={{height:40, paddingBottom:40, width:'100%'}}
            //buttonStyle={{ height: 48, borderRadius: 8, borderColor: colors.formBorderColor }}
            //placeholderStyle={{ fontSize: 14, color: colors.text3 }}
            />
          )
        } else if (uiControlElement.type === 'multi-select') {
          return (
            <NewSelect
              key={fieldLabel}
              // theme={uiControlElement.theme}
              label={uiControlElement.label}
              labelKey='label'
              valueKey='value'
              options={formControlElement.options || []}
              onValueChange={value => handleSingeSelectChange(fieldLabel, value)}
              onSubmitEditing={(value) => uiConfiguration.onSubmit(fieldLabel, value)}
              value={formControlElement.value || ''}
              error={formControlElement.error || null}
              disabled={formControlElement.isDisabled || readOnly}
              skipPlaceHolderPrefix={uiControlElement.skipPlaceHolderPrefix || false}
              multiple
            //selectBoxWrapperStyle={{height:40, paddingBottom:40, width:'100%'}}
            //buttonStyle={{ height: 48, borderRadius: 8, borderColor: colors.formBorderColor }}
            //placeholderStyle={{ fontSize: 14, color: colors.text3 }}
            />
          )
        } else if (uiControlElement.type === 'date') {
          // console.log('bi: oprions for date')
          return (
            <DatePicker
              key={fieldLabel}
              label={uiControlElement.label}
              onValueChange={value => handleSingeSelectChange(fieldLabel, value)}
              onSubmitEditing={(value) => uiConfiguration.onSubmit(fieldLabel, value)}
              value={formControlElement.value || null}
              error={formControlElement.error || null}
              maximumDate={formControlElement.maximumDate}
              disabled={formControlElement.isDisabled || readOnly}
            />
          )
        } else if (uiControlElement.type === 'checkbox-input') {
          return (
            <CheckBox
              key={fieldLabel}
              error={formControlElement.error || null}
              label={uiControlElement.label}
              value={formControlElement.value || false}
              disabled={formControlElement.isDisabled || readOnly}
              onValueChange={value => uiConfiguration.onSubmit(fieldLabel, value)}
            />
          )
        } else if (uiControlElement.type === 'multi-chip') {
          return (
            <View style={{ paddingBottom: formControlElement.error ? 15 : 0 }}>
              <View style={[genericStyles.flexDirectionRow, genericStyles.justifyContentSpaceBetween]}>
                <Chip
                key={fieldLabel}
                  error={formControlElement.error || null}
                  label={uiControlElement.label}
                  value={formControlElement.value || []}
                  options={formControlElement.options || []}
                  disabled={formControlElement.isDisabled || readOnly}
                  onValueChange={value => handleMultiChipSelect(fieldLabel, value)}
                  onSubmitEditing={(value) => uiConfiguration.onSubmit(fieldLabel, value)}
                />
              </View>
              {!!formControlElement.error && <Text style={{ color: colors.error, paddingBottom: 10 }}>{formControlElement.error}</Text>}
            </View>
          )
        } else if (uiControlElement.type === 'single-select-with-other') {
          // console.log('bi: oprions for singleselect')
          return (
            <>
              <Select
                key={fieldLabel}
                // theme={uiControlElement.theme}
                label={uiControlElement.label}
                labelKey='label'
                valueKey='value'
                options={formControlElement.options || []}
                onValueChange={value => handleSingeSelectWithOtherChange(fieldLabel, value)}
                onSubmitEditing={(value) => uiConfiguration.onSubmit(fieldLabel, value)}
                value={formControlElement.value || ''}
                error={formControlElement.error || null}
                disabled={formControlElement.isDisabled || readOnly}
                skipPlaceHolderPrefix={uiControlElement.skipPlaceHolderPrefix || false}
              />
              {
                Object.keys(uiControlElement.children).map((childElement, childIndex) => {
                  const uiControlElementOfChildren = uiControlElement.children[childElement]
                  const formControlElementOfChildren = formControlElement.children[childElement]
                  const childFieldLabel = uiControlElementOfChildren.name
                  const parentFieldLabel = fieldLabel
                  return (
                    <NewInput
                      key={uiControlElementOfChildren.name}
                      label={uiControlElementOfChildren.label}
                      onValueChange={value => handleTextFieldWithOtherChange(parentFieldLabel, childFieldLabel, value, uiControlElementOfChildren.type)}
                      onSubmitEditing={(value) => uiConfiguration.onSubmit(childFieldLabel, value, parentFieldLabel)}
                      value={formControlElementOfChildren.value || null}
                      error={formControlElementOfChildren.error || null}
                      keyboardType={formControlElementOfChildren.keyboardType}
                      disabled={formControlElementOfChildren.isDisabled || readOnly}
                      skipPlaceHolderPrefix={uiControlElement.skipPlaceHolderPrefix || false}
                    />
                  )
                })
              }
            </>
          )
        } else if (uiControlElement.type === 'text-input-with-checkbox') {
          // console.log('bi: oprions for singleselect')
          return (
            <View style={[genericStyles.paddingTopZero, genericStyles.paddingBottomZero, genericStyles.flexDirectionRow, genericStyles.alignItemsCenter]}>
              <View style={[{ width: '85%' }]}>
                <NewInput
                  key={fieldLabel}
                  label={uiControlElement.label}
                  onValueChange={value => handleTextFieldChange(fieldLabel, value)}
                  onSubmitEditing={(value) => uiConfiguration.onSubmit(fieldLabel, value)}
                  value={formControlElement.value || null}
                  error={formControlElement.error || null}
                  keyboardType={uiControlElement.keyboardType}
                  disabled={formControlElement.isDisabled || readOnly}
                  showLeftIcon={uiControlElement.showLeftIcon || null}
                  showRightIcon={uiControlElement.showRightIcon || null}
                  iconOrAffixLeftCallback={uiControlElement.iconOrAffixLeftCallback || null}
                  iconOrAffixRightCallback={uiControlElement.iconOrAffixRightCallback || null}
                  onBlurPreProcessors={uiControlElement.onBlurPreProcessors || null}
                />
              </View>
              <View style={[{ width: '15%', marginHorizontal: 10 }]}>
                {
                  Object.keys(uiControlElement.children).map((childElement, childIndex) => {
                    const uiControlElementOfChildren = uiControlElement.children[childElement]
                    const formControlElementOfChildren = formControlElement.children[childElement]
                    const childFieldLabel = uiControlElementOfChildren.name
                    const parentFieldLabel = fieldLabel
                    return (
                      <CheckBox
                        key={childIndex}
                        error={formControlElementOfChildren.error || null}
                        // label={uiControlElementOfChildren.label}
                        status={formControlElementOfChildren.value || 'checked'}
                        disabled={formControlElementOfChildren.isDisabled || readOnly}
                        onValueChange={value => handleFieldsWithCheckboxChange(childFieldLabel, value, parentFieldLabel)}
                      />
                    )
                  })
                }
              </View>
            </View>
          )
        } else if (uiControlElement.type === 'date-with-checkbox') {
          // console.log('bi: oprions for singleselect')
          return (
            <View style={[genericStyles.paddingTopZero, genericStyles.paddingBottomZero, genericStyles.flexDirectionRow, genericStyles.alignItemsCenter]}>
              <View style={[{ width: '85%' }]}>
                <DatePicker
                  key={fieldLabel}
                  label={uiControlElement.label}
                  onValueChange={value => handleSingeSelectChange(fieldLabel, value)}
                  onSubmitEditing={(value) => uiConfiguration.onSubmit(fieldLabel, value)}
                  value={formControlElement.value || null}
                  error={formControlElement.error || null}
                  maximumDate={formControlElement.maximumDate}
                  disabled={formControlElement.isDisabled || readOnly}
                />
              </View>
              <View style={[{ width: '15%', marginHorizontal: 10 }]}>
                {
                  Object.keys(uiControlElement.children).map((childElement, childIndex) => {
                    const uiControlElementOfChildren = uiControlElement.children[childElement]
                    const formControlElementOfChildren = formControlElement.children[childElement]
                    const childFieldLabel = uiControlElementOfChildren.name
                    const parentFieldLabel = fieldLabel
                    return (
                      <CheckBox
                        key={childIndex}
                        error={formControlElementOfChildren.error || null}
                        status={formControlElementOfChildren.value || 'checked'}
                        disabled={formControlElementOfChildren.isDisabled || readOnly}
                        onValueChange={value => handleFieldsWithCheckboxChange(childFieldLabel, value, parentFieldLabel)}
                      />
                    )
                  })
                }
              </View>
            </View>
          )
        } else if (uiControlElement.type === 'text-input-rupee-float') {
          return (
            <NewInput
              key={fieldLabel}
              label={uiControlElement.label}
              onValueChange={value => handleTextFieldChange(fieldLabel, value)}
              onSubmitEditing={(value) => uiConfiguration.onSubmit(fieldLabel, value)/* , uiControlElement.type) */}
              value={formControlElement.value || null}
              error={formControlElement.error || null}
              keyboardType='numeric'
              disabled={formControlElement.isDisabled || readOnly}
              showLeftIcon
              showRightIcon={uiControlElement.showRightIcon || null}
              iconOrAffixLeftCallback={() => { return (<TextInput.Affix text='₹' />) }}
              iconOrAffixRightCallback={uiControlElement.iconOrAffixRightCallback || null}
              valueType='float'
              skipPlaceHolderPrefix={uiControlElement.skipPlaceHolderPrefix || false}
            />)
        } else if (uiControlElement.type === 'radio-input') {
          // console.log('srnf: options for text')
          return (
            <View style={{ paddingBottom: formControlElement.error ? 15 : 0 }}>
              <View style={[genericStyles.flexDirectionRow, genericStyles.justifyContentSpaceBetween, { paddingBottom: formControlElement.error ? 0 : 15 }]}>
                <RadioButton
                  key={fieldLabel}
                  options={formControlElement.options}
                  //onValueChange={value => handleRadioButtonChange(fieldLabel, value)}
                  onValueChange={(value) => uiConfiguration.onSubmit(fieldLabel, value)}
                  label={uiControlElement.name}
                  value={formControlElement.value || null}
                />
              </View>
              {!!formControlElement.error && <Text style={{ color: colors.error }}>{formControlElement.error}</Text>}
            </View>

          )
        }
        return <Text key={fieldLabel} style={{ color: 'black' }}> ERROR &gt; Type Not Specified For Field: {uiControlElement.label} </Text>
      }
      )

    }

    return (
      <ScrollView style={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View style={{ paddingTop: 10 }}>
          {
            uiConfiguration && uiConfiguration.sectionArrangements && uiConfiguration.sectionArrangements.map((section, index) => {
              return (
                <View key={index}>
                  {
                    section.sectionTitle ? (
                      <View style={{ paddingBottom: 20, paddingTop: 30 }}>
                        <Text style={{ fontFamily: FontFamily.ManropeSemiBold, fontSize: 16, color: Colors.primaryText }}>{section.sectionTitle}</Text>
                      </View>
                    ) : null
                  }
                  {
                    renderFormUiArrangemnet(section.uiArrangements)
                  }
                </View>
              )
            })
          }
          {
            uiConfiguration && uiConfiguration.uiArrangements && renderFormUiArrangemnet(uiConfiguration.uiArrangements)
          }
        </View>
      </ScrollView>
    )
  } catch (error) {
    console.log('check error within samaaru react form', error)
    return (
      <ScrollView style={{ flexGrow: 1 }}>
        <View style={[genericStyles.contentContainer, commonStyles.marginColumnSibling, genericStyles.paddingTopZero, genericStyles.paddingBottomZero]}>
          <Text style={{ color: 'black' }}> ERROR: Unexpected Error Occured </Text>
        </View>
      </ScrollView>
    )
  }
}

export default SamaaruReactNativeForm
