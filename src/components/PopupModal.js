import React from "react"
import { View, StyleSheet, TouchableOpacity, Text, Dimensions } from "react-native"
import Modal, { BottomModal, ModalContent, ModalTitle } from 'react-native-modals'

import { Colors, FontFamily } from "../config/constants"
import SvgImageViewer from "./sub_components/SvgImageViewer"

const window = Dimensions.get('window');
const screenHeight = window.height;
const screenWidth = window.width;


const PopupModal = (props) => {

    const {
        showHalfModal,
        setShowHalfModal,
        options,
        onPressOption
    } = props

    const getHeight = () => {
        if (options.length > 6 ) {
            return 270
        } else if (options.length > 3 ) {
            return 200
        } else {
           return 130
        }
    }

    return (
        <View>
            <BottomModal
                visible={showHalfModal}
                onTouchOutside={() => setShowHalfModal(false)}
                width={1}
                onSwipeOut={() => setShowHalfModal(false)}
                height={options && options.length ? getHeight() : 0.4}
            >
                <ModalContent style={{ flex: 1, backgroundColor: 'fff' }}>
                  
                        <View style={{ flexDirection: "row",  flexWrap: 'wrap', alignItems:'flex-start', }}>
                            {
                                options.map((item, index) => {
                                    return (
                                        <TouchableOpacity style={{  width:'33.333%', alignItems:'center', paddingTop:20 }} key={index} onPress={() => onPressOption(item.name)}>
                                            {
                                                item.icon ? (
                                                    <SvgImageViewer LocalIcon={item.icon} height={25} width={25} />
                                                ) : null
                                            }
                                            <Text style={styles.textStyle}> {item.label}</Text>
                                        </TouchableOpacity>
                                    )
                                })
                            }
                        </View>
                  
                </ModalContent>
            </BottomModal>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.primaryText,
    },
    buttonLayoutStyle: {
        width: 120,
        height: 35,
        backgroundColor: Colors.primaryHappyBlue6,
    },
    textStyle: {
        paddingTop: 10,
        fontFamily: FontFamily.Manrope,
        color: Colors.primaryText,
        lineHeight: 15,
        fontSize: 12,
    },
    marginBottomStyle: {
        marginBottom: 12,
        marginTop: 20,
    },
    actionButtonIcon: {
        fontSize: 20,
        height: 22,
        color: "white",
        borderColor: "#3498db",
    },
    filterView: {
        marginTop: 20,
    },
    AllViewbuttonLayoutStyle: {
        height: 35,
        width: 120,
        backgroundColor: Colors.primaryHappyBlue6,
    },
})

export default PopupModal