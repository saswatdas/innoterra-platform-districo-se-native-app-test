import React from 'react'
import { StyleSheet, Text, View, KeyboardAvoidingView, FlatList, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native'

import StatusBar from '../sub_components/Statusbar'
import { commonStyles, genericStyles } from "../../config/styles"
import { Colors, FontFamily, FontSize, Margin, Padding } from "../../config/constants"
import Modal from 'react-native-modals'
import Button from '../sub_components/Button'
import LoadingIndicator from '../sub_components/LoadingIndicator'
import SvgImageViewer from '../sub_components/SvgImageViewer'
import NoOrderIcon from '../../assets/svg/no_order.svg'
import { getInitialLetterOfName } from '../../utils/general'
import InitialIcon from '../sub_components/InitialIcon'
import DateFilter from '../../components/sub_components/DateFilter/DateFilter'
import Header from '../../containers/Header'
import SamaaruReactNativeForm from '../InnoterraFormComponents/InnoterraReactNativeForm'

const SalesExecutiveItemWiseReportScreenComponent = (props) => {

    const {
        loading,
        itemWiseReportData,
        handleExport,
        uiConfiguration,
        formControls,
        setFormControls,
        readOnly = false
    } = props

    const { columns = [], rows = [], totalOrderQty = 0, totalOrderCount = 0 } = itemWiseReportData || {};

    const dynamicColumns = columns.filter(col => col !== 'SKU ID')

    const getColumnTotals = () => {
        const totals = {};
        dynamicColumns.forEach(col => {
            if (col !== 'Item Name') {
                totals[col] = rows.reduce((sum, row) => sum + (row[col] || 0), 0);
            }
        });
        return totals;
    };

    // const getColumnOrderCounts = () => {
    //     const counts = {};
    //     dynamicColumns.forEach(col => {
    //         if (col !== 'Item Name') {
    //             counts[col] = rows.reduce((sum, row) => {
    //                 const count = row[`${col}OrderCount`]; // convention: route_order_count
    //                 return sum + (count || 0);
    //             }, 0);
    //         }
    //     });
    //     return counts;
    // };

    const columnTotals = getColumnTotals();
    //const columnOrderCounts = getColumnOrderCounts();

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar />
            <Header
                isNotDefault
                exportToExcel={rows && rows.length > 0 ? true : false}
                handleExport={handleExport}
            />
            <View style={[commonStyles.contentContainer]}>
                <View style={{ justifyContent: 'space-between', marginBottom: 20 }}>
                    <DateFilter />
                    <SamaaruReactNativeForm
                        uiConfiguration={uiConfiguration}
                        setFormControls={setFormControls}
                        formControls={formControls}
                        readOnly={readOnly}
                    />
                </View>
                {
                    loading ? <LoadingIndicator /> :
                        itemWiseReportData.rows && itemWiseReportData.rows.length > 0 ? (
                            <ScrollView>
                                <ScrollView horizontal>
                                    <View style={[styles.table]}>
                                        {/* Header */}
                                        <View style={styles.row}>
                                            {dynamicColumns?.map((col, index) => (
                                                <Text key={index} style={[styles.cell, styles.header, styles.text]}>
                                                    {col}
                                                </Text>
                                            ))}
                                        </View>

                                        {/* Rows */}
                                        {rows?.map((row, rowIndex) => (
                                            <View key={rowIndex} style={styles.row}>
                                                {dynamicColumns?.map((col, colIndex) => (
                                                    <Text key={colIndex} style={[styles.cell, styles.text]}>
                                                        {col === 'Item Name' ? row.itemName : row[col] || ''}
                                                    </Text>
                                                ))}
                                            </View>
                                        ))}

                                        {/* Total Order Qty Row */}
                                        <View style={styles.row}>
                                            {dynamicColumns.map((col, index) => (
                                                <Text key={index} style={[styles.cell, styles.bold, styles.text]}>
                                                    {col === 'Item Name' ? 'Total Order Qty' : columnTotals[col] || ''}
                                                </Text>
                                            ))}
                                        </View>

                                        {/* Empty Row */}
                                        {/* <View style={styles.row}>
                                            {dynamicColumns?.map((_, index) => (
                                                <Text key={index} style={styles.cell}></Text>
                                            ))}
                                        </View> */}

                                        {/* Total Order Count Row */}
                                        {/* <View style={styles.row}>
                                            {dynamicColumns?.map((col, index) => (
                                                <Text key={index} style={[styles.cell, styles.bold, styles.text]}>
                                                    {col === 'Item Name' ? 'Total Order Count' : columnOrderCounts[col] || ''}
                                                </Text>
                                            ))}
                                        </View> */}
                                    </View>
                                </ScrollView>

                            </ScrollView>
                        ) : (
                            <View style={styles.noDataFound}>
                                <Text style={styles.noOrderText2}>No Data to Display</Text>
                            </View>
                        )
                }
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.primaryText,
    },
    noDataFound: {
        marginTop: 28,
        marginBottom: 32
    },
    noOrderText2: {
        marginVertical: 12,
        fontFamily: FontFamily.Manrope,
        fontSize: FontSize.body3_size,
        color: Colors.text3,
        lineHeight: 19.6,
        paddingHorizontal: 50,
        textAlign: 'center'
    },
    //table
    table: {
        borderWidth: 1,
        borderColor: '#000'
    },
    row: {
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderColor: '#000',
    },
    cell: {
        paddingVertical: 8,
        paddingHorizontal: 8,
        borderRightWidth: 1,
        borderColor: '#000',
        justifyContent: 'center',
        width: 150, // cap width
    },
    header: {
        backgroundColor: '#eee',
        fontWeight: 'bold',
    },
    bold: {
        fontWeight: 'bold',
    },
    text: {
        textAlign: 'center'
    },
})

export default SalesExecutiveItemWiseReportScreenComponent