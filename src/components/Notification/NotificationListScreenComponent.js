import React from 'react'
import { StyleSheet, Text, View, TextInput, SafeAreaView, FlatList, Pressable } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'

import { Colors, FontFamily, Padding, Margin, FontSize } from "../../config/constants"
import Button from '../sub_components/Button'
import Header from '../../containers/Header'
import SvgImageViewer from '../sub_components/SvgImageViewer'
import NotifyIcon from '../../assets/svg/notif_list'
import StatusBar from '../sub_components/Statusbar'

const NotificationListScreenComponent = (props) => {

    const {NotificationList, navigateToDetails} = props

    const Slide = ({ item, index }) => {
        return (
            <View key={index}>
                <Text style={styles.sliderDateStyle}>{item.date}</Text>
                <View style={[styles.card, {marginVertical: 15}]}>
                    <Pressable style={{flexDirection:'row'}} onPress={navigateToDetails}>
                        <View style={styles.sliderImageViewStyle}>
                            <SvgImageViewer LocalIcon={NotifyIcon} height={20} width={20} />
                        </View>
                        <View style={styles.SliderSubViewStyle}>
                            <Text style={styles.sliderNameStyle}>{item.name}</Text>
                            <Text>{item.mobileNo}</Text>
                        </View>
                    </Pressable>
                </View>
            </View>
        )

    }

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar />
            <Header isNotDefault subHeader={NotificationList.length+" Prospective Customer Requests Pending"}/>
            <View style={[styles.contentContainer]}>
                <FlatList
                data={NotificationList}
                renderItem={({ item, index }) => <Slide item={item} index={index} />}
                keyExtractor={(item, index) => index}
                ListFooterComponent={<View />}
                ListFooterComponentStyle={{ height: 100 }}
                contentContainerStyle={{ paddingBottom: 30 }}
                style={{ height: '95%' }}
                />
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
        paddingTop: 32,
        paddingBottom: 24,
        paddingLeft: 16,
        paddingRight: 16,

    },
    card: {
        elevation: 2,
        backgroundColor: "#FFF",
        shadowColor: "#000",
        shadowRadius: 5,
        shadowOpacity: 0.3,
        shadowOffset: { x: 2, y: -2 },
        // width: '100%',
        overflow: "hidden",
        borderRadius: 15,
        padding: 16
    },
    sliderDateStyle: {
        fontFamily: FontFamily.ManropeSemiBold
    },
    sliderImageViewStyle: { 
        padding: 8, 
        borderRadius: 18, 
        backgroundColor: Colors.secondaryHappyPeach
    },
    SliderSubViewStyle: {
        marginLeft: 12, 
        justifyContent:'center'
    },
    sliderNameStyle:{
        fontFamily: FontFamily.ManropeBold
    }
});


export default NotificationListScreenComponent