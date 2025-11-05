import React, { useRef, useState, useEffect } from 'react';
import { View, TextInput, StyleSheet, Keyboard } from 'react-native';
import { Colors, FontFamily } from "../../config/constants";

const CustomOTPInput = ({ length, value, onChange }) => {
    const inputs = useRef([]);

    const focusNext = (index, text) => {
        if (index < length - 1 && text) {
            inputs.current[index + 1].focus();
        }
        if (index === length - 1 && text) {
            Keyboard.dismiss(); // Dismiss keyboard when last digit is entered
        }
    };

    const focusPrev = (index, key) => {
        if (index > 0 && key === 'Backspace') {
            inputs.current[index - 1].focus();
        }
    };

    return (
        <View style={styles.otpContainer}>
            {Array(length).fill(0).map((_, index) => (
                <TextInput
                    key={index}
                    ref={ref => inputs.current[index] = ref}
                    style={styles.underlineStyleBase}
                    keyboardType="number-pad"
                    maxLength={1}
                    onChangeText={text => {
                        const newValue = value.split('');
                        newValue[index] = text;
                        onChange(newValue.join(''));
                        focusNext(index, text);
                    }}
                    onKeyPress={({ nativeEvent: { key } }) => focusPrev(index, key)}
                    value={value[index] || ''}
                />
            ))}
        </View>
    );
}

export default CustomOTPInput

const styles = StyleSheet.create({
  otpContainer: {
    width: '100%',
    backgroundColor: Colors.white100,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 32,
    flexDirection: 'row', // Added for custom OTP input
  },
  
  // For the OTP input fields
  underlineStyleBase: {
    width: 45, // Increased width for better touch area
    height: 50,
    borderBottomWidth: 2,
    borderBottomColor: Colors.primaryFarmlinkGreen,
    fontSize: 24,
    color: Colors.primaryFarmlinkGreen,
    textAlign: 'center',
    marginHorizontal: 5, // Added horizontal margin
    backgroundColor: 'white',
    borderRadius: 8, // Added rounded corners
  },
  
  underlineStyleHighLighted: {
    borderBottomColor: Colors.primaryFarmlinkGreenDark,
    backgroundColor: '#f5f5f5', // Light background when focused
    borderRadius: 8,
  },

  // For the custom OTP input version
  otpInput: {
    width: 45,
    height: 50,
    borderWidth: 1,
    borderColor: Colors.primaryFarmlinkGreen,
    borderRadius: 8,
    fontSize: 24,
    color: Colors.primaryFarmlinkGreen,
    textAlign: 'center',
    marginHorizontal: 5,
    backgroundColor: 'white',
  },
  
  // ... keep your other existing styles ...
});