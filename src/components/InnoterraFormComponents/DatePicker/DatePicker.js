import React, { useState, useEffect } from 'react'
import {
  Modal,
  View,
  Platform,
  DatePickerIOS,
  DatePickerAndroid,
  StyleSheet,
  TouchableOpacity,
  Text
} from 'react-native'
import AntDesign from 'react-native-vector-icons/AntDesign'
//import { withTheme } from './../theme'

const dateFormatter = (date) => {
  return [date.getDate(), date.getMonth() + 1, date.getFullYear()].join('/')
}
const DatePicker = ({
  disabled = false,
  error = false,
  defaultDate = new Date(),
  animationType, // from react-native Modal
  maximumDate,
  minimumDate,
  modalTransparent,
  onValueChange = () => { },
  wrapperStyle,
  theme,
  errorStyle,
  labelStyle,
  inputStyle,
  value,
  databaseValue,
  label = dateFormatter(new Date()),
  onSubmitEditing = () => { },
  applyFormatter = dateFormatter,
  androidMode = 'default',
  materialSelect = true
}) => {
  const [showModal, setShowModal] = useState(false)
  const [chosenDate, setChosenDate] = useState(value)

  useEffect(() => {
    setChosenDate(value)
  }, [value])

  const showDatePicker = () => {
    if (Platform.OS === 'android') {
      openAndroidDatePicker()
    } else {
      setShowModal(true)
    }
  }

  const openAndroidDatePicker = async () => {
    try {
      const newDate = await DatePickerAndroid.open({
        date: chosenDate || defaultDate,
        minDate: minimumDate,
        maxDate: maximumDate,
        mode: androidMode
      })
      const { action, year, month, day } = newDate
      if (action === 'dateSetAction') {
        const selectedDate = new Date(year, month, day)
        handleDateChange(selectedDate)
      }
    } catch ({ code, message }) {
      console.warn('Cannot open date picker', message)
    }
  }

  const handleDateChange = (date) => {
    setChosenDate(date)
    if (databaseValue) {
      if (databaseValue !== date) {
        onValueChange(date)
        onSubmitEditing(date)
      }
    } else {
      onValueChange(date)
      onSubmitEditing(date)
    }
  }
  const getStyle = {
    inputContainer: (error, theme) => {
      return {
        borderColor: error ? theme.colors.error : (disabled ? theme.colors.disabled : theme.colors.primary),
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderWidth: error ? 2 : 1,
        borderRadius: 2,
        paddingHorizontal: 15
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
        fontSize: 18,
        marginBottom: 5
      }
    },
    labelWithBack: (theme, error) => {
      return {
        color: error ? theme.colors.error : disabled ? theme.colors.disabled : theme.colors.placeholder,
        fontSize: 12,
        marginBottom: 5,
        position: 'absolute',
        top: -11,
        left: 10,
        backgroundColor: 'white',
        zIndex: 9999,
        padding: 2,
        maxWidth: '90%'
      }
    },
    disabled: (theme) => {
      return {
        backgroundColor: theme.colors.background
      }
    },
    input: (value, theme) => {
      return {
        height: 60,
        fontSize: 18,
        textAlignVertical: 'center',
        color: disabled ? theme.colors.disabled : theme.colors.primary,
        maxWidth: '90%'
      }
    }
  }
  const finalWrapperStyle = StyleSheet.flatten([getStyle.inputContainer(error, theme), disabled && getStyle.disabled(theme), wrapperStyle])
  const finalErrorStyle = StyleSheet.flatten([getStyle.error(theme), errorStyle])
  const finalInputStyle = StyleSheet.flatten([getStyle.input(chosenDate, theme), inputStyle])

  let labelStyleName = 'label'
  if (materialSelect) {
    labelStyleName = chosenDate ? 'labelWithBack' : 'label'
  }
  const finalLabelStyle = StyleSheet.flatten([getStyle[labelStyleName](theme, error), labelStyle])

  return (
    <View>
      {
        (!materialSelect || !!chosenDate) &&
          <Text numberOfLines={1} ellipsizeMode='tail' style={finalLabelStyle}>{label}</Text>
      }
      <View style={{ marginBottom: 20 }}>
        <TouchableOpacity style={finalWrapperStyle} onPress={showDatePicker} disabled={disabled}>
          <Text style={finalInputStyle} numberOfLines={1} ellipsizeMode='tail'>
            {chosenDate ? applyFormatter(chosenDate) : `Select ${label}`}
          </Text>
          <AntDesign
            name='calendar'
            color={disabled ? theme.colors.disabled : theme.colors.primary}
            size={20}
          />
        </TouchableOpacity>
        {!!error && <Text style={finalErrorStyle}>{error}</Text>}
      </View>
      <View>
        <Modal
          supportedOrientations={['portrait', 'landscape']}
          animationType={animationType}
          transparent={modalTransparent} // from api
          visible={showModal}
          onRequestClose={() => { }}
        >
          <Text
            onPress={() => setShowModal(false)}
            style={{
              backgroundColor: theme.colors.backgroundColor,
              flex: 1
            }}
          />
          <DatePickerIOS
            date={chosenDate}
            onDateChange={handleDateChange}
            minimumDate={minimumDate}
            maximumDate={maximumDate}
            mode='date'
          />
        </Modal>
      </View>
    </View>
  )
}

export default DatePicker  //withTheme(DatePicker)
