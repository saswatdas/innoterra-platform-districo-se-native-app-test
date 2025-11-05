import React from 'react'
import { StyleSheet, Text, View, SafeAreaView, FlatList, Pressable, Image } from 'react-native'
import StatusBar from '../sub_components/Statusbar';
import Header from '../../containers/Header'
import { Colors, FontFamily, FontSize, Margin } from "../../config/constants";
import Button from '../sub_components/Button' 
import InitialIcon from '../sub_components/InitialIcon'
import SvgImageViewer from '../sub_components/SvgImageViewer'

import Search from '../../assets/svg/search.svg'
import CollectionSmallIcon from '../../assets/svg/collection.svg'
import NoOrderIcon from '../../assets/svg/no_order.svg'
import YearlyCollectionCard from '../card_components/YearlyCollectionCard'
import { getInitialLetterOfName } from '../../utils/general';
import { commonStyles } from '../../config/styles';

const CollectionListScreenComponent = (props) => {
    const {
        ButtonText1,
        ButtonText2,
        openMore,
        customerData,
    } = props

    const YearlyData = {
        amount: '66,385',
        rank: '23',
        totalRank: '123'
    }

    const Slide = ({ item, onPress, index }) => {
        return (
            <Pressable onPress={openMore}>
                <View key={index} style={styles.rowList}>
                    <InitialIcon initials={getInitialLetterOfName(item.customerName)} status={item.status} bgColor={Colors.happyGreen4}/>
                    <View style={styles.rowLayout1}>
                        <View style={styles.rowLayout2}>
                            <Text style={styles.text1}>{item.customerName}</Text>
                            <Text style={styles.text2}>No. of records: {item.count}</Text>
                        </View>
                        <Text style={styles.text1}>{"₹ "+item.amount}</Text>
                    </View>
                </View>
            </Pressable>
        )
    }

    const getCollectionView = (customerData) => {
        if (customerData && customerData.length > 0) {
            return (
                <View style={styles.listEnd}>
                    <View style={styles.filterBox}>
                        <View style={styles.iconBox}>
                            <SvgImageViewer LocalIcon={CollectionSmallIcon} height={52} width={52} />
                        </View>
                        <View style={styles.textBoxLayout1}>
                            <View style={styles.textBoxLayout2}>
                                <Text style={commonStyles.listTotalAmountTextStyle}>₹ 16385</Text>
                                <Text style= {commonStyles.listTotalLengthTextStyle}>No. of records: {customerData.length}</Text>
                            </View>
                        </View>
                    </View>
                    <View style={styles.paddingStyle}>
                        <Button
                            onPress={() => { }}
                            buttonText={ButtonText1}
                            buttonStyle={styles.buttonLayout}
                            textStyle={styles.buttonTextStyle}
                            LocalIcon={Search}
                            height={20}
                            width={20}
                        />
                    </View>
                    <FlatList
                        data={customerData}
                        showsVerticalScrollIndicator={false}
                        renderItem={({ item, index }) => <Slide item={item} index={index} onPress={openMore} />}
                        keyExtractor={(item, index) => index.toString()}
                        ListFooterComponent={<View />}
                        ListFooterComponentStyle={{ height: 150 }}
                        contentContainerStyle={{ paddingBottom: 20 }}
                        style={{ height: '95%' }}
                    />
                </View>
            )
        } else {
            return (
                <View style={styles.noOrderBox}>
                    <SvgImageViewer LocalIcon={NoOrderIcon} height={192} width={192} />
                    <Text style={styles.noOrderText1}>No record found</Text>
                    <Text style={styles.noOrderText2}>There is no collection record found for the selected period.</Text>
                    <View style={styles.noOrderButtonBox}>
                        <Text style={styles.noOrderButtonText}>{ButtonText2}</Text>
                    </View>
                </View>
            )
        }
    }

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar />
            <Header isNotDefault={true} />
            <YearlyCollectionCard YearlyData={YearlyData} />
            <View style={[styles.contentContainer]}>
                <View style={styles.headText}>
                    <Text style={commonStyles.Heading}>Today</Text>
                </View>
                {
                    getCollectionView(customerData)
                }
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.primaryText
    },
    contentContainer: {
        flex: 1,
        backgroundColor: Colors.white100,
        borderTopRightRadius: 24,
        borderTopLeftRadius: 24,
        paddingTop: 24,
        //paddingBottom: 24,
        paddingLeft: 16,
        paddingRight: 16
    },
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
        fontSize: 11,
        lineHeight: 14,
        color: Colors.primaryText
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
        textAlign:'center'
    },
    noOrderText2: {
        marginTop: 12,
        fontFamily: FontFamily.Manrope,
        fontSize: FontSize.body3_size,
        color: Colors.text3,
        lineHeight: 19.6,
        paddingHorizontal: 50, 
        textAlign:'center'
    },
    noOrderButtonBox: {
        marginTop: 32,
        height: 48,
        borderRadius: 30,
        backgroundColor: '#243282',
        marginHorizontal: 45
    },
    noOrderButtonText: {
        textAlign:'center',
        color:'#FFFFFF',
        lineHeight: 16.8,
        paddingVertical: 15.5,
        fontSize: FontSize.size_xs,
        fontFamily: FontFamily.Manrope
    },
    filterBox: {
        flexDirection: 'row',
        alignItems:'center'
    },
    iconBox: {
        backgroundColor: Colors.happyGreen3,
        borderRadius: 16
    },
    textBoxLayout1: {
        flex: 1,
        flexDirection:'row',
        alignItems:'center',
        justifyContent:'space-between'
    },
    textBoxLayout2: {
        flexDirection: 'column', 
        marginLeft: Margin.m_sm
    },
    listEnd: {
        marginBottom: 20
    },
    rowList: { 
        flex: 1, 
        flexDirection: 'row', 
        justifyContent: 'flex-start', 
        alignContent: 'center', 
        marginBottom: 13.42  
    },
    rowLayout1: { 
        flex: 1, 
        flexDirection:'row', 
        alignItems:'center', 
        justifyContent:'space-between'
    },
    rowLayout2: { 
        flexDirection: 'column', 
        paddingLeft: 15 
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
    }
});


export default CollectionListScreenComponent