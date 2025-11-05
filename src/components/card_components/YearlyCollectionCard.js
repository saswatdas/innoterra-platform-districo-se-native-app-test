import React from "react"
import { View, Text, StyleSheet, Image } from "react-native";

import { Colors, FontFamily, FontSize, Padding, Margin } from "../../config/constants";

import SvgImageViewer from "../sub_components/SvgImageViewer";
import CollectionIcon from '../../assets/svg/collection_normal.svg'

import Cart from "../../assets/svg/greenCartIcon.svg";

const YearlyCollectionCard = (props) => {
  const { YearlyData } = props;

  return (
    <View style={styles.yearlyCollectionLayout}>
      <View style={{ flexDirection: "column" }}>
        <View style={{ flexDirection: "row" }}>
          <SvgImageViewer LocalIcon={CollectionIcon} height={52} width={52} />
          <View style={styles.yearlyBox}>
            <Text style={styles.boldText}>This year’s Collection</Text>
            <Text style={styles.yearlyAmount}>₹ {YearlyData.amount}</Text>
          </View>
        </View>
        <View style={{ flexDirection: "row", marginTop: 14 }}>
          <Text style={styles.boldText}>Your Rank:</Text>
          <Text style={styles.boldText}>#{YearlyData.rank}</Text>
          <Text style={styles.totalRankText}>/{YearlyData.totalRank}</Text>
        </View>
      </View>
      <Image
        source={require("../../assets/images/ic_collection_img_3x_f.png")}
        style={styles.image}
      />
    </View>
  );
};

const styles = StyleSheet.create({
    yearlyCollectionLayout: {
        flexDirection:'row', 
        justifyContent:'space-between', 
        height: 118, 
        borderRadius: 20, 
        margin: Margin.m_2xl, 
        padding: Padding.p_5xl, 
        backgroundColor: Colors.secondaryHappyBerry,
    },
    yearlyBox: {
        flexDirection:'column', 
        justifyContent:'center', 
        marginLeft: 12
    },
    boldText: {
        color: Colors.white2, 
        fontFamily: FontFamily.ManropeSemiBold, 
        fontSize: FontSize.headline5_size, 
        lineHeight: 18
    },
    totalRankText: {
        color: Colors.white2, 
        fontFamily: FontFamily.Manrope, 
        fontSize: FontSize.headline5_size, 
        lineHeight: 16.8
    },
    yearlyAmount: {
        color: Colors.white2, 
        fontFamily: FontFamily.ManropeSemiBold, 
        fontSize: FontSize.body1_size, 
        lineHeight: 33.6
    },
    image: { 
        height: 95, 
        width: 55
    }
});

export default YearlyCollectionCard;
