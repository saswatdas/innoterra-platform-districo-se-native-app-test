import React from 'react'
import { StyleSheet, Text, View, SafeAreaView, FlatList } from 'react-native'
import { Colors, FontFamily, FontSize, Margin } from "../../config/constants"
import Button from '../sub_components/Button'
import InitialIcon from '../sub_components/InitialIcon'
import SvgImageViewer from '../sub_components/SvgImageViewer'

import Search from '../../assets/svg/search.svg'
import CollectionSmallIcon from '../../assets/svg/collection.svg'
import NoOrderIcon from '../../assets/svg/no_order.svg'
import { getInitialLetterOfName } from '../../utils/general'
import { commonStyles } from '../../config/styles'
import successMark from '../../assets/svg/green_mark.svg'
import LoadingIndicator from '../sub_components/LoadingIndicator'
import DateFilter from '../sub_components/DateFilter/DateFilter'
import SearchBar from '../sub_components/SearchBar'
import { priceView } from '../../utils/general'

const CollectionScreenComponent = (props) => {
    const {
        collectionList,
        totalCollection,
        loading,

        //search
        searchLoading,
        searchData,
        setSearchData,
        searchCollections,
        showSearchResult,
        ButtonText2 = 'Search for Customer',
        showAllCollections,
        searchView,

        //pagination
        moreLoading,
        fetchMoreCollections
    } = props

    const Slide = ({ item, index }) => {
        return (
            <View key={index} style={[styles.columnLayoutStyle]}>
                <View style={styles.rowLayoutStyle}>
                    <View style={styles.centerAlignSelf}>
                        <InitialIcon initials={getInitialLetterOfName(item.storeName)} />
                    </View>
                    <View style={styles.midColumnLayout}>
                        <View style={styles.rowAlignFlexEnd}>
                            <Text style={styles.text1}>{item.storeName}</Text>
                            {
                                item.kycStatus === "Verified" &&
                                <SvgImageViewer LocalIcon={successMark} height={18} width={18} />
                            }
                        </View>
                        <Text style={styles.commonText}>{item.paymentDate}</Text>
                    </View>
                    <View style={{ alignItems: 'center', marginTop: 5, paddingLeft: 8 }}>
                        <Text style={styles.text1}>{"₹ " + priceView(item.amountPaid)}</Text>
                        <Text style={styles.commonText}>{item.paymentMode}</Text>
                    </View>
                </View>
            </View>
        )
    }



    return (
        <SafeAreaView style={[styles.contentContainer]}>
            <View style={styles.headText}>
                <DateFilter />
                {
                    loading ? <LoadingIndicator /> : (
                        <View>
                            <View style={styles.filterBox}>
                                <View style={styles.iconBox}>
                                    <SvgImageViewer LocalIcon={CollectionSmallIcon} height={52} width={52} />
                                </View>
                                <View style={styles.textBoxLayout1}>
                                    <View style={styles.textBoxLayout2}>
                                        <Text style={commonStyles.listTotalAmountTextStyle}>₹ {collectionList.totalCollection ? priceView(collectionList.totalCollection) : 0}</Text>
                                        <Text style={commonStyles.listTotalLengthTextStyle}>No. of records: {collectionList.totalCollectionCount || 0}</Text>
                                    </View>
                                </View>
                            </View>
                            <View style={styles.paddingStyle}>
                                <SearchBar
                                    searchInputStyle={styles.seachButton}
                                    searchTextStyle={styles.searchButtonText}
                                    searchPlaceholderText={ButtonText2}
                                    apiFunction={searchCollections}
                                    searchData={searchData}
                                    setSearchData={setSearchData}
                                    onClickAction={showSearchResult}
                                    searchLoading={searchLoading}
                                />
                            </View>
                            <FlatList
                                data={collectionList.paymentCollection}
                                ListEmptyComponent={<View style={styles.noOrderBox}>
                                    <SvgImageViewer LocalIcon={NoOrderIcon} height={192} width={192} />
                                    <Text style={styles.noOrderText1}>No record found</Text>
                                    <Text style={styles.noOrderText2}>There is no collection record found for the selected period.</Text>
                                </View>}
                                showsVerticalScrollIndicator={false}
                                renderItem={({ item, index }) => <Slide item={item} index={index} />}
                                keyExtractor={(item, index) => index.toString()}

                                onEndReached={fetchMoreCollections}
                                onEndReachedThreshold={0.5}
                                ListFooterComponent={searchView ? (
                                    <View style={{ flexDirection: "row", justifyContent: "center", marginTop:10 }}>
                                        <Button
                                            buttonText="Show All Collections"
                                            buttonStyle={styles.AllViewbuttonLayoutStyle}
                                            textStyle={styles.buttonTextStyle}
                                            onPress={showAllCollections}
                                        />
                                    </View>
                                ) : (
                                    <View style={styles.footerText}>
                                        {moreLoading && <LoadingIndicator />}
                                    </View>
                                )}
                                ListFooterComponentStyle={{ height: 200 }}
                                contentContainerStyle={{ paddingBottom: 20 }}
                                style={{ height: '85%' }}
                            />
                        </View>
                    )
                }
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    contentContainer: {
        flex: 1,
        backgroundColor: Colors.white100,
        borderTopRightRadius: 24,
        borderTopLeftRadius: 24,
        paddingLeft: 16,
        paddingRight: 16
    },
    text1: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: 15,
        lineHeight: 18,
        color: Colors.textPrimary
    },
    headText: {
        paddingTop: 15,
        paddingBottom: 12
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
        backgroundColor: Colors.turmeric3,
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
        backgroundColor: Colors.cardBase,
        marginVertical: 3,
        borderRadius: 20,
        padding: 16
    },
    commonText: {
        fontFamily: FontFamily.Manrope,
        fontSize: 10,
        lineHeight: 15,
        color: Colors.primaryText,
        paddingVertical: 5,
        borderRadius: 5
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
    AllViewbuttonLayoutStyle: {
        height: 40,
        width: 150,
        backgroundColor: Colors.primaryHappyBlue6,
    },
    buttonTextStyle: {
        color: Colors.primaryFarmlinkGreen,
        lineHeight: 15,
        fontSize: 10,
    },
});


export default CollectionScreenComponent