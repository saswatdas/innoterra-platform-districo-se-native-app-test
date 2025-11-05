import React, { useState, useCallback, useEffect } from 'react'
import {
  Text, TouchableOpacity, Dimensions, StyleSheet,
  View, VirtualizedList
} from 'react-native'
import Modal, { ModalContent, SlideAnimation } from 'react-native-modals'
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
  console.log('NewSelect: init multiple', multiple, value, options)
  const [modalStatus, setModalStatus] = useState(false)
  const [selectOptions, setSelectOptions] = useState(options)
  const toggleModal = useCallback(() => setModalStatus(status => !status))

  useEffect(() => {
    setSelectOptions(options)
  }, [options])

  const onValueSelect = useCallback((val) => {
    try {
      if (multiple) {
        const oldValues = value && [...value] || []
        oldValues.push(val)
        onValueChange(oldValues)
        onSubmitEditing(oldValues)
      } else {
        onValueChange(val)
        onSubmitEditing(val)
      }
      setModalStatus(false)
    } catch (error) {
      console.log('NewSelect: error in Select onValueSelect')
    }
  })

  const handleRemove = (val) => {
    try {
      const oldValues = [...value]
      oldValues.splice(oldValues.indexOf(val), 1)
      onValueChange(oldValues)
      onSubmitEditing(oldValues)
    } catch (error) {
      console.log('NewSelect: error in Select handleRemove')
    }
  }

  const hasMultipleValue = () => {
    try {
      return !!multiple && !!value && value.length > 0
    } catch (error) {
      console.log('NewSelect: error in Select hasMultipeValue')
    }
  }

  const hasValue = () => {
    try {
      if (multiple) {
        return !!value && value.length > 0
      } else {
        return !!value
      }
    } catch (error) {
      console.log('NewSelect: error in Select hasValue')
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
  const finalLabel = placeholder || skipPlaceHolderPrefix ? label : `Select ${label}`

  const renderOption = ({ item }) => {
    try {
      let isSelected = false
      if (multiple) {
        isSelected = value && value.indexOf && value.indexOf(item[valueKey]) >= 0
      } else {
        isSelected = item[valueKey] == value
      }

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
        />
      )
    } catch (error) {
      console.log('NewSelect: error in Select renderOption')
    }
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
        </ModalContent>
      </Modal>
    </View>
  )
}

const SelectItem = ({ label, value, onValueSelect, disabled = false, theme, option, isSelected = false, ...restProps }) => {
  try {
    const onValueChange = useCallback(() => onValueSelect(value), [value])
    const color = theme.colors.white // (disabled || isSelected)  //? theme.colors.primary : theme.colors.white
    return (
      <TouchableOpacity
        disabled={disabled || isSelected}
        activeOpacity={0.6}
        onPress={onValueChange}
        style={pickerStyles.pickerItem}
      >
        {/* <Text style={[pickerStyles.pickerItemText, { color }, option.style && option.style]}>{label || ''}</Text> */}
        <Text style={{ color }}>{isSelected ? '✔' : ''}</Text>
      </TouchableOpacity>
    )
  } catch (error) {
    console.log('NewSelect: error in Select SelectItem', error)
  }
}

const Chips = ({ values = [], handleRemove, options = [], labelKey, valueKey, disabled }) => {
  try {
    console.log('NewSelect: Chips:', values, options)
    if (!values || values.length == 0 || !options || options.length == 0) return null
    return (
      <View style={pickerStyles.chipContainer}>
        {
          values.map(value => {
            if (!value) return null
            const selectedOption = options.find(o => o[valueKey] == value)
            return (
              <View key={value} style={pickerStyles.chipBox}>
                <Text style={pickerStyles.chipText}>{selectedOption[labelKey]}</Text>
                <TouchableOpacity
                  style={pickerStyles.chip}
                  onPress={() => handleRemove(value)}
                  disabled={disabled}
                >
                  <Text style={{ color: 'white', fontSize: 14 }}>✕</Text>
                </TouchableOpacity>
              </View>
            )
          })
        }
      </View>
    )
  } catch (error) {
    console.log('NewSelect: error in Select Chips', error)
  }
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
      minHeight: 60,
      paddingTop: multipleValue ? 10 : 0,
      paddingLeft: multipleValue ? 10 : 0,
      backgroundColor: 'transparent',
      borderWidth: error ? 2 : 1,
      borderColor: disabled ? theme.colors.disabled : theme.colors.placeholder,
      borderRadius: 2
    }
  },
  placeholder: (value, theme, disabled) => {
    return {
      fontSize: 18,
      color: value ? (disabled ? theme.colors.disabled : theme.colors.primary) : (disabled ? theme.colors.disabled : theme.colors.placeholder),
      maxHeight: 50,
      padding: 10,
      maxWidth: '90%'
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
      color: theme.colors.white,
      fontSize: 18,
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
    paddingHorizontal: 5
  },
  pickerItem: {
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  pickerItemText: {
    fontSize: 18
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
    height: 40,
    borderRadius: 20,
    paddingHorizontal: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 4,
    marginBottom: 5
  },
  chipText: {
    fontSize: 16,
    color: 'black'
  },
  chip: {
    backgroundColor: '#bdbdbd',
    borderColor: 'transparent',
    borderWidth: 1,
    width: 25,
    height: 25,
    borderRadius: 12.0,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    marginLeft: 16
  }
})

export default withTheme(NewSelect)
