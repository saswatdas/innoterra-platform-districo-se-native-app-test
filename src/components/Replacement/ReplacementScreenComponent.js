import React from "react";
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  SectionList,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import StatusBar from "../sub_components/Statusbar";
import Header from "../../containers/Header";
import { Colors, FontFamily, FontSize } from "../../config/constants";
import {
  getInitialLetterOfName,
  getStatusBgColor,
  getStatusColor,
} from "../../utils/general";
import InitialIcon from "../sub_components/InitialIcon";
import { commonStyles } from "../../config/styles";
import Button from "../sub_components/Button";
import DateFilter from "../sub_components/DateFilter/DateFilter";
import { FloatingAction } from "react-native-floating-action";
import Modal from "react-native-modals";
import LoadingIndicator from "../sub_components/LoadingIndicator";
import NoOrderIcon from '../../assets/svg/no_order.svg'
import SvgImageViewer from "../sub_components/SvgImageViewer";

const ReplacementScreenComponent = (props) => {
  const {
    createNewRequest,
    OrderList,
    navigateToRequestDetails,
    onPressCard,
    selectedOrder,
    showModel,
    cancelNewRequest,
    modalOption,
    loading,
    moreLoading,
    fetchMoreList,
  } = props

  const Row = ({ item, index }) => {
    return (
      <View key={index} style={[styles.colLayout]}>
        <TouchableOpacity onPress={() => navigateToRequestDetails(item)} >
          <View style={styles.rowLayout}>
            <InitialIcon initials={getInitialLetterOfName(item.storeName)} />
            <View style={styles.colPaddingLeft}>
              <View style={styles.rowFlex}>
                <Text style={styles.text1}>{item.storeName}</Text>
                <Text style={styles.text2}>{'Order ID: ' + item.orderId}</Text>
                <Text style={styles.text2}>{'Order Date: ' + item.orderDate}</Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </View>
    )
  }

  const renderFooter = () => (
    <View style={styles.footerText}>{moreLoading && <LoadingIndicator />}</View>
  )

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar />
      <Header isNotDefault={true} header={"Return Request"} />
      <View style={[styles.contentContainer]}>
        <View style={{ flexDirection: "row", alignSelf: "center" }}>
          {/* <TouchableOpacity onPress={()=>createNewRequest('Replacement')} style={[styles.boxLayout,{flex: 0.5, marginRight: 5}]}>                    
                                <Text style={[commonStyles.buttonInactiveText, {textAlign: 'center'}]}>New Replacement Request</Text>
                            </TouchableOpacity> */}
          <TouchableOpacity
            onPress={() => createNewRequest("Return")}
            style={[styles.boxLayout, { flex: 0.5, marginLeft: 5 }]}
          >
            <Text style={[commonStyles.buttonInactiveText, { textAlign: "center" }]} > New Return Request </Text>
          </TouchableOpacity>
        </View>
        <View style={{ marginVertical: 16 }}>
          <Text>
            Return request can be raised in case of complaint of wrong order or
            lack of quantity
          </Text>
        </View>
        <DateFilter />
        {/* <Text style={{ paddingBottom: 10 }}>
          Found {OrderList.length} more records
        </Text> */}
        { loading && <LoadingIndicator /> }
          { OrderList && OrderList.length > 0 ? ( 
              <SectionList
                showsVerticalScrollIndicator={false}
                sections={OrderList}
                keyExtractor={(item, index) => item + index}
                renderItem={({ item, index }) => (
                  <Row item={item} index={index} />
                )}
                renderSectionHeader={({ section: { date } }) => (
                  <Text style={{ marginTop: 16, marginBottom: 4 }}>{date}</Text>
                )}
                onEndReached={() => fetchMoreList()}
                onEndReachedThreshold={0.5}
                ListFooterComponent={renderFooter}
                contentContainerStyle={{ paddingBottom: 20 }}
                style={{ height: "95%" }}
              />) :  (<View style={styles.noOrderBox}>
                <SvgImageViewer LocalIcon={NoOrderIcon} height={192} width={192} />
                <Text style={styles.noOrderText1}>No record found</Text>
                <Text style={styles.noOrderText2}>There is no  return order record found. </Text>
              </View>)
          }
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primaryText,
  },
  contentContainer: {
    flex: 1,
    backgroundColor: Colors.white100,
    borderTopRightRadius: 24,
    borderTopLeftRadius: 24,
    paddingTop: 24,
    paddingLeft: 16,
    paddingRight: 16,
  },
  newRequestLayout: {
    borderRadius: 16,
    marginVertical: 16,
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: Colors.primaryHappyBlue6,
  },
  sideMargin: {
    marginLeft: 8.5,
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
    fontSize: FontSize.body6_size,
    lineHeight: 16.5,
    color: Colors.primaryText
  },
  text3: {
    fontFamily: FontFamily.Manrope,
    fontSize: FontSize.body5_size,
    color: Colors.text3,
  },
  buttonBox: {
    flexDirection: "row",
    width: 225,
    alignItems: "center",
    marginBottom: 12,
    paddingVertical: 8.5,
    // borderRadius: 12,
    backgroundColor: Colors.white2,
  },
  orderStatusText: {
    fontFamily: FontFamily.Manrope,
    fontSize: FontSize.body7_size,
    color: Colors.primaryText,
    fontStyle: "normal",
    padding: 2,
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
    flexDirection: "row",
    paddingLeft: 15,
  },
  rowFlex: {
    flex: 1.5,
    flexDirection: "column",
    justifyContent: "space-between",
  },
  rowFlexEnd: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "flex-end",
    // justifyContent: 'center'
  },
  text1: {
    fontFamily: FontFamily.ManropeSemiBold,
    fontSize: 15,
    lineHeight: 20,
    color: Colors.textPrimary,
    fontStyle: "normal",
    paddingBottom: 4,
  },
  boxLayout: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.primaryFarmlinkGreen,
    padding: 12,
  },
  ModalText: {
    fontSize: 14,
    color: Colors.primaryText,
    fontFamily: FontFamily.ManropeSemiBold,
    lineHeight: 20,
    textAlign: "center",
  },
  modalbuttonTextStyle: {
    fontSize: 14,
    fontFamily: FontFamily.ManropeBold,
  },
  footerText: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 10,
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
    marginVertical: 12,
    fontFamily: FontFamily.Manrope,
    fontSize: FontSize.body3_size,
    color: Colors.text3,
    lineHeight: 19.6,
    paddingHorizontal: 50,
    textAlign: 'center'
}
});

export default ReplacementScreenComponent;
