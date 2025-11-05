
import React from "react"
import { View, Text, StyleSheet } from "react-native"



import { Colors, FontFamily } from '../../config/constants'
import { genericStyles, commonStyles } from '../../config/styles'


import SvgImageViewer from "../sub_components/SvgImageViewer"

import { priceView } from "../../utils/general"

const BillingCard = (props) => {
    const {
        itemCount,
        totalItemAmount,
        subTotal,
        totalAmount,
        totalMarkdown,
        paymentStatus,
        paidAmount,
        refundAmount,
        advance,
        outstanding,
        totalDiscount,
        taxes,
        paymentHistory,
        netpayable,
        screen,
        additionalCharges
    } = props
    let sum = 0

    const getAmount = () => {
        let amount = (netpayable + sum)
        if (taxes) {
            amount = (amount + taxes)
        }
        if (totalDiscount) {
            amount = (amount - totalDiscount)
        }
        return amount
    }
    return (
        <>
            <Text style={commonStyles.subHeadingBoldBlack}>Bill Details</Text>
            <View style={styles.countView}>
                <Text style={styles.BillText}>Item count </Text>
                <Text style={styles.BillText}>{itemCount}</Text>
            </View>

            {
                advance ? (
                    <View style={styles.billingText}>
                        <Text style={styles.BillText}>You Saved </Text>
                        <Text style={styles.BillText}>{"\u20B9" + " " + priceView(advance)}</Text>
                    </View>
                ) : null
            }

            {
                outstanding ? (
                    <View style={styles.billingText}>
                        <Text style={styles.BillText}>You Saved </Text>
                        <Text style={styles.BillText}>{"\u20B9" + " " + priceView(outstanding)}</Text>
                    </View>
                ) : null
            }
            
            {
                totalMarkdown ? (
                    <View style={styles.billingText}>
                        <Text style={styles.BillText}>Total Markdown </Text>
                        <Text style={styles.BillText}>{"\u20B9" + " " + priceView(totalMarkdown)}</Text>
                    </View>
                ) : null
            }
            
            {
                refundAmount ? (
                    <View style={styles.billingText}>
                        <Text style={styles.BillText}>Refund Amount</Text>
                        <Text style={styles.BillText}>{"\u20B9" + " " + priceView(refundAmount)}</Text>
                    </View>
                ) : null
            }
            
            {
                totalDiscount ? (
                    <View style={styles.billingText}>
                        <Text style={styles.BillText}>Total Discount </Text>
                        <Text style={styles.BillText}>{"\u20B9" + " " + priceView(totalDiscount)}</Text>
                    </View>
                ) : null
            }

            {
                taxes ? (
                    <View style={[styles.billingText, { paddingBottom: 12 }]}>
                        <Text style={styles.BillText}>Taxes</Text>
                        <Text style={styles.BillText}>{"\u20B9" + " " + priceView(taxes)}</Text>
                    </View>
                ) : null
            }
            
            {
                additionalCharges && additionalCharges.length > 0 ? (
                    additionalCharges.map((elem, index) => {
                        sum = sum + elem.amount
                        return (
                            <View key={index} style={styles.countView}>
                                <Text style={styles.BillText}>{elem.chargeName}</Text>
                                <Text style={styles.BillText}>{priceView(elem.amount)}</Text>
                            </View>
                        )
                    })
                ) : null
            }
            
            
            <View style={styles.billingText}>
                <Text style={styles.BillText}>Total Amount </Text>
                <Text style={styles.BillText}>{"\u20B9" + " " + priceView(totalAmount)}</Text>
            </View>
            
            <View style={styles.borderStyle} />
            {
                    paymentStatus === 'Paid' ? (
                        <View style={[styles.countView, { paddingBottom: 20 }]}>
                            <Text style={styles.TotalAmountText}>Paid Amount</Text>
                            <Text style={styles.TotalAmountText}>{"\u20B9" + " " + priceView(paidAmount)}</Text>
                        </View>
                    ) : (
                        <View style={[styles.countView, { paddingBottom: 20 }]}>
                            <Text style={styles.TotalAmountText}>Net Payable</Text>
                            <Text style={styles.TotalAmountText}>{"\u20B9" + " " + priceView(getAmount())}</Text>
                        </View>
                    )
            }

            <View style={styles.borderStyle} />


            {
                screen && screen === 'edit' ? (
                    <View>
                        <View style={{ paddingTop: 10, paddingBottom: 15 }}>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingTop: 10 }}>
                                <Text style={styles.TotalAmountText}>Payment Received</Text>
                                <Text style={styles.TotalAmountText}>{"\u20B9" + " " + 200}</Text>
                            </View>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingTop: 10 }}>
                                <Text style={styles.paymentMode}>Payment Mode</Text>
                                <Text style={styles.paymentMode}>{'Online'}</Text>
                            </View>
                        </View>

                        <View style={styles.borderStyle} />
                    </View>
                ) : null
            }

            {
                screen && screen === 'view' ? (
                    <View>

                        <View style={{ paddingTop: 10, paddingBottom: 10 }}>
                            <Text style={[styles.TotalAmountText, { fontFamily: FontFamily.ManropeBold, paddingTop: 5, paddingBottom: 5 }]}>Payment History</Text>


                            {
                                paymentHistory ? (
                                    paymentHistory.map((elem, index) => {
                                        return (
                                            <View>

                                                {
                                                    index > 0 ? <View style={styles.borderStyle} /> : null
                                                }

                                                <View style={{ paddingTop: 5, paddingBottom: 10 }}>
                                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingTop: 10 }}>
                                                        <Text style={styles.paymentMode}>{elem.paymentDate}</Text>
                                                        <Text style={styles.paymentMode}>{"\u20B9" + " " + priceView(elem.amountPaid)}</Text>
                                                    </View>
                                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingTop: 10 }}>
                                                        <Text style={styles.paymentMode}>Payment Mode</Text>
                                                        <Text style={styles.paymentMode}>{elem.paymentMode}</Text>
                                                    </View>
                                                </View>
                                            </View>
                                        )
                                    })
                                ) : null
                            }
                        </View>

                        <View style={styles.borderStyle} />
                    </View>
                ) : null
            }
        </>
    )
}


const styles = StyleSheet.create({
    BillText: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 13,
        lineHeight: 17,
        color: Colors.text3,
        fontStyle: 'normal',
        paddingLeft: 5,
        paddingBottom: 12
    },
    TotalAmountText: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 14,
        lineHeight: 17,
        color: Colors.text2,
        fontStyle: 'normal',
        paddingLeft: 5
    },
    invoiceText: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 14,
        lineHeight: 17,
        color: Colors.primaryFarmlinkGreen,
        fontStyle: 'normal',
        paddingLeft: 5,
        paddingTop: 10
    },
    invoiceNoteText: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 14,
        lineHeight: 17,
        color: Colors.text3,
        fontStyle: 'normal',
        paddingLeft: 5,
        paddingTop: 16,
        paddingBottom: 40
    },
    countView: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingTop: 20
    },
    billingText: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingTop: 12
    },
    borderStyle: {
        borderTopWidth: 1,
        opacity: 0.4,
        color: Colors.formBorderColor
    },
    deliveryLayout: {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        paddingTop: 10,
        paddingBottom: 10
    },
    paymentMode: {
        fontFamily: FontFamily.Manrope,
        fontSize: 12,
        lineHeight: 14,
        color: Colors.text2,
        paddingLeft: 5
    },
})

export default BillingCard











