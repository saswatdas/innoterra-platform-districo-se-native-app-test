import React from 'react'
import { StyleSheet, Text, View, SafeAreaView } from 'react-native'
import StatusBar from '../sub_components/Statusbar'
import { Colors, FontFamily, FontSize } from "../../config/constants"
import Button from '../sub_components/Button'
import Header from '../../containers/Header'
import SvgImageViewer from '../sub_components/SvgImageViewer'
import LocationIcon from '../../assets/svg/location.svg'
import CallIcon from '../../assets/svg/call.svg'
import { commonStyles } from '../../config/styles'

const NotificationDetailScreenComponent = (props) => {

    const {userInfo, navigateToAddCustomer} = props

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar />
            <Header isNotDefault />
            <View style={[styles.contentContainer]}>
                <Text style={commonStyles.Heading}>Customer Details</Text>
                <View style={[styles.rowBorder,styles.rowStyle, {borderTopWidth: 0.4, marginTop: 20}]}>
                    <View>
                        <Text style={[styles.headerStyle]}>Customer Name</Text>
                        <Text style={styles.dataStyle}>{userInfo.name}</Text>
                    </View>
                </View>
                <View style={[styles.rowBorder,styles.rowStyle]}>
                    <SvgImageViewer LocalIcon={CallIcon} height={20} width={20} />
                    <View style={{paddingLeft: 16}}>
                        <Text style={[styles.headerStyle]}>Mobile No:</Text>
                        <Text style={styles.dataStyle}>{userInfo.mobileNumber}</Text>
                    </View>
                </View>
                <View style={[styles.rowBorder,styles.rowStyle]}>
                    <SvgImageViewer LocalIcon={LocationIcon} height={20} width={20} />
                    <View style={{paddingLeft: 16}}>
                        <Text style={[styles.headerStyle]}>Shop Address:</Text>
                        <Text style={styles.dataStyle}>{userInfo.address}</Text>
                    </View>
                </View>
                <Button
                    onPress={navigateToAddCustomer}
                    buttonText={'Add Customer'}
                    buttonStyle={styles.buttonBoxStyle}
                    textStyle={{ color: Colors.white2, fontSize: 12}}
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
    rowBorder: {
        borderBottomWidth: 0.4,
        borderColor: '#596C78'
    },
    rowStyle: {
        flexDirection:'row', 
        paddingVertical: 12, 
        alignItems:'flex-start'
    },
    dataStyle: {
        fontFamily: FontFamily.Manrope,
        fontSize: FontSize.body5_size,
        color: Colors.text3,
        lineHeight: 16.8
    },
    headerStyle: {
        fontFamily: FontFamily.ManropeSemiBold,
        fontSize: FontSize.Headline4_size,
        color: Colors.primaryText,
        lineHeight: 19.6,
    },
    buttonBoxStyle: {
        marginHorizontal: 40, 
        height: 48, 
        marginTop: 40
    },
});


export default NotificationDetailScreenComponent
