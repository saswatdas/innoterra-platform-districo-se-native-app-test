import React, { useEffect, useRef, useState } from 'react'
import { useDispatch } from 'react-redux'

import { View, StyleSheet, TouchableOpacity, Dimensions, TextInput, FlatList, Text, Modal } from 'react-native'
// import Modal from 'react-native-modals'

import Button from '../sub_components/Button'
import SvgImageViewer from './SvgImageViewer'

import { Colors, FontFamily } from '../../config/constants'
import { commonStyles } from "../../config/styles"

import Search from '../../assets/svg/search.svg'
import SearchGreen from '../../assets/svg/searchGreen.svg'
import Back from '../../assets/svg/backGreen.svg'
import CrossBack from '../../assets/svg/back_cross.svg'
import LoadingIndicator from '../sub_components/LoadingIndicator'

import { clearSearchData } from '../../store/slices/productSlice'
import {toastAndroid} from '../../utils/general'


const { height, width } = Dimensions.get('window')

const SearchBar = (props) => {

    const {
        searchPlaceholderText,
        apiFunction,
        searchInputStyle,
        searchTextStyle,
        searchData,
        setSearchData,
        onClickAction,
        searchLoading = false,
        isproductListing = false
    } = props

    let inputRef = useRef()
    const dispatch = useDispatch()


    const [input, setInput] = useState('')
    const [showModal, setShowModal] = useState(false)
    const [submitted, setSubmitted] = useState(false)


    const finalSearchInputStyle = StyleSheet.flatten([commonStyles.searchButton, searchInputStyle])
    const finalSearchTextStyle = StyleSheet.flatten([commonStyles.searchButtonText, searchTextStyle])


    useEffect(() => {
        setInput('')
        const timeout = setTimeout(() => {
            inputRef.current?.blur()
            inputRef.current?.focus()
        }, 100)
        return () => clearTimeout(timeout)
    }, [])


    const handleOnSubmit = () => {
        setSubmitted(true)
        if (apiFunction) {
            apiFunction(input)
        }
    }

    const clearSearchText = () => {
        setInput('')
        setSubmitted(false)
        if (isproductListing){
            dispatch(clearSearchData())
        } else {
            setSearchData([])
        }
    }




    const handleChange = (value) => {

        if (value === ''){
            clearSearchText()
            // setInput(value)
            // if (isproductListing){
            //     dispatch(clearSearchData())
            // } else {
            //     setSearchData([])
            // }

        } else {
            setInput(value)
        }
        
        //console.log('value', value)
        // if (value && value.length >= 3) {
        //     if (apiFunction) {
        //         apiFunction(value)
        //     }
        // } else if (value && value.length === 0) {
        //     if (apiFunction) {
        //         apiFunction(value)
        //     }
        // }
    }

    const onPressCard = (item) => {
        if(item.segmentType && item.segmentType === "Deactivated"){
            toastAndroid("Customer is Deactivated, Please contact admin")
            return
        }
        if (onClickAction) {
            onClickAction(item)
        }
        setInput('')
        setSubmitted(false)
        setShowModal(false)
    }


    const getSearchName = (item) => {
        if (item.orderId) {
            return item.storeName + ' - ' + item.orderId
        } else {
            return item.storeName + ' - ' + item.businessPhoneNumber
        }
    }

    const SearchResult = ({ item }) => {
        //console.log('item ---------------------->', item)
        return (
            <TouchableOpacity onPress={() => onPressCard(item)} style={{ flexDirection: 'row', paddingVertical: 12, margin: 5 }}>
                <SvgImageViewer LocalIcon={Search} height={15} width={15} />
                {
                    isproductListing ? <Text style={styles.text}>{item.productName + ' - ' + item.sellerName}</Text> : (

                        <View>
                            <Text style={styles.text}>{getSearchName(item)}</Text>
                            {
                               !item.orderId && <Text style={styles.text}>Segment Type: {item.segmentType}</Text>
                            }
                        </View>
                        
                    ) 
                }
            </TouchableOpacity>
        )
    }

    const onRequestClose = () => {
        clearSearchText()
        setShowModal(false)
    }

    return (
        <View>
            <Button
                onPress={() => { setShowModal(true) }}
                buttonText={searchPlaceholderText}
                buttonStyle={finalSearchInputStyle}
                textStyle={finalSearchTextStyle}
                LocalIcon={isproductListing ? SearchGreen :Search}
                flexStart={true}
                width={18}
                height={18}
            />
            <Modal visible={showModal} onRequestClose={onRequestClose} onShow={() => {
                setTimeout(() => {
                    inputRef.blur();
                    inputRef.focus();
                }, 100);
            }} >
                <View style={styles.modal}>
                    <View style={[styles.inputWrapper]}>
                        <View style={{ paddingLeft: 8, paddingTop: 12, paddingBottom: 12, paddingRight: 4 }}>
                            <TouchableOpacity onPress={onRequestClose}>
                                <SvgImageViewer LocalIcon={Back} width={30} height={30} />
                            </TouchableOpacity>
                        </View>
                        <View style={styles.textInputWrapper}>
                            <TextInput
                                ref={ref => inputRef = ref}
                                autoFocus={true}
                                style={styles.inputStyle}
                                onChangeText={handleChange}
                                value={input}
                                //blurOnSubmit={false}
                                onSubmitEditing={handleOnSubmit}
                            />
                        </View>
                        {
                            input ? (
                                <View style={{ paddingLeft: 8, paddingTop: 12, paddingBottom: 12, paddingRight: 15 }}>
                                    <TouchableOpacity onPress={clearSearchText} disabled={searchLoading}>
                                        <SvgImageViewer LocalIcon={CrossBack} width={25} height={25} />
                                    </TouchableOpacity>
                                </View>
                            ) : null
                        }

                        {
                            input && input.length >= 3 ? (
                                <View style={{ paddingLeft: 10, paddingTop: 12, paddingBottom: 12, paddingRight: 15 }}>
                                    <TouchableOpacity onPress={handleOnSubmit} disabled={searchLoading}>
                                        <SvgImageViewer LocalIcon={SearchGreen} width={25} height={25} />
                                    </TouchableOpacity>
                                </View>
                            ) : null
                        }


                    </View>
                    {
                        searchLoading ? <LoadingIndicator /> : (
                            <FlatList
                                data={input ? searchData : []}
                                showsVerticalScrollIndicator={false}
                                renderItem={({ item }) => <SearchResult item={item} />}
                                keyExtractor={(item, index) => index.toString()}
                                ListFooterComponent={<View />}
                                contentContainerStyle={{ paddingVertical: 20 }}
                                style={{ height: '95%' }}
                                ListEmptyComponent={() => {
                                    return (
                                        <View style={{ justifyContent: 'center', alignItems: 'center', paddingTop: 100, }}>
                                            {/* {
                                                input && input.length >= 3 ?
                                                    <Text style={styles.noDataAvailable}>No Data available for {input}.</Text>
                                                    : <Text style={styles.noDataAvailable}>No Data</Text>
                                            } */}
                                            {
                                                input && input.length >= 3 && searchData.length === 0 && submitted ?
                                                    <Text style={styles.noDataAvailable}>No Data available for {input}.</Text>
                                                    : <Text style={styles.noDataAvailable}>Please enter at least 3 characters and Click on Search icon to perform the search</Text>
                                            }                                            
                                        </View>
                                    )
                                }}
                            />
                        )
                    }
                </View>
            </Modal>
        </View>

    )

}

const styles = StyleSheet.create({
    modal: {
        flex: 1,
        height: height,
        width: width,
        marginTop: 20,
        paddingTop: 24,
        paddingLeft: 16,
        paddingRight: 16
    },
    inputWrapper: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        height: 48,
        borderRadius: 12,
        justifyContent: 'flex-start',
        alignSelf: 'stretch',
        backgroundColor: Colors.primaryHappyBlue6
    },
    textInputWrapper: { flex: 1, flexDirection: 'column', justifyContent: 'flex-start' },
    inputStyle: {
        fontSize: 14,
        lineHeight: 15,
        fontFamily: FontFamily.ManropeSemiBold,
        color: Colors.primaryText,
        padding: 10
    },
    text: {
        fontFamily: FontFamily.Manrope,
        fontSize: 14,
        lineHeight: 20,
        color: Colors.textPrimary,
        fontStyle: 'normal',
        paddingLeft: 10,
        paddingBottom:5
    },
    errorText: {
        fontFamily: FontFamily.Manrope,
        fontSize: 12,
        lineHeight: 16,
        color: Colors.textPrimary,
        fontStyle: 'normal',
        paddingLeft: 10,
        paddingBottom:5
    },
    noOrderText1: {
        marginTop: 46.84,
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 18,
        color: Colors.primaryText,
        lineHeight: 19.6,
        textAlign: 'center'
    },
    noDataAvailable:{
        textAlign: 'center'
    }
});


export default SearchBar