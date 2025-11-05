import React, {memo} from "react"
import { View, Text, StyleSheet } from 'react-native'
import { Padding, Colors, FontFamily, Margin } from "../../config/constants"
import SvgImageViewer from "../../components/sub_components/SvgImageViewer"

import OrderIcon from "../../assets/svg/avgOrderIcon.svg"
import markDown from "../../assets/svg/markdown.svg"
import { priceView } from "../../utils/general"


const DashboardOrderSummaryCard = (props) => {

  const { orderValue } = props

  return (
    <View style={{ flex: 1, flexDirection: 'row', justifyContent: 'space-between', paddingTop: 15, paddingBottom: 15 }}>
      <View style={styles.flexBoxForOrder}>
        <SvgImageViewer LocalIcon={OrderIcon} height={30} width={30} />
        <View style={{ flexDirection: 'column', flex: 1, paddingLeft: 8, paddingTop: 10 }}>
          <Text style={styles.orderTitle}>Avg Order Value</Text>
          <Text style={styles.orderTotalAmount}>{"\u20B9" + " " + (priceView(orderValue?.averageOrderValue || 0))}</Text>
        </View>
      </View>

      <View style={styles.flexBoxForOrder}>
        <SvgImageViewer LocalIcon={markDown} height={30} width={30} />
        <View style={{ flexDirection: 'column', flex: 1, paddingLeft: 8, paddingTop: 10 }}>
          <Text style={styles.orderTitle}>Mark down</Text>
          <Text style={styles.orderTotalAmount}>{"\u20B9" + " " + (priceView(orderValue?.markDownValue || 0))}</Text>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  flexBoxForOrder: {
    display: 'flex',
    height: 80,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    width: '48%'
    //elevation: 1
  },
  orderTitle: {
    fontFamily: FontFamily.Manrope,
    fontSize: 12,
    lineHeight: 17,
    color: Colors.primaryText
  },
  orderTotalAmount: {
    paddingTop: 5,
    fontFamily: FontFamily.ManropeBold,
    fontSize: 16,
    color: Colors.primaryText
  }
});

export default memo(DashboardOrderSummaryCard)