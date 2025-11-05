import React from "react"
import { View, Text, StyleSheet } from "react-native"

import { Colors, FontFamily } from '../../config/constants'
import SvgImageViewer from '../../components/sub_components/SvgImageViewer'
import SearchBar from '../sub_components/SearchBar'

import Tags from '../../assets/svg/tags.svg'
import LocationIcon from '../../assets/svg/location.svg'

const GeoTagInfoCard = (props) => {
    const {
        userInfo,
        changeFlag = true,
        apiFunction,
        searchData,
        onClickAction,
        searchLoading
    } = props


    return (
        <View style={{ paddingBottom: 32 }}>
            <View style={styles.card}>
                <View style={styles.rowSpaceFlex}>
                    <View style={styles.rowStartFlex}>
                        <Text style={styles.cardTitle}>{userInfo.storeName}</Text>
                        <SvgImageViewer LocalIcon={Tags} height={10} width={10} />
                    </View>
                    {
                        changeFlag &&
                        <SearchBar
                            searchPlaceholderText='Change'
                            searchInputStyle={styles.seachButton}
                            searchTextStyle={styles.searchButtonText}
                            apiFunction={apiFunction}
                            searchData={searchData}
                            onClickAction={onClickAction}
                            searchLoading={searchLoading} />
                    }
                </View>

                <View style={[styles.rowSpaceFlex, { paddingTop: 16 }]}>
                    <SvgImageViewer LocalIcon={LocationIcon} height={25} width={25} />
                    <View style={styles.rowFlex}>
                        <Text style={styles.addressText}>{userInfo.businessAddress ? userInfo.businessAddress : userInfo?.address || null }</Text>
                    </View>

                </View>

            </View>
        </View>
    )
}


const styles = StyleSheet.create({
    card: {
        elevation: 2,
        backgroundColor: "#FFF",
        shadowColor: "#000",
        shadowRadius: 5,
        shadowOpacity: 0.3,
        shadowOffset: { x: 2, y: -2 },
        width: '100%',
        overflow: "hidden",
        borderRadius: 15,
        padding: 16
    },
    cardTitle: {
        fontFamily: FontFamily.ManropeBold,
        fontSize: 14,
        lineHeight: 15,
        color: Colors.primaryText,
        fontStyle: 'normal',
        fontWeight: 'normal',
        paddingTop: 8,
        paddingBottom: 8,
        paddingRight: 6
    },
    seachButton: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        height: 35,
        backgroundColor: Colors.primaryHappyBlue6,
        borderRadius: 20,
        paddingTop: 7,
        paddingBottom: 7,
        paddingLeft: 12,
        paddingRight: 12
    },
    searchButtonText: {
        fontFamily: FontFamily.ManropeBold,
        fontSize: 13,
        lineHeight: 14,
        color: Colors.primaryFarmlinkGreen,
        fontStyle: 'normal',
        fontWeight: 'normal',
        //marginLeft: 10
    },
    addressText: {
        fontFamily: FontFamily.Manrope,
        fontSize: 13,
        lineHeight: 15,
        color: Colors.text3,
        fontStyle: 'normal',
        fontWeight: 'normal',
        paddingLeft: 10,
        paddingRight: 10,
    },
    rowSpaceFlex: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    rowStartFlex: {
        flexDirection: 'row',
        alignItems: 'flex-start'
    },
    rowFlex: {
        flexDirection: 'row',
        flex: 1
    }
})

export default GeoTagInfoCard

