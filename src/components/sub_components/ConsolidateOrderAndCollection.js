import React, {memo} from "react"
import { StyleSheet, Text, View, TouchableOpacity, Image } from "react-native"
import { Margin, Border, Colors, FontFamily, FontSize, Padding } from "../../config/constants"

import SvgImageViewer from "./SvgImageViewer"


import CollectionIcon from "../../assets/svg/collection_normal.svg"
import OutStandingIcon from "../../assets/svg/outstandingTillDate.svg"
import { commonStyles } from "../../config/styles"
import { priceView } from "../../utils/general"

const ConsolidateOrderAndCollection = (props) => {
  const { type, profitFlag, value, percentage, onTouch, disabled = false } = props;

  const IconObject = {
    Collection: CollectionIcon,
    Outstanding: OutStandingIcon
  }

  const bgColorObject = {
    Order: Colors.happyYellow3,
    Collection: Colors.happyGreen3,
    "Pending Approvals": Colors.primaryHappyBlue6,
    Outstanding: Colors.white100
  }

  const typeDesc = {
    Order: "Order",
    Collection: "Collection",
    "Pending Approvals": "Pending Approvals",
    Outstanding: "Outstanding",
    TotalRevenue: "Total Revenue"
  }

  const setValue = (type, value) => {
    if (type === "Pending Approvals") {
      return value
    } else {
      return "\u20B9" + " " + (priceView(value || 0))
    }
  }

  return (
    <TouchableOpacity style={[styles.estimationBox, { backgroundColor: bgColorObject[type] }]} onPress={onTouch} disabled={disabled}>
      <SvgImageViewer LocalIcon={IconObject[type]} height={50} width={50} />
      <View style={styles.dataBox}>
        <View style={styles.columnStyle}>
          <Text style={styles.title}>{typeDesc[type]}</Text>
          <Text style={styles.estimatedAmount}>{setValue(type, value)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  )
}

export default memo(ConsolidateOrderAndCollection)

const styles = StyleSheet.create({
  estimationBox: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Padding.p_5xl,
    paddingBottom:10,
    marginVertical: Margin.m_3xs,
    borderRadius: 16,
    elevation: 2,
    shadowOffset:'#F0F4EA'
  },
  title: {
    fontFamily: FontFamily.Manrope,
    fontSize: 12,
    lineHeight:17,
    color: Colors.primaryText,
    paddingTop:5
  },
  estimatedAmount: {
    fontFamily: FontFamily.ManropeBold,
    fontSize: FontSize.body1_size,
    color: Colors.primaryText,
    lineHeight: 33.6
  },
  dataBox: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    marginLeft: Margin.m_6xl,
    paddingTop: Padding.p_5xl,
    height: 88
  },
  columnStyle: {
    flexDirection: "column"
  },
  rowStyle: {
    flexDirection: "row",
    alignItems: "center"
  },
  imageStyle: {
    height: 53.08,
    width: 53.08
  }
});
