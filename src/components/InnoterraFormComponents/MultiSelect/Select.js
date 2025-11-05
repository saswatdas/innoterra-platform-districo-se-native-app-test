import React, { useState, useCallback, useEffect } from 'react'
import {
  Text, TouchableOpacity, Dimensions, StyleSheet,
  // ScrollView,
  View, VirtualizedList
} from 'react-native'
import Modal, { ModalContent, SlideAnimation } from 'react-native-modals'
//import { withTheme } from '../../../theme'
import { withTheme } from 'react-native-paper'

const DEVICE_HEIGHT = Dimensions.get('window').height
const DEVICE_WIDTH = Dimensions.get('window').width
const MAX_HEIGHT = DEVICE_HEIGHT - 60

const NewSelect = ({
  placeholder = '',
  buttonStyle,
  selectWrapperStyle,
  onValueChange = () => { },
  options = [],
  disabled,
  theme,
  placeholderStyle,
  label,
  error,
  errorStyle,
  labelStyle,
  value = '',
  databaseValue,
  materialSelect = true,
  labelKey = 'global_status_name',
  valueKey = 'mst_global_status_sid',
  selectBoxWrapperStyle,
  skipPlaceHolderPrefix,
  multiple = false,
  onSubmitEditing = () => { }
}) => {
  const [modalStatus, setModalStatus] = useState(false)
  const [selectOptions, setSelectOptions] = useState(options)
  const toggleModal = useCallback(() => setModalStatus(status => !status))
  const [tempSelectedValues, setTempSelectedValues] = useState(value || [])

  useEffect(() => {
    setSelectOptions(options)
  }, [options])


  const onValueSelect = useCallback(
    (val) => {
      if (multiple) {
        const oldValues = Array.isArray(value) ? [...value] : [];
        oldValues.push(val)
        onValueChange(oldValues);
        onSubmitEditing(oldValues);
      } else {
        onValueChange(val);
        onSubmitEditing(val);
        setModalStatus(false);
      }
    })

  const toggleTempSelection = (val) => {
    const selected = [...tempSelectedValues]
    const index = selected.indexOf(val)
    if (index > -1) {
      selected.splice(index, 1)
    } else {
      selected.push(val)
    }
    setTempSelectedValues(selected)
  }

  const handleRemove = (val) => {
    const oldValues = [...value]
    oldValues.splice(oldValues.indexOf(val), 1)
    onValueChange(oldValues)
    onSubmitEditing(oldValues)
  }

  const hasMultipleValue = () => {
    return !!multiple && !!value && value.length > 0
  }

  const hasValue = () => {
    if (multiple) {
      return !!value && value.length > 0
    } else {
      return !!value
    }
  }

  const baseStyles = StyleSheet.flatten([
    dynamicStyles.button(theme, disabled, error, hasMultipleValue()),
    buttonStyle,
    !!error && dynamicStyles.errorWrapper(theme)
  ])
  const finalPlaceholderStyle = StyleSheet.flatten([dynamicStyles.placeholder(hasValue(), theme, disabled), placeholderStyle])
  const selectModalStyle = StyleSheet.flatten([pickerStyles.modalContent, dynamicStyles.modalBackColor(theme), selectWrapperStyle])
  const selectBoxStyle = StyleSheet.flatten([{ marginBottom: 20 }, selectBoxWrapperStyle])
  const finalErrorStyle = StyleSheet.flatten([dynamicStyles.error(theme), errorStyle])

  let labelStyleName = 'label'
  if (materialSelect) {
    labelStyleName = value ? 'labelWithBack' : 'label'
  }

  const finalLabelStyle = StyleSheet.flatten([dynamicStyles[labelStyleName](theme, error, disabled), labelStyle])

  if (value) {
    selectOptions.forEach(option => {
      if (option[valueKey] == value) {
        placeholder = option[labelKey]
      }
    })
  }
  const finalLabel = placeholder || (skipPlaceHolderPrefix ? label : `Select ${label}`)

  const renderOption = ({ item }) => {
    let isSelected = false
    const selectedValues = multiple ? tempSelectedValues.map(v => typeof v === 'object' ? v[valueKey] : v) : [value]
    isSelected = selectedValues.includes(item[valueKey])

    return (
      <SelectItem
        disabled={item.disabled}
        key={item[labelKey] + item[valueKey]}
        value={item[valueKey]}
        selectedValue={value}
        label={item[labelKey]}
        onValueSelect={onValueSelect}
        option={item}
        theme={theme}
        isSelected={isSelected}
        toggleTempSelection={toggleTempSelection} // Pass it here
      />
    )
  }

  return (
    <View style={selectBoxStyle}>
      {
        (
          !materialSelect ||
          !!placeholder ||
          (!!multiple && !!value && value.length > 0)
        )
          ? (
            <Text numberOfLines={1} ellipsizeMode='tail' style={finalLabelStyle}>
              {label}
            </Text>
          )
          : null
      }

      <TouchableOpacity style={baseStyles} disabled={disabled} activeOpacity={0.6} onPress={toggleModal}>
        {
          !!multiple && value && value.length > 0
            ? (
              <Chips
                options={selectOptions}
                values={value}
                handleRemove={handleRemove}
                labelKey={labelKey}
                valueKey={valueKey}
                disabled={disabled}
              />
            )
            : <Text numberOfLines={1} ellipsizeMode='tail' style={finalPlaceholderStyle}>{finalLabel}</Text>
        }
        <Text style={finalPlaceholderStyle}>▼</Text>
      </TouchableOpacity>

      {!!error && <Text style={finalErrorStyle}>{error}</Text>}

      <Modal
        visible={modalStatus}
        modalAnimation={new SlideAnimation({
          slideFrom: 'bottom'
        })}
        onTouchOutside={() => {
          setModalStatus(false)
        }}
        rounded={false}
        onHardwareBackPress={() => {
          setModalStatus(false)
          return true
        }}
      >
        <ModalContent style={selectModalStyle}>
          <VirtualizedList
            data={selectOptions}
            renderItem={renderOption}
            getItemCount={() => selectOptions.length}
            getItem={(data, index) => data[index]}
            keyExtractor={item => item[valueKey] + item[labelKey]}
            contentContainerStyle={(!selectOptions || !selectOptions.length) && pickerStyles.scrollContainer}
            ListEmptyComponent={() => {
              return (
                <Text style={pickerStyles.noDataAvailable}>
                  No Data available to select.
                </Text>
              )
            }}
          />
          <View style={pickerStyles.modalFooter}>
            <TouchableOpacity onPress={() => {
              setTempSelectedValues(value)
              setModalStatus(false)
              }}>
              <Text style={pickerStyles.footerText}>CLOSE</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => {
              onValueChange(tempSelectedValues)
              onSubmitEditing(tempSelectedValues)
              setModalStatus(false)
            }}>
              <Text style={pickerStyles.footerText}>OK</Text>
            </TouchableOpacity>
          </View>
        </ModalContent>
      </Modal>
    </View>
  )
}

const SelectItem = ({ label, value, onValueSelect, disabled = false, theme, option, isSelected = false, toggleTempSelection, ...restProps }) => {
  //const onValueChange = useCallback(() => onValueSelect(value), [value])
  const color = (disabled || isSelected) ? "#00bfa5" : theme.colors.white
  return (
    <TouchableOpacity
      disabled={disabled}
      activeOpacity={0.6}
      onPress={() => toggleTempSelection(value)}
      style={pickerStyles.pickerItem}
    >
      <Text style={[pickerStyles.pickerItemText, { color }, option.style && option.style]}>{label || ''}</Text>
      <Text style={{ color }}>{isSelected ? '✔' : ''}</Text>
    </TouchableOpacity>
  )
}

const Chips = ({ values = [], handleRemove, options = [], labelKey, valueKey, disabled }) => {
  if (!values || values.length == 0) return null
  return (
    <View style={pickerStyles.chipContainer}>
      {
        values.map(value => {
          if (!value) return null
          const selectedOption = options.find(o => o[valueKey] == value)
          return (
            <View key={value} style={pickerStyles.chipBox}>
              <Text style={pickerStyles.chipText}>{selectedOption && selectedOption[labelKey]}</Text>
              {/* <TouchableOpacity
                style={pickerStyles.chip}
                onPress={() => handleRemove(value)}
                disabled={disabled}
              >
                <Text style={{ color: 'white', fontSize: 14 }}>✕</Text>
              </TouchableOpacity> */}
            </View>
          )
        })
      }
    </View>
  )
}

const dynamicStyles = {
  errorWrapper: (theme) => {
    return {
      borderColor: theme.colors.error
    }
  },
  button: (theme, disabled, error, multipleValue) => {
    return {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      height: 'auto',
      minHeight: 48,
      paddingTop: multipleValue ? 10 : 0,
      paddingLeft: multipleValue ? 10 : 0,
      backgroundColor: 'transparent',
      borderWidth: error ? 2 : 1,
      borderColor: disabled ? theme.colors.disabled : theme.colors.border,
      borderRadius: 8
    }
  },
  placeholder: (value, theme, disabled) => {
    return {
      ...theme.fonts.textInput,
      fontSize: theme.fonts.fontSizeM,
      fontFamily: theme.fonts.fontFamilySemiBold,
      color: value ? (disabled ? theme.colors.disabled : theme.colors.text) : (disabled ? theme.colors.disabled : theme.colors.placeholder),
      maxHeight: 50,
      padding: 10,
      maxWidth: '90%',
    }
  },
  modalBackColor: (theme) => {
    return {
      backgroundColor: theme.colors.black
    }
  },
  error: (theme) => {
    return {
      color: theme.colors.error
      // fontSize: 18
    }
  },
  label: (theme) => {
    return {
      color: theme.colors.black,
      fontSize: 16,
      marginBottom: 5
    }
  },
  labelWithBack: (theme, error, disabled) => {
    return {
      color: error ? theme.colors.error : disabled ? theme.colors.disabled : theme.colors.placeholder,
      fontSize: 12,
      marginBottom: 5,
      position: 'absolute',
      top: -10,
      left: 10,
      backgroundColor: 'white',
      zIndex: 9999,
      padding: 2,
      paddingHorizontal: 5
    }
  }
}

const pickerStyles = StyleSheet.create({
  modalContent: {
    maxHeight: MAX_HEIGHT,
    width: DEVICE_WIDTH - 50,
    paddingVertical: 5,
    paddingHorizontal: 5,
    backgroundColor: 'white'
  },
  pickerItem: {
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  pickerItemText: {
    fontSize: 16
  },
  noDataAvailable: {
    fontSize: 18,
    color: 'white',
    textAlign: 'center',
    textAlignVertical: 'center',
    alignSelf: 'center'
  },
  scrollContainer: {
    minHeight: 100,
    justifyContent: 'center',
    alignItems: 'center'
  },
  chipContainer: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 15,
    marginTop: 5
  },
  chipBox: {
    backgroundColor: '#e0e0e0',
    borderColor: 'transparent',
    borderWidth: 1,
    height: 30,
    borderRadius: 20,
    paddingHorizontal: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 4,
    marginBottom: 5
  },
  chipText: {
    fontSize: 12,
    color: 'black'
  },
  chip: {
    backgroundColor: '#bdbdbd',
    borderColor: 'transparent',
    borderWidth: 1,
    width: 20,
    height: 20,
    borderRadius: 12.0,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    marginLeft: 16
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 10,
    justifyContent: 'space-between',
  },
  iconBox: {
    width: 12,
    height: 12,
    borderRadius: 2,
    backgroundColor: 'gray', // Replace with dynamic color if needed
    marginRight: 10
  },
  optionText: {
    flex: 1,
    fontSize: 16,
    marginLeft: 10
  },
  checkbox: {
    fontSize: 18,
    color: '#00bfa5'
  },
  modalFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    padding: 20,
    paddingHorizontal: 20
  },
  footerText: {
    paddingHorizontal: 15,
    fontSize: 16,
    color: '#00bfa5',
    fontWeight: 'bold'
  }
})

export default withTheme(NewSelect)
