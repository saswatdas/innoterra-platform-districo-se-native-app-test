import * as React from "react"
import { Image, StyleSheet, Text, View, Pressable, SafeAreaView, Dimensions, FlatList, TouchableOpacity } from "react-native"
import { useNavigation } from "@react-navigation/native"
import {
  Margin,
  Border,
  Colors,
  FontFamily,
  FontSize,
  Padding,
} from "../../config/constants"
import Buttons from '../../components/sub_components/Button'
import StatusBar from "../../components/sub_components/Statusbar"
const { width, height } = Dimensions.get('window')

const COLORS = { primary: '#D1F4FB', white: '#fff' }

const ButtonText = "Let's get started"

const slides = [
  {
    id: '1',
    image: require('../../assets/images/onBoardSwiper.png'),
    title: 'Track your daily progress and increase your productivity with the Dashboard',
    arrow: require("../../assets/images/ic_arrow.png"),
    bg: Colors.primaryText
  },
  {
    id: '2',
    image: require('../../assets/images/onBoardSwiper.png'),
    title: 'Place customer orders, schedule sales visits & register complaints with a few clicks',
    arrow: require("../../assets/images/ic_arrow.png"),
    bg: Colors.primaryText

  },
  {
    id: '3',
    image: require('../../assets/images/onBoardSwiper.png'),
    title: 'Analyse reports and share your performance with the team',
    arrow: require("../../assets/images/ic_arrow.png"),
    bg: Colors.primaryText
  },
]

const Onboarding1 = () => {
  const navigation = useNavigation()
  const [currentSlideIndex, setCurrentSlideIndex] = React.useState(0)
  const ref = React.useRef()

  const updateCurrentSlideIndex = e => {
    const contentOffsetX = e.nativeEvent.contentOffset.x
    const currentIndex = Math.round(contentOffsetX / width)
    setCurrentSlideIndex(currentIndex)
  }

  const goToNextSlide = () => {
    const nextSlideIndex = currentSlideIndex + 1
    if (nextSlideIndex != slides.length) {
      const offset = nextSlideIndex * width
      ref?.current.scrollToOffset({ offset })
      setCurrentSlideIndex(currentSlideIndex + 1)
    }
  }

  const skip = () => {
    const lastSlideIndex = slides.length - 1
    const offset = lastSlideIndex * width
    ref?.current.scrollToOffset({ offset })
    setCurrentSlideIndex(lastSlideIndex)
  }

  onPressLastButton = () => {
    navigation.navigate('MobileNumber')
  }



  const Slide = ({ item }) => {
    return (
      <View style={{ ...styles.container, backgroundColor: item.bg }}>
        <StatusBar />
        <View style={styles.header}>
          <Image
            source={item.image}
          />
        </View>
        <View style={styles.footer}>
          <View style={styles.swipIndicator}>
            {
            slides.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.indicator,
                  currentSlideIndex == index && {
                    backgroundColor: Colors.primaryFarmlinkGreen,
                    width: 25,
                  },
                ]}
              />
            ))}
          </View>
          <Text style={styles.title}>{item.title}</Text>
          {
            currentSlideIndex == slides.length - 1 ? (
              <View style={styles.customButtonWrapper}>
                <TouchableOpacity style={styles.customButton} onPress={onPressLastButton}>
                  <Text style={styles.customButtonText} >{ButtonText}</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.bottonButtonWrapper}>
                <TouchableOpacity style={[styles.skipbtn]} onPress={skip}>
                  <Text style={styles.skipBtnText}>Skip</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.nextbtn]}
                  onPress={goToNextSlide}
                >
                  <Image
                    style={styles.iconLayout}
                    source={item.arrow}
                  />
                </TouchableOpacity>
              </View>
            )
          }

        </View>

      </View>
    )
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <FlatList
        ref={ref}
        onMomentumScrollEnd={updateCurrentSlideIndex}
        showsHorizontalScrollIndicator={false}
        horizontal
        data={slides}
        pagingEnabled
        renderItem={({ item }) => <Slide item={item} />}
      />
    </SafeAreaView>


  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width
  },
  header: {
    flex: 2,
    justifyContent: 'center',
    alignItems: 'center'
  },
  footer: {
    flex: 1, borderTopRightRadius: 24, borderTopLeftRadius: 24, paddingBottom: 24, paddingTop: 24, paddingLeft: 16, paddingRight: 16
  },
  swipIndicator: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },
  skipbtn: {
    borderTopLeftRadius: Border.br_10xl,
    padding: Padding.p_8xl,
    backgroundColor: Colors.white,
  },
  skipBtnText: {
    fontSize: 15,
    fontFamily: FontFamily.Manrope,
    lineHeight: 16,
    letterSpacing: 1.5,
    color: Colors.primaryFarmlinkGreen,
    alignItems: 'center',
    textAlign: 'center',
    fontStyle: 'normal'

  },
  nextbtn: {
    borderTopLeftRadius: Border.br_10xl,
    padding: Padding.p_8xl,
    backgroundColor: Colors.primaryFarmlinkGreen,
  },

  iconLayout: {
    height: 20,
    width: 20,
  },
  indicator: {
    height: 5,
    width: 5,
    backgroundColor: 'grey',
    marginHorizontal: 3,
    borderRadius: 2,
  },
  customButtonWrapper: { flex: 1, justifyContent: 'flex-end', width, paddingLeft: 16, paddingRight: 16 },
  customButton: {
    justifyContent: 'center',
    width: '95%',
    backgroundColor: Colors.primaryFarmlinkGreen,
    height: 50,
    marginBottom: 30,
    borderRadius: 24
  },
  customButtonText: {
    fontSize: 15,
    letterSpacing: 1.5,
    textAlign: 'center',
    position: 'relative',
    fontFamily: FontFamily.Manrope,
    color: Colors.white100
  },
  title: { textAlign: 'center', fontSize: 15, lineHeight: 19, fontStyle: 'normal', color: Colors.white100, width: 300, paddingTop: 32, paddingBottom: 24, paddingLeft: 40 },
  imageWrapper: {
    width: 320,
    height: 320,
    paddingTop: 77,
    paddingLeft: 30,
    paddingRight: 30,
    paddingBottom: 50
  },
  bottonButtonWrapper: {
    flex: 1, justifyContent: 'flex-end', flexDirection: "row", width, alignItems: 'flex-end', justifyContent: 'space-between', paddingBottom:0
  }

})

export default Onboarding1





