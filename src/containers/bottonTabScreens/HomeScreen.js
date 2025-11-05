import React, { useState, useCallback, useEffect } from 'react'
import { StyleSheet, Text, View, TouchableOpacity, FlatList, SafeAreaView, ScrollView } from "react-native"
import { Margin, Colors, FontFamily, FontSize, Padding } from "../../config/constants"
import LinearGradient from 'react-native-linear-gradient'

import { useNavigation, useIsFocused, useFocusEffect } from "@react-navigation/native"
import StatusBar from '../../components/sub_components/Statusbar'
import Header from "../Header"
import SvgImageViewer from "../../components/sub_components/SvgImageViewer"
import ConsolidateOrderAndCollection from "../../components/sub_components/ConsolidateOrderAndCollection"
import DateFilter from '../../components/sub_components/DateFilter/DateFilter'
import CustomProgressBar from '../../components/sub_components/CustomProgressBar'
import DashBoardLeadsCard from '../../components/card_components/DashboardLeadsCard'
import DashboardCollectionCard from '../../components/card_components/DashboardCollectionCard'
import DashboardOrderSummaryCard from '../../components/card_components/DashboardOrderSummaryCard'
import DashboardCustomerCard from '../../components/card_components/DashboardCustomerCard'
import Separator from '../../components/sub_components/Separator'
import TotalRevenuCard from '../../components/sub_components/TotalRevenuCard'
import VerticalLineSeparator from '../../components/sub_components/VerticalLineSeparator'
import { getDailyStatus } from "../../utils/general"

import Clodyday from "../../assets/svg/cloud_day.svg"
import NotifList from "../../assets/svg/notif_list.svg"
import cloudyNight from "../../assets/svg/cloud_night.svg"
import { commonStyles } from "../../config/styles"
import { mandatoryHeadersOption } from '../../utils/mandatoryHeaders'
import { useLazyGetDashBoardDataQuery, useLazyGetMarketPlaceDataQuery } from '../../api/CommonServices'
import { useSelector, useDispatch } from 'react-redux'
import { errorHandler } from '../../utils/errorHandling'
import { addMarkPlaceSettingsToStore } from '../../store/slices/userDetailsSlice'
import { requestLocationPermission } from '../../utils/Location'

const DashBoard = (props) => {
  const navigation = useNavigation()
  const isFocused = useIsFocused()
  const dispatch = useDispatch()

  const [getDashBoardInfo] = useLazyGetDashBoardDataQuery()
  const [getMarketPlaceSettings] = useLazyGetMarketPlaceDataQuery()
  

  const { WELCOME_TEXT, IS_DAILY_STATUS_NIGHT } = getDailyStatus()

  const { fromDate, toDate } = useSelector(state => state.dateFilter)
  const { userDetails } = useSelector(state => state.user)
  //console.log("userDetails",userDetails)


  const [loading, setLoading] = useState(false)
  const [dashboardInfo, setDashboardInfo] = useState({})
  //const [datefilter, setDateFilter] = useState(null)
  const [revenue, setRevenue] = useState(null)
  const [visit, setVisit] = useState(null)
  const [order, setOrder] = useState(null)
  const [locationPremission, setLocationPremission] = useState(false)





  useFocusEffect(
    useCallback(() => {
      if (fromDate && toDate) {
        fetchDashBoardDetails()
      }
    }, [isFocused, fromDate, toDate])
  )

  useFocusEffect(
    useCallback(() => {
      fetchMarketPlaceSettings()
    }, [isFocused])
  )

    useEffect(() => {
        if (!locationPremission) {
            requestLocationPermission(setLocationPremission)
        }
    }, [locationPremission])

  const fetchDashBoardDetails = async () => {
    try {
      setLoading(true)
      const headerOptions = await mandatoryHeadersOption()

      const payload = {
        fromDate,
        toDate,
        headerOptions: headerOptions
      }

      const response = await getDashBoardInfo(payload).unwrap()
      //console.log("dashboard response:-", response)
      if (response.status === 'Success') {
        setDashboardInfo({ ...response.dashboard })
        setOrder({ ...response.dashboard.order })
        setRevenue({ ...response.dashboard.revenue })
        setVisit({ ...response.dashboard.visit })
      } else {
        errorHandler(response)
      }
      setLoading(false)
    } catch (error) {
      console.log('error     ----------->error', JSON.stringify(error))
      setLoading(false)
      errorHandler(error)
    }
  }

  const fetchMarketPlaceSettings = async () => {
    try {
      setLoading(true)
      const headerOptions = await mandatoryHeadersOption()

      const payload = {
        center: userDetails.centerName,
        headerOptions: headerOptions
      }

      const response = await getMarketPlaceSettings(payload).unwrap()
      //console.log("MarketPlace response:-", response)
      if (response.status === 'Success') {
        dispatch(addMarkPlaceSettingsToStore({ ...response.marketPlaceConfig }))
      } else {
        errorHandler(response)
      }
      setLoading(false)
    } catch (error) {
      console.log('error ----------->error', JSON.stringify(error))
      setLoading(false)
      errorHandler(error)
    }
  }

  const navigateToOrder = () => {
    props.navigation.navigate('OrderList', {
      filterView: true
    })
  }

  const navigateToCollection = () => {
    props.navigation.navigate('CollectionList')
  }

  const navigateToOutStanding = () => {
    props.navigation.navigate('CollectionAndOutStandingStack', {
      screen: 'OutstandingScreen',
      params: {
        previewTab: 'Outstanding'
      }
    })
  }

  const onPressCollection = () => {
    props.navigation.navigate('OutstandingScreen', { previewTab: 'Collection' })
  }

  const onPressRevenueProgressbar = () => {
    props.navigation.navigate('OrderList')
  }

  const onPressOrderProgressbar = () => {
    props.navigation.navigate('OrderList')
  }

  const onPressVisitProgressbar = () => {
    props.navigation.navigate('Visit')
  }

  //console.log('dashboardInfo', dashboardInfo)


  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>

        <LinearGradient
          opacity={4}
          colors={["#073435", "#3E6061"]}
          style={styles.backgroundCurvedContainer}
        >
          <StatusBar />
        </LinearGradient>


        <View style={styles.headerContainer}>
          <Header />

          <View style={styles.morningMsgBox}>
            <Text style={styles.morningMsgText}>{WELCOME_TEXT}</Text>
            <SvgImageViewer LocalIcon={!!IS_DAILY_STATUS_NIGHT ? cloudyNight : Clodyday} height={28} width={28} />
          </View>

        </View>


        <View style={styles.listContainer}>
          <View style={styles.bodyBox}>
            <DateFilter
              showWeekCalendar={true}
            />

            <TotalRevenuCard
              backgroundColor={Colors.FarmlinkBase2}
              completedColor={Colors.turmeric}
              TotalRevenue={dashboardInfo.TotalRevenue}
              revenue={revenue}
              order={order}
              visit={visit}
            />
            <DashboardOrderSummaryCard orderValue={dashboardInfo?.orderValue} />

            <ConsolidateOrderAndCollection
              type={"Outstanding"}
              value={dashboardInfo?.outStandingAmount}
              profitFlag={false}
              percentage={9.28}
              onTouch={navigateToOutStanding} />

            <View style={{ marginTop: 15, marginBottom: 10 }}>
              <DashboardCollectionCard
                onPressCollection={onPressCollection}
                collections={dashboardInfo?.collections}
              />
            </View>


            <View style={styles.customerInsightCard}>
              <Text style={[styles.subHeadingBold, { padding: 10 }]}>Customers Insight</Text>

              <DashboardCustomerCard data={dashboardInfo?.customers} />

              <DashBoardLeadsCard data={dashboardInfo?.customerInsights} />
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  backgroundCurvedContainer: {
    position: 'absolute',
    height: 2000,
    top: -1 * (2000 - 250),
    width: 1000,
    borderRadius: 2000,
    alignSelf: 'center',
    zIndex: -1
  },
  listContainer: {
    paddingVertical: 55,
    zIndex: -6,
  },
  morningMsgBox: {
    paddingTop: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: Margin.m_2xl,
    padding: Padding.p_4xs,
  },
  morningMsgText: {
    fontFamily: FontFamily.Manrope,
    fontSize: FontSize.headline1_size,
    lineHeight: 44.8,
    color: Colors.white100,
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
    //flex: 1,
    backgroundColor: "white",
    borderTopRightRadius: 24,
    borderTopLeftRadius: 24,
    paddingTop: 16,
    paddingHorizontal: Padding.p_5xl,
  },
  extraTopMargin: {
    marginTop: Margin.m_11xl,
  },
  activityHeader: {
    fontFamily: FontFamily.ManropeSemiBold,
    fontSize: FontSize.Headline4_size,
    color: Colors.primaryText,
    lineHeight: 19.6,
  },
  orderListDesc: {
    fontFamily: FontFamily.Manrope,
    fontSize: FontSize.headline5_size,
    color: Colors.text3,
    lineHeight: 16.8,
  },
  activityListRow: {
    borderTopWidth: 0.4,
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
  },
  orderTitle: {
    fontFamily: FontFamily.ManropeSemiBold,
    fontSize: 12,
    lineHeight: 20,
    color: Colors.primaryText
  },
  orderTotalAmount: {
    fontFamily: FontFamily.ManropeBold,
    fontSize: 16,
    color: Colors.primaryText
  },
  collectionTitle: {
    fontFamily: FontFamily.ManropeBold,
    fontSize: 16,
    lineHeight: 20,
    color: Colors.primaryText
  },
  collectionTotalAmount: {
    fontFamily: FontFamily.ManropeSemiBold,
    fontSize: 14,
    color: Colors.primaryText
  },
  customerInsightCard: {
    flex: 1,
    backgroundColor: Colors.FarmlinkBase2,
    borderRadius: 10,
    padding: 10,
    marginTop: 15
  },
  subHeadingBold: {
    fontFamily: FontFamily.ManropeBold,
    fontSize: 14,
    lineHeight: 19,
    color: Colors.primaryText
  },
});

export default DashBoard;
