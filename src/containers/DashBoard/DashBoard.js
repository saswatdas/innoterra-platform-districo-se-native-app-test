import React from "react"
import {StyleSheet, Text, View, TouchableOpacity, FlatList, SafeAreaView} from "react-native"
import {Margin, Colors, FontFamily, FontSize, Padding} from "../../config/constants"

import { useNavigation } from "@react-navigation/native"
import Header from "../Header"
import SvgImageViewer from "../../components/sub_components/SvgImageViewer"
import ConsolidateOrderAndCollection from "../../components/sub_components/ConsolidateOrderAndCollection"

import Clodyday from "../../assets/svg/cloud_day.svg"
import NotifList from "../../assets/svg/notif_list.svg"

const DashBoard = (props) => {
  const navigation = useNavigation()

  const onLanguage = () => {
    navigation.navigate("OnBoardSwiper")
  }


  const ActivityList = ({ item }) => {
    return (
      <TouchableOpacity style={styles.activityListRow}>
        <View style={styles.rowStyle}>
          <SvgImageViewer LocalIcon={OrderIcon} height={16.25} width={13.13} />
          <View style={styles.activityDataLayout}>
            <Text style={styles.orderListHeader}>{item.header}</Text>
            <Text style={styles.orderListDesc}>{item.customerName}</Text>
          </View>
        </View>
      </TouchableOpacity>
    )
  }

  const HeaderComponent = () => {
    return (
      <View style={{ backgroundColor: Colors.primaryText }}>
        <Header />

        <View style={styles.morningMsgBox}>
          <Text style={styles.morningMsgText}>Good Morning!</Text>
          <SvgImageViewer LocalIcon={Clodyday} height={28} width={28} />
        </View>

        <TouchableOpacity style={styles.pendingBox}>
          <SvgImageViewer LocalIcon={NotifList} height={20} width={20} />
          <Text style={styles.subText}>New Customer Requests Pending</Text>
        </TouchableOpacity>

        <View style={styles.bodyBox}>
          <View>
            <ConsolidateOrderAndCollection
              type={"Order"}
              value={26386}
              profitFlag={false}
              percentage={9.28}/>
            <ConsolidateOrderAndCollection
              type={"Collection"}
              value={16385}
              profitFlag={true}
              percentage={9.3}/>
            <ConsolidateOrderAndCollection
              type={"Pending Approvals"}
              value={10}
              profitFlag={true}/>
            <View style={styles.extraTopMargin}>
              <ConsolidateOrderAndCollection
                type={"Outstanding"}
                value={66385}
                profitFlag={true}/>
            </View>
            <View style={styles.extraTopMargin}>
              <Text style={[styles.activityHeader, { marginBottom: Margin.m_sm }]}>Today’s Activity</Text>
            </View>
          </View>
        </View>
      </View>
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={activityData}
        renderItem={({ item }) => <ActivityList item={item} />}
        ListHeaderComponent={HeaderComponent}
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  morningMsgBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: Margin.m_2xl,
    padding: Padding.p_4xs,
  },
  morningMsgText: {
    fontFamily: FontFamily.Manrope,
    fontSize: FontSize.headline1_size,
    lineHeight: 44.8,
    color: Colors.secondaryHappyBerry,
  },
  pendingBox: {
    backgroundColor: Colors.white100,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    margin: Margin.m_2xl,
    padding: Padding.p_3xl,
  },
  bodyBox: {
    flex: 2,
    backgroundColor: "white",
    borderTopRightRadius: 24,
    borderTopLeftRadius: 24,
    paddingTop: 16,
    paddingHorizontal: Padding.p_5xl,
  },
  subText: {
    marginLeft: Margin.m_6xl,
  },
  extraTopMargin: {
    marginTop: Margin.m_11xl,
  },
  activityHeader: {
    fontFamily: FontFamily.Manrope,
    fontSize: FontSize.Headline4_size,
    color: Colors.primaryText,
    lineHeight: 19.6,
  },
  orderListHeader: {
    fontFamily: FontFamily.Manrope,
    fontSize: FontSize.headline5_size,
    color: Colors.primaryText,
    lineHeight: 18,
  },
  orderListDesc: {
    fontFamily: FontFamily.Manrope,
    fontSize: FontSize.headline5_size,
    color: Colors.text3,
    lineHeight: 16.8,
  },
  activityListRow: {
    borderTopWidth: 1,
    opacity: 0.4,
    color: Colors.formBorderColor,
    paddingVertical: Padding.p_md,
    marginHorizontal: Margin.m_2xl
  },
  rowStyle: { 
    flexDirection: "row"
  },
  activityDataLayout: { 
    flexDirection: "column", 
    marginLeft: 12
  }
});

export default DashBoard;
