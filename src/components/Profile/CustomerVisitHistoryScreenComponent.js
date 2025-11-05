import React from 'react'
import { StyleSheet, Text, View, SafeAreaView, FlatList } from 'react-native'
import { Colors, FontFamily, FontSize, Margin, Padding } from "../../config/constants"
import { commonStyles, genericStyles } from '../../config/styles'

import Button from '../sub_components/Button'
import InitialIcon from '../sub_components/InitialIcon'
import SvgImageViewer from '../sub_components/SvgImageViewer'
import DateFilter from '../../components/sub_components/DateFilter/DateFilter'

import Search from '../../assets/svg/search.svg'
import CollectionSmallIcon from '../../assets/svg/collection.svg'
import NoOrderIcon from '../../assets/svg/no_order.svg'
import { getInitialLetterOfName } from '../../utils/general'
import successMark from '../../assets/svg/green_mark.svg'
import OrderListCard from '../card_components/OrderListCard'
import LoadingIndicator from '../sub_components/LoadingIndicator'

const CustomerVisitHistoryScreenComponent = (props) => {
    const {
        visitData,
        loading,
        fetchMoreHistory,
        moreLoading
    } = props

    const renderFooter = () => (
        <View style={styles.footerText}>
            {moreLoading && <LoadingIndicator />}
        </View>
    )

    const Slide = ({ item }) => {
        return (
            <View style={[styles.dateFilterRow]}>
                <View style={[genericStyles.flexDirectionRow, { alignItems: 'center' }]}>
                    <View style={styles.halfWidthFlex}>
                        <Text style={styles.boldText}>{item.storeName}</Text>
                    </View>
                    <View style={styles.halfWidthFlex}>
                        <Text style={styles.normalTextStyle}>Visit Time : {item.dateOfVisit}</Text>
                    </View>
                </View>
                <View style={[genericStyles.flexDirectionRow, { paddingVertical: 5, alignItems: 'center' }]}>
                    <View style={styles.halfWidthFlex}>
                        <Text style={styles.boldText}>Purpose</Text>
                    </View>
                    <View style={styles.halfWidthFlex}>
                        <Text style={styles.normalTextStyle}>{item.purposeOfVisit}</Text>
                    </View>
                </View>
                <View style={[genericStyles.flexDirectionRow, { alignItems: 'center' }]}>
                    <View style={styles.halfWidthFlex}>
                        <Text style={styles.boldText}>Distance</Text>
                    </View>
                    <View style={styles.halfWidthFlex}>
                        <Text style={styles.normalTextStyle}>{item.distance}</Text>
                    </View>
                </View>
            </View>
        )
    }

    return (
        <SafeAreaView style={{ paddingTop: 15 }} forceInset={{ bottom: 'never' }}>
            <DateFilter />
            {
                loading ? <LoadingIndicator /> : (
                    <View>
                        <FlatList
                            data={visitData}
                            showsVerticalScrollIndicator={false}
                            renderItem={({ item, index }) => <Slide item={item} />}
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
                                    <Text style={styles.noOrderText2}>There is no order record found for the selected period.</Text>
                                </View>
                            }
                        />
                    </View>
                )
            }
        </SafeAreaView>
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
    dateFilterRow: {
        flex: 1,
        padding: 20,
        borderRadius: 20,
        marginVertical: 4,
        backgroundColor: Colors.happyBeige4
    },
    halfWidthFlex: {
        flex: 0.5
    },
    boldText: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 12,
        color: Colors.primaryText
    },
    normalTextStyle: {
        fontFamily: FontFamily.Manrope,
        fontSize: 13,
        lineHeight: 15,
        color: Colors.textPrimary
    }
});


export default CustomerVisitHistoryScreenComponent