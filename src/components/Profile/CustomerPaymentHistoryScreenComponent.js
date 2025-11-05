import React from 'react'
import { StyleSheet, Text, View, FlatList } from 'react-native'
import { Colors, FontFamily, FontSize, Margin } from "../../config/constants"
import SvgImageViewer from '../sub_components/SvgImageViewer'
import DateFilter from '../../components/sub_components/DateFilter/DateFilter'
import NoOrderIcon from '../../assets/svg/no_order.svg'
import OrderListCard from '../card_components/OrderListCard'
import LoadingIndicator from '../sub_components/LoadingIndicator'

const CustomerPaymentHistoryScreenComponent = (props) => {
    const {
        transactionData,
        loading,
        fetchMoreHistory,
        moreLoading
    } = props

    const renderFooter = () => (
        <View style={styles.footerText}>
            {moreLoading && <LoadingIndicator />}
        </View>
    )

    return (
        <View style={{ paddingTop: 15 }}>
            <DateFilter />
            {
                loading ? <LoadingIndicator /> :
                    <View>
                        <FlatList
                            data={transactionData}
                            showsVerticalScrollIndicator={false}
                            renderItem={({ item, index }) => <OrderListCard item={item} disabled={true} />}
                            keyExtractor={(item, index) => index.toString()}
                            onEndReached={fetchMoreHistory}
                            onEndReachedThreshold={0.5}
                            ListFooterComponent={renderFooter}
                            ListFooterComponentStyle={{ height: 130 }}
                            contentContainerStyle={{ paddingBottom: 30 }}
                            style={{ height: '95%' }}
                            ListEmptyComponent={
                                <View style={styles.noOrderBox}>
                                    <SvgImageViewer LocalIcon={NoOrderIcon} height={192} width={192} />
                                    <Text style={styles.noOrderText1}>No record found</Text>
                                    <Text style={styles.noOrderText2}>There is no payment record found for the selected period.</Text>
                                </View>
                            } />
                    </View>
            }
        </View>
    )
}

const styles = StyleSheet.create({
    contentContainer: {
        flex: 1,
        backgroundColor: Colors.white100,
    },
    text1: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 15,
        lineHeight: 18,
        color: Colors.textPrimary,
        paddingRight: 5
    },
    headText: {
        flex: 1,
        flexDirection: 'column'
    },
    noOrderBox: {
        marginTop: 28,
        marginBottom: 32
    },
    noOrderText1: {
        marginTop: 46.84,
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: FontSize.Headline4_size,
        color: Colors.primaryText,
        lineHeight: 19.6,
        textAlign: 'center'
    },
    noOrderText2: {
        marginTop: 12,
        fontFamily: FontFamily.Manrope,
        fontSize: FontSize.body3_size,
        color: Colors.text3,
        lineHeight: 19.6,
        paddingHorizontal: 50,
        textAlign: 'center'
    },
    filterBox: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    iconBox: {
        backgroundColor: Colors.happyGreen3,
        borderRadius: 16
    },
    textBoxLayout1: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    textBoxLayout2: {
        flexDirection: 'column',
        marginLeft: Margin.m_sm
    },
    buttonLayout: {
        height: 48,
        paddingLeft: 15,
        backgroundColor: Colors.primaryHappyBlue6,
        justifyContent: 'flex-start',
        borderRadius: 15
    },
    buttonTextStyle: {
        color: Colors.primaryFarmlinkGreen,
        fontSize: 14,
        paddingLeft: 10
    },
    paddingStyle: {
        paddingBottom: 32,
        paddingTop: 20
    },
    columnLayoutStyle: {
        flex: 1,
        flexDirection: 'column',
        backgroundColor: Colors.happyBeige4,
        marginVertical: 3,
        borderRadius: 20,
        padding: 16
    },
    rowLayoutStyle: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'flex-start'
    },
    centerAlignSelf: {
        alignSelf: 'center'
    },
    midColumnLayout: {
        flex: 1,
        flexDirection: 'column',
        marginHorizontal: 8
    },
    rowAlignFlexEnd: {
        flexDirection: 'row',
        flex: 1,
        alignItems: 'flex-end'
    },
    footerText: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 10
    }
});


export default CustomerPaymentHistoryScreenComponent