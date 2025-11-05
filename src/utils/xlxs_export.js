import XLSX from 'xlsx';
import RNFS from 'react-native-fs';
import Share from 'react-native-share';
import { Buffer } from 'buffer';
import { Alert, Platform, PermissionsAndroid } from 'react-native';
import { getDateTimeAndAmPmFormat, toastAndroid, throwAlert } from './general'



export const exportItemWiseReportToExcel = async ({
  columns,
  rows,
  totalOrderQty,
  totalOrderCount,
  dateRange
}) => {
  let path = null
  try {


    // Request permission on Android < 11
    if (Platform.OS === 'android' && Platform.Version < 30) {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        {
          title: 'Storage Permission',
          message: 'App needs access to storage to save Excel files',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        }
      );
      if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
        Alert.alert('Permission denied', 'Cannot save file without permission');
        return;
      }
    }


    const dynamicColumns = columns
    const sheetData = [];

    // 1. Date Row (first row)
    const dateRow = ['Date', dateRange];
    while (dateRow.length < dynamicColumns.length) dateRow.push('');
    sheetData.push(dateRow);

    // Header
    sheetData.push(dynamicColumns);

    // 3. Data Rows
    rows.forEach(row => {
      const rowData = columns.map(col => {
        if (col === 'SKU ID') return row.skuId || '';
        if (col === 'Item Name') return row.itemName || '';
        return row[col] || '';
      });
      sheetData.push(rowData);
    });

    // Total Order Qty row
    const totalQtyRow = dynamicColumns.map(col => {
      if (col === 'Item Name') return 'Total Order Qty';
      if (col === 'SKU ID') return '';
      return rows.reduce((sum, r) => sum + (r[col] || 0), 0);
    });
    sheetData.push(totalQtyRow);

    // Empty row
    // sheetData.push(dynamicColumns.map(() => ''));

    // Total Order Count row
    // Total Order Count Row (actual sum of OrderCount fields)
    // const totalCountRow = columns.map(col => {
    //   if (col === 'SKU ID') return '';
    //   if (col === 'Item Name') return 'Total Order Count';
    //   return rows.reduce((sum, r) => {
    //     const countKey = `${col}OrderCount`;
    //     return sum + (r[countKey] || 0);
    //   }, 0);
    // })
    // sheetData.push(totalCountRow);



    // // Total Order Count row
    // const totalCountRow = columns.map((col, idx) => col === 'Item Name' ? 'Total Order Count' : idx === 2 ? totalOrderCount : '');
    // sheetData.push(totalCountRow);

    // Create worksheet & workbook
    const ws = XLSX.utils.aoa_to_sheet(sheetData);

    // Make header row (2nd row, index 1) bold
    // dynamicColumns.forEach((_, colIndex) => {
    //     const cellAddress = XLSX.utils.encode_cell({ r: 1, c: colIndex }); // Row 1 = second row (headers)
    //     if (!ws[cellAddress]) return;

    //     ws[cellAddress].s = {
    //       font: {
    //         bold: true
    //       }
    //     };
    // });


    // 8. Merge cells for date row: B1 to C1 or further depending on columns
    const mergeEndColumn = dynamicColumns.length - 1;
    ws['!merges'] = [
      {
        s: { r: 0, c: 1 },
        e: { r: 0, c: mergeEndColumn },
      },
    ];

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Item Wise Report');

    // Write file
    const wbout = XLSX.write(wb, { type: 'binary', bookType: 'xlsx' });


    //path = `${RNFS.DocumentDirectoryPath}/ItemWiseReport_${Date.now()}.xlsx`;

    // Save to Downloads
    const filename = `ItemWiseReport_${getDateTimeAndAmPmFormat()}.xlsx`;
    const filePath = Platform.select({
      ios: `${RNFS.DocumentDirectoryPath}/${filename}`,
      android: `${RNFS.DownloadDirectoryPath}/${filename}`,
    });

    path = filePath

    // Convert to binary
    const buffer = Buffer.from(wbout, 'binary');
    await RNFS.writeFile(path, buffer.toString('base64'), 'base64');
    // Optional: share
    await Share.open({
      url: `file://${path}`,
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      filename: `ItemWiseReport_${Date.now()}.xlsx`
    });
    throwAlert({ title: 'Downloaded', message: `Excel file saved to ${path}`, cb: () => toastAndroid("Report exported successfully.") })
  } catch (error) {
    if (path) {
      throwAlert({ title: 'Downloaded', message: `Excel file saved to ${path}`, cb: () => toastAndroid("Report exported successfully.") })
    }
    console.log('Failed to export Excel:', error);
  }
};

