
import React from "react"
import { View, Text, StyleSheet } from "react-native"



import { Colors, FontFamily } from '../../config/constants'
import { genericStyles, commonStyles } from '../../config/styles'


import SvgImageViewer from "../sub_components/SvgImageViewer"

import Call from '../../assets/svg/call.svg'
import Location from '../../assets/svg/location.svg'
import Clock from '../../assets/svg/clock.svg'
import DeliveryIcon from '../../assets/svg/icon_delivery.svg'





const DeliveryDetailCard = (props) => {

    const {
        orderDetails,
        onSlot
    } = props

    return (
        <>
            <Text style={commonStyles.subHeadingBoldBlack}>Deliver at</Text>
            <View style={styles.rowStartTopFlexStyle}>
                <SvgImageViewer LocalIcon={Location} height={20} width={20} />
                <Text style={styles.sectionListText}>{orderDetails.address}</Text>
            </View>
            {
                orderDetails.phone ? (
                    <View style={styles.subHeadingBoldBlack}>
                        <SvgImageViewer LocalIcon={Call} height={20} width={20} />
                        <Text style={styles.sectionListText}>{orderDetails.customer_number}</Text>
                    </View>
                ) : null

            }

            {
                (orderDetails.delivery_slot && !!onSlot) ? (
                    <View>
                        <Text style={commonStyles.subHeadingBoldBlack}>Delivery Slot</Text>
                        <View style={styles.rowStartTopFlexStyle}>
                            <SvgImageViewer LocalIcon={Clock} height={20} width={20} />
                            <Text style={styles.sectionListText}>{orderDetails.delivery_slot}</Text>
                        </View>
                        <View style={styles.rowStartBottomFlexStyle}>
                            <SvgImageViewer LocalIcon={DeliveryIcon} height={20} width={20} />
                            <Text style={styles.sectionListText}>{orderDetails.deliveryDate}</Text>
                        </View>

                    </View>

                ) : null
            }
        </>
    )
}


const styles = StyleSheet.create({
    sectionListText: {
        fontFamily: FontFamily.Manrope,
        fontSize: 12,
        lineHeight: 17,
        color: Colors.text3,
        fontStyle: 'normal',
        paddingLeft: 5,
        paddingBottom: 20
    },
    rowStartTopFlexStyle: { 
        flexDirection: 'row', 
        justifyContent: 'flex-start', 
        alignItems: 'flex-start', 
        paddingTop: 20, 
        paddingRight: 16 
    },
    rowStartBottomFlexStyle: { 
        flexDirection: 'row', 
        justifyContent: 'flex-start', 
        alignItems: 'flex-start', 
        paddingRight: 16, 
        paddingBottom: 20 
    }
})

export default DeliveryDetailCard


