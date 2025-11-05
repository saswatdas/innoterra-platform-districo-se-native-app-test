
import React from 'react'
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'

import { Colors, FontFamily, FontSize } from "../../config/constants";
import InitialIcon from '../sub_components/InitialIcon'
import SvgImageViewer from '../sub_components/SvgImageViewer';
import successMark from '../../assets/svg/green_mark.svg'

import { getInitialLetterOfName, getCustomerStatusColor, getCustomerStatusBgColor } from '../../utils/general'

const LeadListCard = ({ item, selectedLead, onPressCard, type }) => {
    return (
        <View style={[styles.colLayout]}>
            <TouchableOpacity onPress={() => onPressCard(item)} >
                <View style={styles.rowLayout}>
                    {
                        item.storeName &&
                        <InitialIcon initials={getInitialLetterOfName(item.storeName)} />
                    }
                    <View style={[styles.colPaddingLeft]}>
                        <View style={styles.rowFlex}>
                            <Text style={styles.text1}>{item.storeName}</Text>
                            <Text style={styles.text2}>Last Visit: {item.lastVisitDate}</Text>
                        </View>

                        <View style={[styles.rowFlexEnd, { alignSelf: 'flex-end' }]}>
                            <Text style={[styles.text2]}>No. of Visits: {item.totalVisits}</Text>
                        </View>
                    </View>
                </View>
            </TouchableOpacity>
        </View>


    )
}


const styles = StyleSheet.create({
    text1: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 15,
        lineHeight: 20,
        color: Colors.textPrimary,
        fontStyle: 'normal',
        paddingBottom: 4
    },
    text2: {
        fontFamily: FontFamily.Manrope,
        fontSize: FontSize.body6_size,
        lineHeight: 16.5,
        color: Colors.primaryText
    },
    colLayout: {
        flex: 1,
        flexDirection: 'column',
        backgroundColor: Colors.cardBase,
        marginTop: 2,
        borderRadius: 20,
        padding: 20,
        paddingBottom: 15
    },
    rowLayout: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignContent: 'center'
    },
    colPaddingLeft: {
        flex: 1,
        flexDirection: 'row',
        paddingLeft: 15
    },
    rowFlex: {
        flex: 1.5,
        flexDirection: 'column',
        justifyContent: 'space-between',
        //backgroundColor:'yellow'
    },
    rowFlexEnd: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        //backgroundColor:'red'
    },
    rowFlexEndCenterAlign: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'flex-end',
    },
    showMoreStyle: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        paddingTop: 15
    },
    lastOrderStyle: {
        fontFamily: FontFamily.Manrope,
        fontSize: 10,
        lineHeight: 15,
        color: Colors.primaryText,
        padding: 5,
        borderRadius: 5
    }
})

export default LeadListCard








